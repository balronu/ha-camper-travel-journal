# Camper Travel Journal v0.5.0

## Deutsch

- Passende freie Fahrten und offene GPS-Stoppvorschläge werden beim Öffnen
  einer Reise angeboten. Das schließt nachträglich angelegte Reisen ein.
- Die Fahrtenhistorie ist in der Journal Card erreichbar. Eine Auswahl lässt
  sich einer bestehenden Reise zuordnen, als neue Reise speichern oder als
  eigenständiger Fahrtvorgang klassifizieren.
- Das Tankbuch berücksichtigt GPS-Fahrten unabhängig von ihrer Zuordnung.
  Geschätzte Abfahrtszeiten sind als solche markiert.
- PDF-Rendering, GPX-Dekodierung und Routenvereinfachung laufen außerhalb
  des Home-Assistant-Event-Loops. Die Installationshinweise berücksichtigen
  den laufenden HACS-Katalog-Review.

Erstelle vor dem Upgrade eine Sicherung. Die Journal-Datenbank wird
transaktional auf Schema 16 erweitert. Für eine Rückkehr zu v0.4.1 ist eine
Sicherung mit Schema 15 erforderlich.

## English

- The Journal Card suggests matching unassigned drives and pending stays
  when opening a trip, including retroactive trips.
- The drive history lets you create or update trips and classify selected
  drives into independent activities.
- The fuel log includes eligible GPS drives regardless of assignment.
  Inferred departures are labelled as estimates.
- PDF rendering, GPX decoding and route simplification run off the Home
  Assistant event loop.

Back up the journal before upgrading to schema 16. Downgrading to v0.4.1
requires restoring a schema-15 backup.
