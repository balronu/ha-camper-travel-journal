"""Offline regression tests for spontaneous trips."""
import asyncio
from datetime import datetime, timedelta, timezone
from custom_components.camper_travel_journal.storage import AsyncSQLiteWorker, SQLiteStore
from custom_components.camper_travel_journal.collector import GPSCollector
from custom_components.camper_travel_journal.models import Stop, Expense

NOW = datetime(2027, 1, 1, 19, tzinfo=timezone.utc)


def test_live_roundtrip(tmp_path):
    async def run():
        worker = AsyncSQLiteWorker(tmp_path / "roundtrip.db")
        await worker.async_open()
        await worker.async_insert_vehicle("v", "Van", "device_tracker.v", NOW)
        collector = GPSCollector(worker, {"v": {"stop_after": 3, "max_gap": 10}},
                                 home=(49, 7, 150), automatic_stops=True, time_zone="Europe/Berlin")
        async def sample(minute, lat):
            await collector.async_process_event("v", "gps", {"latitude": lat, "longitude": 7},
                                                NOW + timedelta(minutes=minute))
            assert not collector.stats.errors
        await sample(0, 49)
        await sample(1, 49.002)
        trips = await worker.async_call("list_trips", "v")
        assert len(trips) == 1 and trips[0]["status"] == "active"
        assert trips[0]["title"] == "Reise ab 01.01.2027"
        await sample(2, 49.005)
        await sample(3, 49.010)
        await sample(7, 49.010)
        stops = await worker.async_call("list_stops", "v")
        assert len(stops) == 1 and stops[0]["place_type"] == "break_stop"
        assert not await worker.async_call("list_stop_suggestions", "v")
        await sample(501, 49.010)
        await sample(502, 49.006)
        await sample(503, 49.004)
        await sample(504, 49.001)
        trip, = await worker.async_call("list_trips", "v")
        assert trip["status"] == "completed" and trip["end_date"] == "2027-01-02"
        assert len(await worker.async_call("list_drives", "v", trip_id=trip["id"])) == 2
        stop, = await worker.async_call("list_stops", "v")
        assert stop["place_type"] == "overnight"
        gap, = await worker.async_call("list_trip_interruptions", "v", trip["id"])
        assert gap["existing_place_id"] == stop["id"] and gap["status"] == "overnight"
        await worker.async_close()
    asyncio.run(run())


def test_overrides_ratings_costs(tmp_path):
    db = SQLiteStore(tmp_path / "places.db")
    db.open()
    db.insert_vehicle("v", "Van", "device_tracker.v", NOW)
    trip = db.create_trip("v", "Tour", NOW, NOW, route_end="Wedel", start_date="2027-01-01")
    assert db.depart_home("v", NOW, "UTC", "de") == trip
    db.arrive_home("v", NOW, "UTC")
    assert db.list_trips()[0]["status"] == "active"
    places = [db.create_stop(Stop("", "v", "Platz", NOW, trip_id=trip, place_type="destination"), NOW) for _ in range(2)]
    db.upsert_place_rating(places[0], NOW, review_text="Ruhig")
    db.upsert_place_rating(places[1], NOW, overall=4.5)
    for invalid in [0, -1, 4.1, 5.5]:
        try:
            db.upsert_place_rating(places[0], NOW, overall=invalid)
        except ValueError:
            continue
        raise AssertionError(invalid)
    expense = db.create_expense(Expense("", trip, NOW, "camping", 1000, "EUR", place_id=places[0]), NOW)
    db.update_expense(expense, NOW, place_id=places[1])
    assert db.list_expenses(trip)[0]["place_id"] == places[1]
    db.update_expense(expense, NOW, place_id=None)
    assert db.list_expenses(trip)[0]["place_name"] is None
    db.close()
    db.open()
    rows = {r["id"]:r for r in db.list_stops("v", trip)}
    assert rows[places[0]]["review_text"] == "Ruhig" and rows[places[0]]["rating_overall"] is None
    assert rows[places[1]]["rating_overall"] == 4.5
    db.close()


def test_migration_preserves_existing_reviews(tmp_path):
    from unittest.mock import patch
    from custom_components.camper_travel_journal import storage
    db = SQLiteStore(tmp_path / "legacy.db")
    with patch.object(storage, "SCHEMA_VERSION", 16):
        db.open()
        db.insert_vehicle("v", "Van", "device_tracker.v", NOW)
        place = db.create_stop(Stop("", "v", "Platz", NOW), NOW)
        db.upsert_place_rating(place, NOW, overall=5, facilities=3, review_text="Super")
        db.close()
    db.open()
    stop, = db.list_stops("v")
    assert (stop["rating_overall"], stop["facilities"], stop["review_text"]) == (5, 3, "Super")
    assert not db.connection.execute("PRAGMA foreign_key_check").fetchall()
    db.close()


def test_lookup_preserves_user_input(tmp_path):
    from custom_components.camper_travel_journal.api import _stop_details
    db = SQLiteStore(tmp_path / "geo.db")
    db.open()
    db.insert_vehicle("v", "Van", "device_tracker.v", NOW)
    place = db.create_stop(Stop("", "v", "GPS-Stopp", NOW, latitude=49, longitude=7,
                                source="auto_stop", address="Eigene Adresse"), NOW)
    point = db.lookup_target("v", place)
    assert db.lookup_target("another", place) is None
    data = _stop_details({"name":"Station", "type":"fuel", "display_name":"Andere Adresse",
                          "extratags":{"opening_hours":"24/7", "operator":"Test"}})
    db.apply_lookup("v", place, point, *data)
    stop, = db.list_stops("v")
    assert stop["address"] == "Eigene Adresse" and stop["place_type"] == "fuel_stop"
    assert "24/7" in stop["local_info"]
    db.update_stop(place, NOW, place_type="destination", name="Mein Ziel")
    db.apply_lookup("v", place, point, *data)
    stop, = db.list_stops("v")
    assert (stop["name"], stop["place_type"]) == ("Mein Ziel", "destination")
    db.close()


def test_journal_status_is_independent_of_travel(tmp_path):
    import pytest
    from unittest.mock import patch
    from custom_components.camper_travel_journal import storage

    db = SQLiteStore(tmp_path / "entries.db")
    with patch.object(storage, "SCHEMA_VERSION", 17):
        db.open()
        db.insert_vehicle("v", "Van", "device_tracker.v", NOW)
        trip = db.create_trip("v", "Tour", NOW, NOW, status="active")
        db.arrive_home("v", NOW + timedelta(hours=5), "Europe/Berlin")
        db.close()
    db.open()
    original, = db.list_trips("v")
    assert original["status"] == "completed" and original["journal_completed_at"] is None
    with pytest.raises(ValueError, match="vehicle_mismatch"):
        db.set_journal_complete("wrong", trip, True, NOW)
    later = NOW + timedelta(days=2)
    db.set_journal_complete("v", trip, True, later)
    db.close()
    db.open()
    db.set_journal_complete("v", trip, True, later + timedelta(hours=1))
    marked, = db.list_trips("v")
    assert datetime.fromisoformat(marked["journal_completed_at"]) == later
    db.set_journal_complete("v", trip, False, later)
    reopened, = db.list_trips("v")
    assert reopened["journal_completed_at"] is None
    for field in ("status", "started_at", "ended_at", "start_date", "end_date"):
        assert original[field] == marked[field] == reopened[field]
    db.set_journal_complete("v", trip, True, later)
    db.update_trip(trip, later, status="active", ended_at=None)
    assert db.list_trips("v")[0]["journal_completed_at"] is None
    with pytest.raises(ValueError, match="trip_not_completed"):
        db.set_journal_complete("v", trip, True, later)
    db.close()


def test_disposal_stop_lookup_and_expense(tmp_path):
    from custom_components.camper_travel_journal.api import _stop_details
    from custom_components.camper_travel_journal.pdf_report import _place_label

    db = SQLiteStore(tmp_path / "disposal.db")
    db.open()
    db.insert_vehicle("v", "Van", "device_tracker.v", NOW)
    trip = db.create_trip("v", "Tour", NOW, NOW, status="active")
    place = db.create_stop(Stop("", "v", "GPS-Stopp", NOW, latitude=49, longitude=7,
                                trip_id=trip, source="auto_stop"), NOW)
    data = _stop_details({"type": "sanitary_dump_station", "name": "Station"})
    db.apply_lookup("v", place, db.lookup_target("v", place), *data)
    db.create_expense(Expense("", trip, NOW, "water_waste", 200, "EUR", place_id=place), NOW)
    db.close()
    db.open()
    stop, = db.list_stops("v", trip)
    expense, = db.list_expenses(trip)
    assert stop["place_type"] == stop["stop_type"] == "disposal_stop"
    assert _place_label(stop["place_type"], "de") == "Entsorgungsstopp"
    assert _place_label(stop["place_type"], "en") == "Waste disposal stop"
    assert (expense["place_id"], expense["category"]) == (place, "water_waste")
    db.close()
