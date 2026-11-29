"""Date ranges and bounded queries for vehicle drive management."""

from dataclasses import dataclass
from datetime import date, datetime, time, timedelta, timezone
from zoneinfo import ZoneInfo

DRIVE_CATEGORIES = ("workshop", "maintenance", "supply", "other")
DRIVE_FILTERS = ("all", "unassigned", "trip", "classified", *DRIVE_CATEGORIES)
MAX_DRIVE_SELECTION = 200
MAX_PAGE_SIZE = 100

OWNERSHIP = """
    LEFT JOIN trip_drives td ON td.drive_id=d.id
    LEFT JOIN drive_operation_drives od ON od.drive_id=d.id
    LEFT JOIN drive_operations o ON o.id=od.operation_id
"""

DRIVE_STAY_EXCLUSIONS = """
    AND NOT EXISTS (
        SELECT 1 FROM drive_deletion_exclusions x
        WHERE x.vehicle_id=s.vehicle_id AND x.ended_at=s.arrived_at
          AND s.drive_id IS NULL AND s.source='stationary_timeout'
    )
"""


@dataclass(frozen=True)
class DriveWindow:
    """An optionally bounded UTC interval with an exclusive upper bound."""

    start: datetime | None = None
    end: datetime | None = None

    def drive_sql(self, alias: str = "d") -> tuple[str, list[str]]:
        filters, args = [], []
        if self.end is not None:
            filters.append(f"{alias}.started_at < ?")
            args.append(self.end.isoformat())
        if self.start is not None:
            filters.append(f"({alias}.started_at >= ? OR {alias}.ended_at > ?)")
            args.extend([self.start.isoformat()] * 2)
        return "".join(f" AND {item}" for item in filters), args

    def contains_drive(self, started_at: str, ended_at: str) -> bool:
        start, end = datetime.fromisoformat(started_at), datetime.fromisoformat(ended_at)
        return (self.end is None or start < self.end) and (
            self.start is None or start >= self.start or end > self.start
        )

    def crosses_boundary(self, started_at: str, ended_at: str) -> bool:
        start, end = datetime.fromisoformat(started_at), datetime.fromisoformat(ended_at)
        return bool((self.start is not None and start < self.start)
                    or (self.end is not None and end > self.end))


def date_window(start_date: str | None, end_date: str | None, time_zone: str) -> DriveWindow:
    """Interpret whole calendar days in the configured Home Assistant zone."""
    zone = ZoneInfo(time_zone)
    try:
        start_day = date.fromisoformat(start_date) if start_date else None
        end_day = date.fromisoformat(end_date) if end_date else None
        if start_day and end_day and end_day < start_day:
            raise ValueError
        start = datetime.combine(start_day, time.min, zone) if start_day else None
        end = datetime.combine(end_day + timedelta(days=1), time.min, zone) if end_day else None
    except (ValueError, OverflowError) as err:
        raise ValueError("trip_date_range_invalid") from err
    return DriveWindow(
        start.astimezone(timezone.utc) if start else None,
        end.astimezone(timezone.utc) if end else None,
    )


def trip_window(trip, time_zone: str) -> DriveWindow:
    window = date_window(trip["start_date"], trip["end_date"], time_zone)
    start = window.start
    end = window.end
    if start is None and not trip["end_date"]:
        start = datetime.fromisoformat(trip["started_at"]).astimezone(timezone.utc)
    if end is None and trip["ended_at"]:
        end = datetime.fromisoformat(trip["ended_at"]).astimezone(timezone.utc)
    return DriveWindow(start, end)


def selected_ids(drive_ids: list[str]) -> list[str]:
    if not drive_ids or len(drive_ids) > MAX_DRIVE_SELECTION:
        raise ValueError("drive_selection_invalid")
    if len(set(drive_ids)) != len(drive_ids):
        raise ValueError("drive_selection_duplicate")
    return drive_ids


def validate_page(limit: int, offset: int) -> None:
    if not 1 <= limit <= MAX_PAGE_SIZE or offset < 0:
        raise ValueError("drive_page_invalid")


def history_filter(kind: str) -> tuple[str, list[str]]:
    if kind == "all":
        return "", []
    if kind == "unassigned":
        return " AND td.drive_id IS NULL AND od.drive_id IS NULL", []
    if kind == "trip":
        return " AND td.drive_id IS NOT NULL", []
    if kind == "classified":
        return " AND od.drive_id IS NOT NULL", []
    if kind in DRIVE_CATEGORIES:
        return " AND o.category=?", [kind]
    raise ValueError("drive_filter_invalid")
