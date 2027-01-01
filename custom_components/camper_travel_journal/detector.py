"""Conservative, gap-aware drive detection state machine."""

from dataclasses import dataclass
from datetime import datetime, timedelta
from uuid import uuid4

from .const import DEFAULT_MAX_GPS_GAP, DEFAULT_MAX_PLAUSIBLE_SPEED_KMH, DEFAULT_STOP_AFTER
from .models import Drive, DriveState, GPSPoint
from .validation import ensure_aware_utc, validate_point


@dataclass(frozen=True, slots=True)
class DetectorConfig:
    min_movement_m: float = 25.0
    start_samples: int = 2
    stop_after: timedelta = DEFAULT_STOP_AFTER
    max_gap: timedelta = DEFAULT_MAX_GPS_GAP
    max_speed_kmh: float = DEFAULT_MAX_PLAUSIBLE_SPEED_KMH
    include_origin: bool = False


@dataclass(frozen=True, slots=True)
class DetectionEvent:
    kind: str
    at: datetime
    drive: Drive | None = None
    reason: str | None = None
    stationary_since: GPSPoint | None = None
    stationary_until: GPSPoint | None = None


class DriveDetector:
    """Detect drives without bridging a GPS outage by an air-line segment."""

    def __init__(self, vehicle_id: str, config: DetectorConfig | None = None) -> None:
        self.vehicle_id = vehicle_id
        self.config = config or DetectorConfig()
        self.state = DriveState.STOPPED
        self.previous: GPSPoint | None = None
        self.origin: GPSPoint | None = None
        self.drive_started: GPSPoint | None = None
        self.last_moving: GPSPoint | None = None
        self.distance_m = 0.0
        self.start_count = 0

    def ingest(self, point: GPSPoint) -> list[DetectionEvent]:
        """Consume one point and emit lifecycle events."""
        events: list[DetectionEvent] = []
        if self.previous is not None:
            elapsed = ensure_aware_utc(point.recorded_at) - ensure_aware_utc(self.previous.recorded_at)
            if elapsed > self.config.max_gap:
                if self.state == DriveState.DRIVING:
                    events.append(DetectionEvent("gps_gap", point.recorded_at, reason="gap_not_counted_as_distance"))
                    if self.previous is not None:
                        events.append(self._finish(self.previous, "gps_gap"))
                        self.state = DriveState.GPS_GAP
                else:
                    self.state = DriveState.GPS_GAP
                self.start_count = 0
                self.previous = point
                return events
            result = validate_point(point, self.previous, self.config.max_speed_kmh)
            if not result.accepted:
                events.append(DetectionEvent("rejected", point.recorded_at, reason=result.reason))
                self.previous = point
                return events
            moved = (result.distance_m or 0.0) >= self.config.min_movement_m
            if moved:
                if self.state in (DriveState.STOPPED, DriveState.GPS_GAP):
                    self.start_count += 1
                    self.origin = self.previous if self.config.include_origin else None
                    self.distance_m = (result.distance_m or 0.0) if self.origin else 0.0
                    self.state = DriveState.START_CANDIDATE
                    if self.start_count >= self.config.start_samples:
                        self.state = DriveState.DRIVING
                        self.drive_started = self.previous
                        self.last_moving = point
                        self.distance_m = result.distance_m or 0.0
                        events.append(DetectionEvent("drive_started", point.recorded_at))
                elif self.state == DriveState.START_CANDIDATE:
                    self.start_count += 1
                    if self.start_count >= self.config.start_samples:
                        self.state = DriveState.DRIVING
                        self.drive_started = self.origin or self.previous or point
                        self.last_moving = point
                        self.distance_m += result.distance_m or 0.0
                        events.append(DetectionEvent("drive_started", point.recorded_at))
                elif self.state == DriveState.DRIVING:
                    self.distance_m += result.distance_m or 0.0
                    self.last_moving = point
            elif self.state == DriveState.DRIVING and self.last_moving is not None:
                if ensure_aware_utc(point.recorded_at) - ensure_aware_utc(self.last_moving.recorded_at) >= self.config.stop_after:
                    events.append(self._finish(point, "stationary_timeout", stationary_since=self.last_moving))
            elif self.state == DriveState.START_CANDIDATE:
                self.start_count = 0
                self.state = DriveState.STOPPED
        self.previous = point
        return events

    def arrive_home(self, point):
        """End a moving drive at the first valid home sample, without waiting."""
        if self.drive_started:
            return self._finish(point, "home_arrival")
        self.start_count = 0
        self.state = DriveState.STOPPED
        return None

    def _finish(self, point: GPSPoint, reason: str, *, stationary_since: GPSPoint | None = None) -> DetectionEvent:
        started = self.drive_started or point
        # The timeout sample confirms that the vehicle stayed stationary; it
        # is not itself a movement endpoint. Keep the detection time on the
        # event, but persist the last trustworthy movement sample as the
        # drive's actual end.
        ended = self.last_moving if reason == "stationary_timeout" and self.last_moving is not None else point
        drive = Drive(str(uuid4()), self.vehicle_id, started.recorded_at, ended.recorded_at, self.distance_m, reason,
                      start_latitude=started.latitude, start_longitude=started.longitude,
                      end_latitude=ended.latitude, end_longitude=ended.longitude)
        self.state = DriveState.STOPPED
        self.drive_started = None
        self.last_moving = None
        self.distance_m = 0.0
        self.start_count = 0
        return DetectionEvent(
            "drive_finished",
            point.recorded_at,
            drive=drive,
            stationary_since=stationary_since,
            stationary_until=point if stationary_since is not None else None,
        )

    def finish_at_end(self) -> list[DetectionEvent]:
        """Close an open import preview at its last observed point.

        End-of-file is a boundary, not evidence of a stationary pause; the
        event is therefore labelled ``track_end`` and never bridges a gap.
        """
        if self.state != DriveState.DRIVING or self.previous is None:
            return []
        return [self._finish(self.previous, "track_end")]
