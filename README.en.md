# Camper Travel Journal

<p align="center">
  <img src="https://raw.githubusercontent.com/balronu/ha-camper-travel-journal/main/assets/branding/logo.png" alt="Camper Travel Journal logo" width="220">
</p>

<h1 align="center">Camper Travel Journal</h1>
<p align="center">GPS drive management and camper travel journal for Home Assistant</p>
<p align="center"><strong>Version v0.6.3</strong></p>

Waste disposal stops are numbered by arrival in their own group. Adding an expense from a disposal stop selects Water & waste services.

<p align="center">
  <a href="https://github.com/balronu/ha-camper-travel-journal/releases/latest"><img src="https://img.shields.io/github/v/release/balronu/ha-camper-travel-journal?label=Release" alt="Release"></a>
  <a href="https://hacs.xyz/"><img src="https://img.shields.io/badge/HACS-Custom-orange" alt="HACS Custom Integration"></a>
  <a href="https://github.com/balronu/ha-camper-travel-journal/actions/workflows/tests.yml"><img src="https://img.shields.io/github/actions/workflow/status/balronu/ha-camper-travel-journal/tests.yml?label=CI" alt="CI"></a>
  <a href="https://github.com/balronu/ha-camper-travel-journal/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/balronu/ha-camper-travel-journal/validate.yml?label=Hassfest%20%2F%20HACS" alt="Hassfest and HACS validation"></a>
  <a href="https://github.com/balronu/ha-camper-travel-journal/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
</p>

[🇩🇪 Deutsch](README.md) | 🇬🇧 English

## What is Camper Travel Journal?

Camper Travel Journal is a GPS-powered drive manager and travel journal for Home Assistant. It
detects drives and stays, manages trips and places, and keeps vehicle expenses,
including fuel events, in an integration-owned local SQLite database. No
external cloud service is required.

The project is still actively evolving; practical validation on different
mobile browsers and Home Assistant setups is important.

## Features

- Automatic GPS drive and stay detection from a configured `device_tracker`,
  disabled by default.
- Pending GPS stop suggestions from confirmed `stationary_timeout` evidence;
  a suggestion becomes a stop only after user confirmation.
- Conservative drive detection with movement thresholds, duplicate filtering,
  jump protection and GPS-gap protection.
- Multiple campers through separate Home Assistant config entries.
- Trip management with dates, destinations, statuses and editing.
- Summary Card with active-trip priority and a compact selector for every trip
  of the configured vehicle. Metrics and actions always use the same trip.
- Manager Card for trips, drive assignment, manual drives and expenses.
- PDF travel reports with drives, expenses, stops and notes; reports are
  authenticated and generated in memory only.
- Map Card with CARTO Basemaps, GPS lines, drive sections and segment colors.
- Safe atomic PAJ GPX 1.1 import with preview, duplicate protection, period
  warnings and explicit target-trip selection.
- Expense management with stable categories, integer cents and currency checks,
  including optional multi-select water and waste services.
- Fuel log for diesel, AdBlue and other operating fluids with full-to-full
  intervals and consumption calculation.
- Existing fuel expenses can be linked into the fuel log without creating a
  duplicate cost record.
- Distance uses the odometer or, when fully covered, a clearly labelled
  estimated GPS distance. Possible diesel heater use can be included as a
  separate estimate.
- German and English user interfaces.
- A central Journal Card for new dashboards: select, open, edit, resume,
  pause, complete, delete or switch a trip while all trip sections use the
  same trip context.
- A running stay is automatically completed when the next drive starts. This
  flow was confirmed in a real-world practical test on 2026-10-25.

### Add existing drives and stays to a trip

Open a trip and select **Review and accept suggestions**. The Journal Card
automatically offers matching unassigned drives and pending vehicle stops,
including for completed trips and trips created after driving. Future trips
show a status message. Trip dates cover whole calendar days in the Home
Assistant time zone. Drives crossing a date boundary remain intact and are
marked.

Select the drives you want to add. Pending stays remain available afterward.
Review each stay as a place, overnight, drive interruption, or skip it.
Departures inferred from the next GPS drive start are marked as estimates.
A drive interruption requires two adjacent drives that already belong to the trip.

### Create a trip or activity from existing drives

Open **Unassigned drives** or **Drive history** in the Journal Card. Filter
by vehicle, date and assignment, then select the drives you want. **Create a
new trip** fills in the dates and lets you add a title, destination and
description. **Assign to an existing trip** adds the selection to a matching
trip for the same vehicle.

Use **Classify as a drive activity** to group workshop, maintenance, supply
or other drives with an optional name and note. Edit or clear an activity
under **Classified drives**. Moving classified drives to a trip requires
explicit confirmation.

### Database upgrade

v0.5.0 upgrades the SQLite schema to version 16. Back up the journal
database before upgrading. Returning to v0.4.1 requires a schema-15 backup.
[Database schema and backup details](docs/database-schema.md)

## HACS installation

1. Search for **Camper Travel Journal** in HACS. While the
   [HACS catalog submission](https://github.com/hacs/default/pull/12943) is pending,
   add `balronu/ha-camper-travel-journal` under **Custom repositories** as an Integration.
2. Install the [latest stable release](https://github.com/balronu/ha-camper-travel-journal/releases/latest).
3. Restart Home Assistant manually.
4. Add the integration under **Settings → Devices & services**.

The integration registers its versioned frontend bundle automatically. Do not
add a second Lovelace resource for the same JavaScript file. See
[docs/HACS_RELEASE_STRATEGY.md](docs/HACS_RELEASE_STRATEGY.md) for release and
HACS guidance.

The optional fuel-log module can import existing fuel expenses through **Import
from expenses** as an editable tank-event preview. The original expense is
linked one-to-one, so no second cost record is created. Imported expenses stay
visible and cannot be selected again.

The **Water & waste services** expense category optionally supports multiple
services (electricity/shore power, fresh water, grey water, toilet cassette and
shower). The total is stored once and existing expenses remain unchanged.

### Fuel log and consumption

The fuel log supports **diesel**, **AdBlue** and other operating fluids.
Consumption intervals are calculated between two full refuels and may include
partial refuels. If no valid odometer interval is available, a fully covered
GPS drive distance can be used as an **estimate**; incomplete GPS coverage does
not produce a seemingly precise value. Diesel consumption includes driving and
heating by default. The estimate uses GPS and GPX drives for the vehicle
regardless of assignment and counts overlapping sections only once. A heater is not detected automatically and engine versus
heater use cannot be separated exactly. Explicit heater data may be entered to
produce a separate estimate.

## First setup

Setup requires a vehicle name and a `device_tracker` entity with numeric
`latitude` and `longitude` attributes. Enable recording only after checking the
tracker and your privacy requirements. Interval, minimum movement, stop
detection, GPS gap, plausible maximum speed and unassigned-point retention are
configurable options.

Trip start and end dates are planning/display fields; a start date does not
automatically activate a trip. GPS recording runs independently when enabled.
Newly detected drives are assigned automatically only when exactly one active
trip exists for the configured vehicle; otherwise they remain unassigned until
you choose a trip.

## Dashboard cards

> **IMPORTANT – LOVELACE CARDS HAVE CHANGED!**
>
> v0.3.0 consolidates the previous card structure. New dashboards only need
> `Camper Travel Journal – Reisetagebuch`. Summary, Manager, Map and
> Diagnostics remain functional for existing dashboards, but are no longer
> offered for new cards and display a migration notice. Existing trips,
> drives, GPS data, overnight places, ratings and expenses are retained.

### Migration {#migration}

After updating, manually replace the previous individual cards in dashboards
with the central Journal Card. HACS does not provide a custom warning banner;
the notice is therefore shown inside every legacy card and documented here and
in the release notes.

For new dashboards, use the central Journal Card:

```yaml
type: custom:camper-travel-journal-journal-card
vehicle_id: <config-entry-id>
```

The workflow is **select trip → open trip → use trip actions → switch trip**.
Status actions affect only the open trip; “Switch trip” does not change its
status.
Without an open trip, trip forms, maps, GPX and PDF actions are hidden. The
Diagnostics Card remains independent. Existing Summary, Manager and Map cards
remain supported for compatibility.

Add the cards through the Lovelace visual editor or YAML:

```yaml
type: custom:camper-travel-journal-summary-card
vehicle_id: <config-entry-id>
```

```yaml
type: custom:camper-travel-journal-manager-card
vehicle_id: <config-entry-id>
```

The central Journal Card is the only new card type offered by the Lovelace
catalog. Existing Summary, Manager, Map and Diagnostics cards remain usable in
YAML and existing dashboards. The Map Card displays stored GPS
lines and drive segments, does not calculate road routes, and uses no geocoding
or routing service:

```yaml
type: custom:camper-travel-journal-map-card
vehicle_id: <config-entry-id>
```

Choose the provider under **Settings → Devices & services → Camper Travel
Journal → Configure**. CARTO Basemaps uses the official Voyager raster URL and
the attribution `© OpenStreetMap contributors, © CARTO`. The API key is stored
in a password field, is never prefilled when editing, and is passed to the
browser for tile requests; it is therefore visible in browser network tools.
The key can be changed or removed. Without a provider, no external background
map is requested and the GPS route remains visible. Manual
`tile_url`/`tile_attribution` values remain compatible for advanced card
configuration.
Historical points without an unambiguous drive membership are not presented as
exact assignments.

The Summary Card prefers active trips. When several trips are active, it makes
a deterministic choice using the latest `started_at` and, for ties, the trip
ID. With no active trip, the same rule applies to all trips. The selection
survives refreshes, and title, period, status, metrics and actions always come
from that selected trip.

## Screenshots

The following anonymized synthetic screenshots show the opened trip context on
desktop and mobile, plus the travel map:

| View | Preview |
| --- | --- |
| Journal Card, desktop | ![Opened Journal Card on desktop](docs/screenshots/dashboard-desktop.png) |
| Journal Card, mobile | ![Opened Journal Card on mobile](docs/screenshots/journal-mobile.png) |
| Travel map | ![Travel map with GPS track](docs/screenshots/map.png) |

No separate published screenshots for the fuel log, consumption, or expense
views are currently included. Private GPS positions and invented product views
are not published as evidence.

## GPS recording and GPX import

Live GPS drives are stored idempotently for the same vehicle and GPS points.
Slightly different completion times are merged only when at least two points
overlap and at least 80% of the smaller point sequence is shared; real adjacent
drives with only one boundary point remain separate. A stationary timeout
confirms the end of a drive but stores the last reliable movement sample as the
actual end time. The optional diagnostics card shows the last valid
tracker timestamp, detector state, end reason, stationary/GPS-gap thresholds,
and rejection counters without coordinates or route geometry. A stationary
stop still requires a later valid tracker point; no automatic timer completion
is enabled.

Recording reacts to tracker events, rejects invalid points and keeps sensitive
coordinates local.

Use **Import GPX** in the Manager Card to analyze a PAJ GPX 1.1 file. The
preview shows GPS points, drive sections, timestamps, distance, gaps and
duplicate conflicts. The camper and target trip are visible before confirmation;
the target trip can be selected or left empty to save free drives. Trip-period
differences produce warnings but do not block the import. Only explicit
confirmation writes atomically to the local database.

## Practically validated workflows

The stable release was practically checked with a real PAJ GPX file: 903 GPS
points were processed into three drive sections covering about 1,118.7 km.
Drive assignment to a trip, distance totals and expense management were
successfully verified. These results document the tested workflow with the
data used; they are not a general compatibility promise for every Home
Assistant or browser environment.

## Trip and expense management

Trips can be created, edited, started, paused and completed. Detected drives can
be linked to or unlinked from a trip, and manual drives can be stored separately.
Expenses are summed per trip as integer cents. Mixed currencies are never added
silently.

The v0.3.1 trip actions remain available in the central Journal Card: resume,
complete, edit, delete and switch trip, with status-dependent actions and the
existing delete confirmation. v0.3.5 gives these actions a consistent,
responsive button grid with two columns and a single-column fallback below
420 px; the separate red delete button and its confirmation dialog are
unchanged.

## Places, Home and reverse geocoding

Drive endpoints can be labelled from manual place names, the Home Assistant
`zone.home`, an unambiguous stay on the same trip, or optional reverse
geocoding. Manual names are preserved; coordinates remain the fallback when no
unambiguous information exists. Home detection uses the configured radius and
never creates a stay automatically.

Reverse geocoding is disabled by default. When explicitly enabled, only
relevant drive endpoints are sent to Nominatim. Timeout, caching and the
offline coordinate fallback remain active. See the
[Lovelace and privacy documentation](docs/lovelace.md).

## PDF travel report

The authenticated export creates a German or English PDF in memory. It
contains the summary, drives, stays, places, ratings, expenses and a
geographically correct offline travel map on a neutral background. Start,
destination and confirmed overnight places are marked; identical labels are
grouped. Long tables split with repeated headers, and HTTPS websites are
emitted as clickable links.

## Privacy and local storage

The integration stores its data in `camper_travel_journal.db` in the Home
Assistant configuration directory. It does not use Recorder or MariaDB and
does not send GPS data to an external service. Include this SQLite file in your
backups. Do not publish private coordinates, tokens or unredacted logs in
issues or tests.

## Known limitations

- The scope is focused on the travel journal, drives, stays, expenses, fuel log,
  consumption calculation and GPX import.
- Historical beta changes remain documented in the changelog.
- Retention calculates candidates but does not automatically delete in this
  version.
- Mobile Safari/WebKit and productive installations still need practical
  validation.
- There is no automatic fuel-station detection and no direct integration with
  the separate **Mobile Fuel Stations** or **Camper Route Planner** projects.
  Those integrations are not available in v0.4.1.
- GPS-based consumption is an estimate; no exact value is shown when coverage
  is insufficient.

Technical details about versioned frontend delivery are documented in the
[frontend cache documentation](docs/frontend-cache.md); the current project
version is shown by the release badges above.

## Roadmap

See the status-separated [docs/ROADMAP.md](docs/ROADMAP.md). Planned work
includes expanded statistics, exports and complete Lovelace stop management.
The map view, central Journal Card and authenticated PDF travel reports are
part of v0.3.0.

### v0.4.1 – compact journal selection

When no trip is open, the central Journal Card now shows only its title, the
trip selector, and the **Open trip** and **New trip** actions. The welcome area
and any expand/collapse interaction are removed; open-trip modules, existing
YAML configuration, and stored data remain unchanged.

## Support and contributing

- [Report a bug](https://github.com/balronu/ha-camper-travel-journal/issues/new?template=bug_report.yml)
- [Request a feature](https://github.com/balronu/ha-camper-travel-journal/issues/new?template=feature_request.yml)
- [Issues and pull requests](https://github.com/balronu/ha-camper-travel-journal/issues)
- [Releases](https://github.com/balronu/ha-camper-travel-journal/releases)
- [Feature matrix](docs/v0.3.0-feature-matrix.md) · [Lovelace cards](docs/lovelace.md)
- [Upgrade](docs/upgrade-v0.3.0.md) · [Architecture](docs/architecture.md) · [Test plan](docs/test-plan.md)

Contributions with synthetic test data, a clear problem statement and focused
regression tests are especially welcome. Changes to GPS, trip or expense logic
should preserve existing data and atomic backend validation.

## License

Camper Travel Journal is released under the [MIT License](LICENSE).
