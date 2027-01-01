# Camper Travel Journal

<p align="center">
  <img src="https://raw.githubusercontent.com/balronu/ha-camper-travel-journal/main/assets/branding/logo.png" alt="Camper Travel Journal Logo" width="220">
</p>

<h1 align="center">Camper Travel Journal</h1>
<p align="center">GPS-Fahrtenverwaltung und Wohnmobil-Reisetagebuch für Home Assistant</p>
<p align="center"><strong>Version v0.6.3</strong></p>

<p align="center">
  <a href="https://github.com/balronu/ha-camper-travel-journal/releases/latest"><img src="https://img.shields.io/github/v/release/balronu/ha-camper-travel-journal?label=Release" alt="Release"></a>
  <a href="https://hacs.xyz/"><img src="https://img.shields.io/badge/HACS-Custom-orange" alt="HACS Custom Integration"></a>
  <a href="https://github.com/balronu/ha-camper-travel-journal/actions/workflows/tests.yml"><img src="https://img.shields.io/github/actions/workflow/status/balronu/ha-camper-travel-journal/tests.yml?label=CI" alt="CI"></a>
  <a href="https://github.com/balronu/ha-camper-travel-journal/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/balronu/ha-camper-travel-journal/validate.yml?label=Hassfest%20%2F%20HACS" alt="Hassfest and HACS validation"></a>
  <a href="https://github.com/balronu/ha-camper-travel-journal/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
</p>

🇩🇪 Deutsch | [🇬🇧 English](README.en.md)

## Was ist Camper Travel Journal?

Camper Travel Journal ist eine GPS-gestützte Fahrtenverwaltung und ein Reisetagebuch für Home Assistant.
Es erkennt Fahrten und Aufenthalte, verwaltet Reisen und Stellplätze und hält
Fahrzeugkosten einschließlich Tankvorgängen lokal in einer eigenen SQLite-
Datenbank. Die Integration benötigt keinen externen Cloud-Dienst.

Die Integration ist weiterhin ein aktives Projekt; Praxisvalidierung auf
verschiedenen mobilen Browsern und in unterschiedlichen Home-Assistant-
Installationen bleibt wichtig.

## Nummerierte Stopps in der Reiseübersicht

Pausenstopps, Zwischenübernachtungen und Reiseziele haben jeweils eine eigene Liste. Jede Liste beginnt bei 1 und ist nach Ankunft sortiert. Tankstopps, Entsorgungsstopps und weitere Orte erscheinen bei Bedarf separat. Die Gruppen lassen sich einzeln einklappen.

Die Nummern gelten auch bei der Bearbeitung und der Kostenzuordnung. Bei Änderungen der Stoppart oder der Ankunftszeit werden sie neu berechnet. Kosten bleiben über die interne ID mit dem richtigen Stopp verbunden. Bestehende Stopps behalten ihre Kategorie.

## Tagebuch abschließen

Bei der Heimkehr endet die Reise. In der Reiseauswahl und im Kopf der Reise steht zunächst „Reise beendet · Einträge offen“. Auch bestehende beendete Reisen erhalten diesen Hinweis.

Mit „Einträge vollständig“ markierst du selbst, dass alle gewünschten Kosten, Bewertungen und Notizen eingetragen sind. „Einträge wieder öffnen“ ändert nur diese Markierung. Die GPS-Aufzeichnung für die alte Reise bleibt beendet. „Reise wieder aktivieren“ ist weiterhin eine separate Aktion und setzt die Markierung zurück.

## Spontan reisen

Bei aktiver GPS-Aufzeichnung und verfügbarer `zone.home` startet die Reise beim
Verlassen des eingestellten Heimradius. Der erste gültige GPS-Punkt zurück im
Radius beendet eine eindeutige aktive Reise sofort, auch bei einer Durchfahrt.
Ohne Planung entsteht beispielsweise „Reise ab 01.01.2027“. Eine einzelne
für diesen Tag geplante Reise mit Heimstart wird übernommen. Pausierte Reisen
und mehrdeutige Zuordnungen bleiben zur manuellen Bearbeitung erhalten.
Abweichende Start- und Endorte lassen sich im Reiseformular eintragen.
Diese Grenzen bedienst du manuell. Leere Ortsfelder bedeuten Zuhause.

Nach der eingestellten Standzeit speichert das Journal einen erkannten
Reisestopp. Beim Weiterfahren wird ein Pausenstopp ab sechs Stunden über
einen lokalen Datumswechsel als Übernachtung eingestuft. Eigene Zuordnungen
bleiben bestehen. Für mehrere Reiseziele wähle bei jedem passenden Stopp
„Reiseziel“. Die Auswahl speichert sofort. „+ Kosten“ am Stopp übernimmt
Platz, Datum und Kategorie. Bei der allgemeinen Kosteneingabe wird nur ein
eindeutiger Treffer nach Datum und passender Kategorie vorausgewählt.
Bewertungen öffnen sich auf Wunsch, mit halben Sternen und optionalem Text.

Die Optionen „Reisen zu Hause starten und beenden“ und „Erkannte Reisestopps
automatisch speichern“ sind getrennt abschaltbar. Der Import älterer GPX-Dateien
und bereits gespeicherte Reisen werden nicht automatisch neu aufgeteilt.
Vor der Migration auf Datenbankschema 18 eine Sicherung anlegen.

## Funktionen

- Automatische GPS-Fahrten- und Aufenthaltserkennung über einen konfigurierten
  `device_tracker`, standardmäßig deaktiviert.
- Pending-GPS-Stoppvorschläge aus bestätigter `stationary_timeout`-Evidenz;
  außerhalb zugeordneter Reisen und bei ausgeschalteter Stoppspeicherung bleiben Vorschläge offen.
- Konservative Erkennung von Fahrten mit Mindestbewegung, Duplikatfilter,
  Sprungschutz und Schutz vor künstlichen Luftlinien über GPS-Lücken.
- Mehrere Fahrzeuge über getrennte Home-Assistant-Config-Entries.
- Reiseverwaltung mit Zeitraum, Ziel, Status und Bearbeitung.
- Summary Card mit aktiver Reise als Standard und kompakter Auswahl aller
  Reisen des Fahrzeugs. Kennzahlen und Aktionen gehören immer zur Auswahl.
- Manager Card für Reisen, Fahrtzuordnung, manuelle Fahrten und Kosten.
- PDF-Reiseberichte mit Fahrten, Kosten, Zwischenstopps und Notizen; Berichte
  werden authentifiziert und nur im Speicher erzeugt.
- Map Card mit CARTO Basemaps, GPS-Linien, Fahrtabschnitten und Segmentfarben.
- Sicherer, atomarer GPX-Import für PAJ-GPX-1.1-Dateien mit Vorschau,
  Duplikatschutz, Zeitraumwarnungen und expliziter Zielreise.
- Kostenverwaltung mit stabilen Kategorien, Cent-Beträgen und
  Währungsprüfung.
- Tankbuch für Diesel, AdBlue und weitere Betriebsstoffe mit Volltankintervallen
  und Verbrauchsberechnung.
- Vorhandene Kraftstoffausgaben können verknüpft übernommen werden; dadurch
  entsteht keine doppelte Kostenbuchung.
- Die Verbrauchsstrecke stammt vom Kilometerstand oder – mit transparenter
  Kennzeichnung als Schätzung – aus GPS-Fahrten. Ein möglicher Verbrauch einer
  Diesel-Standheizung kann separat als Schätzung berücksichtigt werden.
- Deutsche und englische Benutzeroberfläche.
- Zentrale Journal Card für neue Dashboards: Reise auswählen, öffnen,
  bearbeiten, fortsetzen, pausieren, beenden, löschen oder wechseln; alle
  Reisebereiche verwenden denselben Reisekontext.
- Ein laufender Aufenthalt wird beim Beginn einer neuen Fahrt automatisch
  abgeschlossen. Dieser Ablauf wurde am 25.10.2026 im realen Praxistest bestätigt.

### Kraftstoffkosten

Bei der Kategorie **Kraftstoff** sind getankte Liter und Literpreis optional.
Wenn zwei der drei Werte vorhanden sind, wird der fehlende Wert berechnet.
Deutsche Kommaeingaben werden unterstützt; Betrag wird mit zwei, Liter und
Literpreis mit bis zu drei Nachkommastellen dargestellt. Alte Kraftstoffkosten
ohne diese Angaben bleiben gültig.

Im aktivierbaren Tankbuch können vorhandene Kraftstoffkosten über **Aus Kosten
übernehmen** als bearbeitbare Tankvorschau übernommen werden. Die ursprüngliche
Ausgabe wird 1:1 verknüpft; es entsteht keine zweite Kostenbuchung. Bereits
übernommene Ausgaben sind gekennzeichnet und nicht erneut auswählbar.

### Verbrauch und Tankbuch

Das Tankbuch unterstützt **Diesel**, **AdBlue** und weitere Betriebsstoffe.
Verbrauchsintervalle werden zwischen zwei Volltankungen berechnet und können
Teilbetankungen einschließen. Wenn kein gültiger Kilometerstand vorliegt, wird
eine vollständig abgedeckte GPS-Fahrstrecke als **geschätzte** Alternative
verwendet; unvollständige GPS-Abdeckung ergibt keinen scheinbar exakten Wert.
Die Schätzung umfasst GPS- und GPX-Fahrten des Fahrzeugs unabhängig von
ihrer Zuordnung und berücksichtigt überlappende Streckenabschnitte einmal.
Dieselverbrauch umfasst grundsätzlich Fahren und Heizen. Eine mögliche
Standheizung wird nicht automatisch erkannt und nicht exakt vom Motorverbrauch
getrennt. Sie kann nur über ausdrücklich erfasste Heizdaten separat geschätzt
werden.

### Bemerkungen zu Kosten

Jede Ausgabe kann optional eine mehrzeilige Bemerkung mit bis zu 2.000 Zeichen
enthalten. Zeilenumbrüche und Sonderzeichen werden in der Journal Card und im
PDF-Reisebericht sicher als Text dargestellt. Bestehende Ausgaben ohne
Bemerkung bleiben gültig.

### Ver- & Entsorgung

Die Kostenkategorie **Ver- & Entsorgung** kann optional mehrfach auswählbare
Leistungen enthalten: Strom/Landstrom, Frischwasser, Grauwasser,
Toilettenkassette und Dusche. Der Betrag wird einmal gespeichert. Die
Leistungen werden über stabile technische Schlüssel in einer additiven
Migration gespeichert; bestehende Ausgaben werden nicht verändert.

### Fahrten und Aufenthalte nachträglich übernehmen

Öffne eine Reise und wähle **Vorschläge prüfen und übernehmen**. Die Journal
Card bietet passende freie Fahrten und offene GPS-Stoppvorschläge des Fahrzeugs
automatisch an. Das gilt auch für abgeschlossene und nachträglich angelegte
Reisen. Bei zukünftigen Reisen zeigt die Karte einen Hinweis. Start und Ende
zählen als ganze Kalendertage in der Home-Assistant-Zeitzone. Fahrten, die eine
Reisegrenze überschneiden, bleiben vollständig und sind gekennzeichnet.

Wähle die gewünschten Fahrten aus und übernimm sie. Offene Stoppvorschläge
bleiben anschließend verfügbar. Prüfe jeden Aufenthalt als Ort, Übernachtung
oder Fahrtunterbrechung, oder verwirf den Vorschlag. Aus einem nachfolgenden
GPS-Fahrtstart abgeleitete Abfahrten sind als geschätzt gekennzeichnet. Für
eine Fahrtunterbrechung müssen beide benachbarten Fahrten zur Reise gehören.

### Reisen und Fahrtvorgänge aus vorhandenen Fahrten

Öffne **Nicht zugeordnete Fahrten** oder **Fahrtenhistorie** direkt in der
Journal Card. Filtere nach Fahrzeug, Zeitraum und Zuordnung und markiere
die gewünschten Fahrten. Unter **Neue Reise erstellen** kannst du den
vorgeschlagenen Zeitraum anpassen und Name, Ziel und Beschreibung ergänzen.
**Bestehender Reise zuordnen** übernimmt sie in eine passende Reise desselben
Fahrzeugs.

Für einen Werkstattbesuch wähle **Als Fahrtvorgang klassifizieren** und ergänze
bei Bedarf Name und Bemerkung. Unter **Klassifizierte Fahrten** kannst du
Vorgänge bearbeiten oder aufheben. Die Übernahme einer klassifizierten Fahrt
in eine Reise erfordert eine gesonderte Bestätigung.

### Datenbank-Upgrade

v0.5.0 aktualisiert das SQLite-Schema auf Version 16. Erstelle vor dem Upgrade
eine Sicherung der Journal-Datenbank. Eine Rückkehr zu v0.4.1 erfordert eine
Sicherung mit Schema 15. [Datenbankschema und Sicherung](docs/database-schema.md)

## Installation über HACS

1. Suche in HACS nach **Camper Travel Journal**. Solange der
   [HACS-Katalogeintrag](https://github.com/hacs/default/pull/12943) aussteht,
   füge das GitHub-Repository `balronu/ha-camper-travel-journal` unter
   **Benutzerdefinierte Repositories** als Integration hinzu.
2. Installiere das [aktuelle Stable-Release](https://github.com/balronu/ha-camper-travel-journal/releases/latest).
3. Starte Home Assistant manuell neu.
4. Füge die Integration unter **Einstellungen → Geräte & Dienste** hinzu.

Die Integration registriert ihr versioniertes Frontend-Bundle selbst. Eine
zusätzliche Lovelace-Ressource mit derselben JavaScript-Datei ist nicht nötig.
Die Release- und HACS-Hinweise stehen in
[docs/HACS_RELEASE_STRATEGY.md](docs/HACS_RELEASE_STRATEGY.md).

## Erste Einrichtung

Beim Einrichten werden ein Fahrzeugname und eine `device_tracker`-Entität mit
numerischen `latitude`-/`longitude`-Attributen benötigt. Aktiviere die
Aufzeichnung erst, wenn Tracker und Datenschutzanforderungen geprüft sind.
Intervall, Mindestbewegung, Stopperkennung, GPS-Lücke, plausible
Maximalgeschwindigkeit und Aufbewahrung unzugeordneter Punkte sind Optionen.

Start- und Enddatum einer Reise dienen der Planung und Anzeige; ein Startdatum
aktiviert eine Reise nicht automatisch. Die GPS-Aufzeichnung läuft unabhängig
vom Reisestatus, sofern sie aktiviert ist. Eine neu erkannte Fahrt wird nur
automatisch zugeordnet, wenn für das konfigurierte Fahrzeug genau eine aktive
Reise zum Fahrtzeitraum passt. Übrige Fahrten erscheinen als Vorschläge.

## Dashboard-Karten

> **WICHTIG – LOVELACE-KARTEN GEÄNDERT!**
>
> Mit v0.3.0 wird die bisherige Kartenstruktur zusammengeführt. Für neue
> Dashboards wird nur noch `Camper Travel Journal – Reisetagebuch` benötigt.
> Summary-, Manager-, Map- und Diagnostics-Karten bleiben für bestehende
> Dashboards funktionsfähig, werden aber nicht mehr für neue Dashboards
> angeboten und zeigen einen Migrationshinweis. Bestehende Reisen, Fahrten,
> GPS-Daten, Übernachtungen, Bewertungen und Kosten bleiben erhalten.

### Migration {#migration}

Nach dem Update bitte die bisherigen Einzelkarten im Dashboard manuell durch
die zentrale Journal Card ersetzen. HACS unterstützt hierfür keinen eigenen
Warnbanner; der Hinweis wird deshalb in jeder Legacy-Karte angezeigt und steht
zusätzlich in diesen Release Notes und der README.

Für neue Dashboards wird die zentrale Journal Card empfohlen:

```yaml
type: custom:camper-travel-journal-journal-card
vehicle_id: <config-entry-id>
```

Der Ablauf lautet **Reise auswählen → Reise öffnen → Reiseaktionen nutzen → Reise
wechseln**. Statusaktionen verändern nur die geöffnete Reise; „Reise wechseln“
öffnet die Auswahl ohne Statusänderung. Ohne geöffnete Reise erscheinen keine reisebezogenen Formulare,
Karten, GPX- oder PDF-Aktionen. Die Diagnostics Card bleibt unabhängig. Die
bisherigen Summary-, Manager- und Map-Karten bleiben als kompatible
Bestandsvariante unterstützt.

Füge die Karten über den visuellen Lovelace-Editor oder YAML hinzu:

```yaml
type: custom:camper-travel-journal-summary-card
vehicle_id: <config-entry-id>
```

```yaml
type: custom:camper-travel-journal-manager-card
vehicle_id: <config-entry-id>
```

Die zentrale Journal Card ist der einzige neue Kartentyp im Lovelace-Katalog.
Die bisherige Summary-, Manager-, Map- und Diagnostics Card bleibt per YAML
und in bestehenden Dashboards funktionsfähig. Die Map Card zeigt
gespeicherte GPS-Linien und Fahrtsegmente, berechnet keine Straßenroute und
verwendet keine Geocoding- oder Routing-Dienste:

```yaml
type: custom:camper-travel-journal-map-card
vehicle_id: <config-entry-id>
```

Der Kartenanbieter wird unter **Einstellungen → Geräte & Dienste → Camper
Travel Journal → Konfigurieren** ausgewählt. CARTO Basemaps verwendet die
offizielle Voyager-Raster-URL und die Attribution `© OpenStreetMap contributors,
© CARTO`. Der API-Schlüssel wird als Passwortfeld gespeichert, beim Bearbeiten
nicht vorbefüllt und für Browser-Tile-Anfragen an den Browser übergeben; er ist
daher in den Browser-Netzwerktools sichtbar. Ein Schlüssel kann geändert oder
entfernt werden. Ohne Anbieter wird keine externe Hintergrundkarte geladen;
die GPS-Route bleibt sichtbar. Fehlende oder gesperrte Kacheln werden als
verständlicher Hinweis angezeigt. Manuelle `tile_url`/`tile_attribution`-Werte
bleiben für fortgeschrittene Kartenkonfigurationen kompatibel.
Historische Punkte ohne eindeutige Fahrtmitgliedschaft werden nicht als exakt
zugeordnet ausgegeben.

Die Summary Card bevorzugt aktive Reisen. Bei mehreren aktiven Reisen wird
deterministisch nach dem neuesten `started_at` und bei Gleichstand nach der ID
entschieden. Ohne aktive Reise gilt dieselbe Regel für alle Reisen. Die Auswahl
bleibt bei Aktualisierungen erhalten und zeigt Titel, Zeitraum, Status,
Kennzahlen und Aktionen immer aus derselben Reise.

## Screenshots

Die folgenden anonymisierten, synthetischen Aufnahmen zeigen den geöffneten
Reisekontext auf Desktop und Mobil sowie die Reisekarte:

| Ansicht | Vorschau |
| --- | --- |
| Journal Card, Desktop | ![Geöffnete Journal Card auf Desktop](docs/screenshots/dashboard-desktop.png) |
| Journal Card, Mobil | ![Geöffnete Journal Card auf Mobil](docs/screenshots/journal-mobile.png) |
| Reisekarte | ![Reisekarte mit GPS-Strecke](docs/screenshots/map.png) |

Für Tankbuch, Verbrauch und Kosten liegen in diesem Repository derzeit keine
separaten veröffentlichten Screenshots vor. Es werden keine privaten GPS-
Positionen oder erfundenen Ansichten als Produktnachweis veröffentlicht.

## GPS-Aufzeichnung und GPX-Import

Live-GPS-Fahrten werden bei identischem Fahrzeug und identischen GPS-Punkten
idempotent gespeichert. Bei leicht abweichenden Abschlusszeiten werden nur
Intervalle mit mindestens zwei gemeinsamen Punkten und mindestens 80 %
gemeinsamer Punktfolge zusammengeführt; echte Folgefahrten mit nur einem
gemeinsamen Grenzpunkt bleiben getrennt. Ein Stillstands-Timeout bestätigt das
Fahrtende, speichert aber den letzten belastbaren Bewegungspunkt als tatsächliche
Endzeit. Die optionale Diagnosekarte zeigt
letzten gültigen Trackerzeitpunkt, Detektorzustand, Abschlussursache,
Stillstands-/Gap-Schwellwerte und Verwerfungszähler ohne Koordinaten oder
Routen. Ein Stillstand wird weiterhin erst durch einen nachfolgenden gültigen
Trackerpunkt bestätigt; eine automatische Timer-Beendigung gibt es nicht.

Die Aufzeichnung reagiert auf Tracker-Ereignisse, verwirft ungültige Punkte und
bewahrt sensible Koordinaten ausschließlich lokal auf.

Über **GPX importieren** in der Manager Card kann eine PAJ-GPX-1.1-Datei
analysiert werden. Die Vorschau zeigt GPS-Punkte, Fahrtabschnitte, Zeit,
Entfernung, Lücken und Duplikatkonflikte. Fahrzeug und Zielreise werden vor der
Bestätigung angezeigt; die Zielreise kann ausgewählt oder leer gelassen werden,
um freie Fahrten zu speichern. Reisezeitraumabweichungen warnen, blockieren den
Import aber nicht. Erst die ausdrückliche Bestätigung schreibt atomar in die
lokale Datenbank.

## Praxiserprobte Abläufe

Der Stable-Stand wurde mit einer realen PAJ-GPX-Datei praktisch geprüft: 903
GPS-Punkte wurden in drei Fahrtabschnitte mit insgesamt rund 1.118,7 km
aufbereitet. Die Fahrtenzuordnung zu einer Reise, Streckensummen und die
Kostenverwaltung wurden dabei erfolgreich kontrolliert. Diese Ergebnisse
belegen den geprüften Ablauf mit den verwendeten Daten; sie sind keine
allgemeine Kompatibilitätszusage für jede Home-Assistant- oder
Browser-Umgebung.

## Reise- und Kostenverwaltung

Reisen können angelegt, bearbeitet, gestartet, pausiert und abgeschlossen
werden. Erkannte Fahrten können einer Reise zugeordnet oder wieder gelöst
werden; manuelle Fahrten sind separat möglich. Kosten werden als ganzzahlige
Cent-Beträge pro Reise summiert. Unterschiedliche Währungen werden nicht
stillschweigend addiert.

Seit v0.3.1 stehen im geöffneten Reisekontext statusabhängige Aktionen zum
Fortsetzen, Abschließen, Bearbeiten, Löschen und Wechseln der Reise bereit.
v0.3.5 ordnet sie in einem einheitlichen responsiven Aktionsraster mit zwei
Spalten und Einspalten-Fallback unter 420 px an. Der rote Löschbutton und der
bestehende Bestätigungsdialog bleiben separat erhalten.

## Orte, Zuhause und Reverse Geocoding

Fahrtendpunkte können mit manuellen Ortsnamen, der Home-Assistant-Zone
`zone.home`, eindeutig zugeordneten Aufenthalten oder einem optionalen
Reverse-Geocoding-Ergebnis beschriftet werden. Manuelle Namen bleiben erhalten;
ohne eindeutige Information werden Koordinaten angezeigt. Die Zuhause-
Erkennung verwendet den konfigurierten Radius und legt keinen Aufenthalt
automatisch an.

Reverse Geocoding ist standardmäßig deaktiviert. Bei ausdrücklicher Aktivierung
werden nur relevante Fahrtendpunkte an Nominatim übertragen. Timeout, Cache und
der Offline-Koordinatenfallback bleiben aktiv. Details stehen in der
[Lovelace- und Datenschutzdokumentation](docs/lovelace.md).

Die separate Option „Stoppdetails automatisch suchen“ ist zunächst aus.
Bei Aktivierung sendet die Integration die auf vier Nachkommastellen gerundeten
Stoppkoordinaten außerhalb des Heimradius an Nominatim. Je nach Datenlage
liefert OpenStreetMap Adresse, Name, Betreiber, Öffnungszeiten und Website.
Der nächstgelegene Karteneintrag kann abweichen. Ein Treffer kann automatisch
erfasste Stopps als Tankstelle, Übernachtung oder Reiseziel einordnen.
Manuelle Adressen werden beibehalten. Ohne Netz bleibt der Stopp gespeichert.
Kartendaten © [OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright).

## PDF-Reisebericht

Der authentifizierte Export erzeugt eine deutsche oder englische PDF-Datei im
Speicher. Sie enthält Übersicht, Fahrten, Aufenthalte, Orte, Bewertungen,
Ausgaben und eine geografisch korrekte Offline-Reisekarte auf neutralem
Hintergrund. Start, Ziel und bestätigte Übernachtungsplätze werden markiert;
identische Ortsbeschriftungen werden gruppiert. Lange Tabellen umbrechen mit
wiederholten Tabellenköpfen; HTTPS-Webseiten werden als klickbare Links
ausgegeben.

## Datenschutz und lokale Datenspeicherung

Die Integration speichert ihre Daten in `camper_travel_journal.db` im
Home-Assistant-Konfigurationsverzeichnis. Sie verwendet weder Recorder noch
MariaDB und sendet keine GPS-Daten an einen externen Dienst. Nimm die
zusätzliche SQLite-Datei in deine Backups auf. Teile in Issues und Tests keine
privaten Koordinaten, Tokens oder unredigierten Logs.

## Bekannte Einschränkungen

- Der Funktionsumfang ist auf Reisetagebuch, Fahrten, Aufenthalte, Kosten,
  Tankbuch, Verbrauchsberechnung und GPX-Import konzentriert.
- Historische Beta-Änderungen bleiben im Changelog dokumentiert.
- Die Retention-Funktion berechnet Kandidaten, löscht in dieser Version aber
  nicht automatisch.
- Mobile Safari/WebKit und produktive Installationen benötigen weiterhin
  Praxisvalidierung.
- Es gibt keine automatische Tankstellenerkennung und keine direkte Integration
  in die eigenständigen Projekte **Mobile Fuel Stations** oder **Camper Route
  Planner**. Solche Verknüpfungen sind nicht Bestandteil von v0.4.1.
- GPS-basierter Verbrauch ist eine Schätzung; ohne ausreichende Abdeckung wird
  kein exakter Verbrauchswert ausgegeben.

Technische Hinweise zur versionierten Frontend-Auslieferung stehen in der
[Frontend-Cache-Dokumentation](docs/frontend-cache.md); die aktuelle
Projektversion steht oben bei den Release-Badges.

## Roadmap

Die statusgetrennte Roadmap steht in [docs/ROADMAP.md](docs/ROADMAP.md).
Weiter geplant sind unter anderem erweiterte Statistiken, Exporte und
vollständige Lovelace-Verwaltung von Zwischenstopps. Die Kartenansicht, die
zentrale Journal Card und der authentifizierte PDF-Reisebericht sind Bestandteil
von v0.3.0.

### v0.4.1 – kompakte Journal-Auswahl

Die zentrale Journal Card zeigt ohne geöffnete Reise nur noch Überschrift,
Reiseauswahl sowie die Aktionen **Reise öffnen** und **Neue Reise**. Die
Begrüßungsfläche und eine Auf-/Zuklappfunktion entfallen; geöffnete Reisen,
Module und bestehende YAML-Konfigurationen bleiben unverändert.

## Support und Mitwirkung

- [Fehler melden](https://github.com/balronu/ha-camper-travel-journal/issues/new?template=bug_report.yml)
- [Feature vorschlagen](https://github.com/balronu/ha-camper-travel-journal/issues/new?template=feature_request.yml)
- [Issues und Pull Requests](https://github.com/balronu/ha-camper-travel-journal/issues)
- [Releases](https://github.com/balronu/ha-camper-travel-journal/releases)
- [Feature-Matrix](docs/v0.3.0-feature-matrix.md) · [Lovelace-Karten](docs/lovelace.md)
- [Upgrade](docs/upgrade-v0.3.0.md) · [Architektur](docs/architecture.md) · [Testplan](docs/test-plan.md)

Beiträge mit synthetischen Testdaten, klarer Fehlerbeschreibung und passenden
Regressionstests sind besonders willkommen. Änderungen an GPS-, Reise- oder
Kostenlogik sollten bestehende Daten und atomare Backend-Validierungen
bewahren.

## Lizenz

Camper Travel Journal steht unter der [MIT-Lizenz](LICENSE).
