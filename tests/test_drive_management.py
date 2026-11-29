"""Vehicle ownership, trip suggestions and schema 16 regression coverage."""

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from threading import Barrier
from unittest.mock import patch

import pytest

from custom_components.camper_travel_journal import storage
from custom_components.camper_travel_journal.drive_management import date_window
from custom_components.camper_travel_journal.models import Drive, GPSPoint
from custom_components.camper_travel_journal.storage import SQLiteStore

UTC = timezone.utc
ZONE = "Europe/Berlin"
BASE = datetime(2026, 11, 27, tzinfo=UTC)
NOW = BASE + timedelta(days=3)


@pytest.fixture
def journal(tmp_path):
    store = SQLiteStore(tmp_path / "journal.db")
    store.open()
    seed_vehicles(store)
    yield store
    store.close()


def seed_vehicles(store):
    store.insert_vehicle("camper", "Camper", "device_tracker.camper_test", BASE)
    store.insert_vehicle("car", "Car", "device_tracker.car_test", BASE)


def drive(store, name, start, *, vehicle="camper", minutes=30, metres=1000, origin=7.0, destination=7.1):
    entry = Drive(name, vehicle, start, start + timedelta(minutes=minutes), metres, "stationary_timeout",
                  start_latitude=50.0, start_longitude=origin, end_latitude=50.0, end_longitude=destination)
    assert store.insert_drive(entry) == name
    return entry


def stay(store, entry, departure=None):
    return store.create_stationary_stop_suggestion(
        entry.vehicle_id, entry.id, entry.ended_at, departure, entry.end_latitude, entry.end_longitude, NOW,
    )


def trip(store, start=None, end=None, *, status="planned", now=NOW):
    return store.create_trip("camper", "Synthetic weekend", now, now, status=status, start_date=start, end_date=end)


def suggestions(store, trip_id, now=NOW, **page):
    return store.trip_suggestions("camper", trip_id, now, time_zone=ZONE, **page)


def assign(store, trip_id, ids, *, transfer=False):
    return store.assign_selected_drives("camper", trip_id, ids, NOW, time_zone=ZONE, transfer_classified=transfer)


def test_synthetic_production_case_late_trip_with_nine_drives_and_stays(journal):
    # Synthetic positions and intervals reproduce the association failure.
    starts = [(0, 12), (0, 14), (1, 8), (1, 9), (1, 12), (2, 9), (2, 10), (2, 12), (2, 13)]
    distances = [28_000, 121_000, 1_000, 210_000, 30_000, 20_000, 157_000, 1_000, 26_000]
    drives = [
        drive(journal, f"d{index}", BASE + timedelta(days=day, hours=hour),
              metres=metres, origin=7.0 + index * 0.01 + (0.019 if index == 5 else 0),
              destination=7.0 + (index + 1) * 0.01)
        for index, ((day, hour), metres) in enumerate(zip(starts, distances, strict=True))
    ]
    proposal_ids = {stay(journal, entry)["id"] for entry in drives}
    trip_id = trip(journal, "2026-11-27", "2026-11-29", status="active")
    page = suggestions(journal, trip_id)
    assert (page["free_count"], page["free_distance_m"], page["stay_count"]) == (9, 594_000, 9)
    assert page["period"] == "past"
    assert sum(item["possible_overnight"] for item in page["stays"]) == 2
    assert page["stays"][-1]["display_departed_at"] is None
    assert page["stays"][1]["departure_estimated"]
    assert page["stays"][4]["overnight_gap"] and page["stays"][4]["display_departed_at"] is None
    assert not page["stays"][1]["pause_available"]
    assert journal.list_drives("camper", trip_id=trip_id) == []
    with pytest.raises(ValueError, match="interruption_not_found"):
        journal.review_trip_stay("camper", trip_id, page["stays"][1]["id"], "pause", NOW, time_zone=ZONE)
    assign(journal, trip_id, [entry.id for entry in drives])
    linked = suggestions(journal, trip_id)
    assert linked["linked"] == 9 and linked["free_count"] == 0
    assert {item["id"] for item in linked["stays"]} == proposal_ids
    assert linked["stays"][0]["pause_available"]
    journal.review_trip_stay("camper", trip_id, linked["stays"][0]["id"], "pause", NOW, time_zone=ZONE)
    assert any(gap["status"] == "pause" for gap in journal.list_trip_interruptions("camper", trip_id))
    stop_id = journal.review_trip_stay("camper", trip_id, linked["stays"][1]["id"], "overnight", NOW,
                                      time_zone=ZONE, name="Test site")
    saved = journal.list_stops("camper", trip_id)[0]
    assert saved["id"] == stop_id and saved["place_kind"] == "overnight" and saved["departure_estimated"]
    journal.review_trip_stay("camper", trip_id, linked["stays"][2]["id"], "dismiss", NOW, time_zone=ZONE)
    assert suggestions(journal, trip_id)["stay_count"] == 6
    with pytest.raises(ValueError, match="suggestion_not_pending"):
        journal.review_trip_stay("camper", trip_id, linked["stays"][1]["id"], "place", NOW, time_zone=ZONE, name="Again")
    assert journal.create_stationary_stop_suggestion("camper", drives[2].id, drives[2].ended_at, None, 50.0, 7.03, NOW) is None


def test_future_present_past_and_edits_update_without_manual_scan(journal):
    trip_id = trip(journal, "2026-11-27", "2026-11-27", now=BASE - timedelta(days=2))
    assert suggestions(journal, trip_id, BASE - timedelta(days=1))["period"] == "future"
    current = suggestions(journal, trip_id, BASE)
    assert current["period"] == "current" and current["free_count"] == 0
    past = suggestions(journal, trip_id)
    assert past["period"] == "past" and not past["gps_present"]
    journal.insert_point(GPSPoint("camper", BASE, 50.0, 7.0))
    assert suggestions(journal, trip_id)["gps_present"]
    entry = drive(journal, "new", BASE + timedelta(hours=2))
    stay(journal, entry)
    assert suggestions(journal, trip_id)["free_count"] == 1
    journal.update_trip(trip_id, NOW, start_date="2026-11-28", end_date="2026-11-28")
    assert suggestions(journal, trip_id)["free_count"] == 0
    journal.update_trip(trip_id, NOW, status="completed", start_date="2026-11-27", end_date="2026-11-27")
    assign(journal, trip_id, [entry.id])
    assert suggestions(journal, trip_id)["linked"] == 1


@pytest.mark.parametrize(("day", "hours"), [("2026-03-29", 23), ("2026-10-25", 25)])
def test_whole_home_assistant_days_and_crossing_boundaries(journal, day, hours):
    window = date_window(day, day, ZONE)
    assert window.end - window.start == timedelta(hours=hours)
    at_start = drive(journal, "at_start", window.start)
    no_overlap = drive(journal, "no_overlap", window.start - timedelta(minutes=20), minutes=20)
    previous_day = drive(journal, "cross_start", window.start - timedelta(minutes=5), minutes=10)
    next_day = drive(journal, "cross_end", window.end - timedelta(minutes=5), minutes=10)
    at_end = drive(journal, "at_end", window.end)
    trip_id = trip(journal, day, day)
    entries = {entry["id"]: entry for entry in suggestions(journal, trip_id)["drives"]}
    assert set(entries) == {at_start.id, previous_day.id, next_day.id}
    assert no_overlap.id not in entries and at_end.id not in entries
    assert entries[previous_day.id]["crosses_trip_boundary"] and entries[next_day.id]["crosses_trip_boundary"]
    assert entries[next_day.id]["duration_seconds"] == 600


def test_history_operations_transfer_and_deleted_exclusions(journal):
    first = drive(journal, "out", BASE + timedelta(hours=3))
    second = drive(journal, "back", BASE + timedelta(hours=5))
    deleted = drive(journal, "deleted", BASE + timedelta(hours=7))
    other = drive(journal, "another_vehicle", BASE + timedelta(hours=3), vehicle="car")
    stay(journal, first)
    deleted_stay = stay(journal, deleted)["id"]
    journal.delete_drive(deleted.id, "camper", NOW)
    assert journal.insert_detected_drive(deleted) == (None, False)
    page = journal.drive_history("camper", time_zone=ZONE, kind="unassigned", limit=1)
    assert page["total"] == 2 and len(page["drives"]) == 1 and page["drives"][0]["id"] == second.id
    assert journal.drive_history("camper", time_zone=ZONE, descending=False)["drives"][0]["stop_suggestions"]
    trip_id = trip(journal, "2026-11-27", "2026-11-27")
    assert deleted_stay not in {entry["id"] for entry in suggestions(journal, trip_id)["stays"]}
    with pytest.raises(ValueError, match="vehicle_mismatch"):
        journal.create_drive_operation("camper", [first.id, other.id], "workshop", NOW)
    op = journal.create_drive_operation("camper", [first.id, second.id], "workshop", NOW, title="Shop")
    assert journal.drive_counts("camper") == {"total": 2, "unassigned": 0}
    assert suggestions(journal, trip_id)["stay_count"] == 0
    assert journal.drive_history("camper", time_zone=ZONE, kind="workshop")["operations"][op]["distance_m"] == 2000
    journal.update_drive_operation("camper", op, "maintenance", NOW, note="Test")
    assert journal.drive_history("camper", time_zone=ZONE, kind="maintenance")["total"] == 2
    with pytest.raises(ValueError, match="drive_already_classified"):
        assign(journal, trip_id, [first.id])
    assign(journal, trip_id, [first.id], transfer=True)
    assert journal.drive_history("camper", time_zone=ZONE, kind="trip")["total"] == 1
    assert suggestions(journal, trip_id)["stay_count"] == 1
    journal.clear_drive_operation("camper", op)
    assert journal.drive_counts("camper")["unassigned"] == 1
    assert journal.drive_counts("car")["unassigned"] == 1


def test_atomic_creation_and_parallel_assignment(journal):
    first = drive(journal, "first", BASE + timedelta(hours=22))
    second = drive(journal, "second", BASE + timedelta(hours=23))
    foreign = drive(journal, "foreign", BASE, vehicle="car")
    with pytest.raises(ValueError, match="vehicle_mismatch"):
        journal.create_trip_from_drives("camper", [first.id, foreign.id], "Invalid", NOW, time_zone=ZONE)
    with pytest.raises(ValueError, match="drive_selection_duplicate"):
        journal.create_trip_from_drives("camper", [first.id, first.id], "Invalid", NOW, time_zone=ZONE)
    with pytest.raises(ValueError, match="drive_outside_trip"):
        journal.create_trip_from_drives("camper", [first.id, second.id], "Invalid", NOW, time_zone=ZONE,
                                       start_date="2026-11-30", end_date="2026-11-30")
    assert journal.list_trips("camper") == []
    trip_id = journal.create_trip_from_drives("camper", [first.id, second.id], "Weekend", NOW, time_zone=ZONE)
    row = journal.list_trips("camper")[0]
    assert (row["id"], row["start_date"], row["end_date"]) == (trip_id, "2026-11-27", "2026-11-28")
    assert suggestions(journal, trip_id)["linked"] == 2
    competing = drive(journal, "competing", BASE + timedelta(hours=6))
    rival = trip(journal, "2026-11-27", "2026-11-28")
    assert suggestions(journal, rival)["matching"] == 3 and suggestions(journal, rival)["free_count"] == 1
    barrier = Barrier(2)

    def attempt(target):
        worker = SQLiteStore(journal.path)
        worker.open()
        try:
            barrier.wait(timeout=10)
            assign(worker, target, [competing.id])
            return "ok"
        except ValueError as err:
            return str(err)
        finally:
            worker.close()

    with ThreadPoolExecutor(max_workers=2) as executor:
        assert sorted(executor.map(attempt, (trip_id, rival))) == ["drive_already_assigned", "ok"]


def test_live_assignment_uses_dates_ambiguity_and_only_new_identity(journal):
    current = trip(journal, "2026-11-27", "2026-11-27", status="active", now=BASE - timedelta(days=1))
    trip(journal, "2026-11-28", "2026-11-28", status="active")
    first = drive(journal, "first", BASE)
    assert journal.auto_assign_drive("camper", first.id, NOW, time_zone=ZONE) == current
    assert journal.insert_detected_drive(first) == (first.id, False)
    trip(journal, "2026-11-27", "2026-11-29", status="active")
    overlap = drive(journal, "overlap", BASE + timedelta(hours=3))
    assert journal.auto_assign_drive("camper", overlap.id, NOW, time_zone=ZONE) is None
    outside = drive(journal, "outside", BASE + timedelta(days=9))
    assert journal.auto_assign_drive("camper", outside.id, NOW, time_zone=ZONE) is None


def test_fuel_distance_is_unchanged_by_assignment_and_counts_each_interval_once(journal):
    begin = BASE + timedelta(hours=1)
    finish = BASE + timedelta(hours=10)
    for when in (begin, finish):
        journal.create_tank_event("camper", NOW, occurred_at=when, fuel_type="diesel",
                                  liters=30, fill_level="full")
        journal.insert_point(GPSPoint("camper", when, 50.0, 7.0))
    first = drive(journal, "outing", begin + timedelta(hours=1), metres=100_000)
    second = drive(journal, "workshop", begin + timedelta(hours=2), metres=100_000)
    assert journal.insert_drive(Drive("duplicate-import", "camper", first.started_at, first.ended_at,
                                     100_000, "gpx_segment", source="gpx")) == "duplicate-import"

    def interval():
        return journal.tankbook_snapshot("camper")["consumption"]["intervals"]["diesel"][0]

    initial = interval()
    assert initial["distance_km"] == 200 and initial["combined_l_per_100km"] == 15
    assert initial["quality"] == "estimated"
    assert initial["gps_diagnosis"]["excluded_drives"] == [{"drive_id": "duplicate-import", "reason": "duplicate_drive"}]
    target = trip(journal, "2026-11-27", "2026-11-27")
    assign(journal, target, [first.id])
    operation = journal.create_drive_operation("camper", [second.id], "workshop", NOW)
    assert interval() == initial
    journal.clear_drive_operation("camper", operation)
    assert interval() == initial


def test_schema_15_upgrade_rolls_back_after_ddl_failure_and_reopens(tmp_path):
    path = tmp_path / "schema15.db"
    legacy = SQLiteStore(path)
    with patch.object(storage, "SCHEMA_VERSION", 15), patch.object(SQLiteStore, "_migrate_v16"):
        legacy.open()
    seed_vehicles(legacy)
    entry = drive(legacy, "old", BASE)
    journal_trip = trip(legacy, "2026-11-27", "2026-11-27")
    legacy.link_drives(journal_trip, [entry.id], NOW)
    legacy.insert_point(GPSPoint("camper", BASE, 50.0, 7.0))
    legacy.close()
    migrate = SQLiteStore._migrate_v16

    def fail_after_ddl(store):
        migrate(store)
        raise RuntimeError("synthetic_ddl_failure")

    with patch.object(SQLiteStore, "_migrate_v16", fail_after_ddl), pytest.raises(RuntimeError, match="synthetic_ddl_failure"):
        legacy.open()
    with patch.object(storage, "SCHEMA_VERSION", 15), patch.object(SQLiteStore, "_migrate_v16"):
        legacy.open()
        assert "drive_operations" not in legacy.table_names()
        assert "departure_estimated" not in {row[1] for row in legacy.connection.execute("PRAGMA table_info(stops)")}
        legacy.close()
    for _ in range(2):
        legacy.open()
        assert legacy.connection.execute("PRAGMA foreign_key_check").fetchall() == []
        assert legacy.diagnostic_counts("camper")["gps_points"] == 1
        assert suggestions(legacy, journal_trip)["linked"] == 1
        legacy.close()
    with patch.object(storage, "SCHEMA_VERSION", 15), pytest.raises(RuntimeError, match="newer than supported"):
        legacy.open()
