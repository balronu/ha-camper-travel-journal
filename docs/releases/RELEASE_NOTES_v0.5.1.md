# Camper Travel Journal v0.5.1

## Deutsch

- Die Journal Card zeigt direkt im Tankformular, welche Eingabe fehlt oder ungültig ist, ob der Speichervorgang läuft und ob er erfolgreich war. Bei einem Fehler bleiben die Eingaben erhalten.
- Liter, Literpreis und Gesamtbetrag akzeptieren Dezimalkomma und Dezimalpunkt. Bei einem abweichenden Belegbetrag zeigt das Formular den berechneten und den eingegebenen Betrag. Der tatsächlich bezahlte Betrag kann ausdrücklich übernommen werden.
- Voll- und Teilbetankungen lassen sich ohne Kilometerstand, Tankstelle, Bemerkung oder Kostenverknüpfung speichern. Bei geeigneten GPS-Daten kann der Verbrauch weiterhin ohne Kilometerstand geschätzt werden.
- Tankbuch und Verbrauch werden nach dem Speichern neu geladen. Scheitert der Abruf, lässt er sich separat wiederholen. Während des Speicherns verhindert die Karte Mehrfachübermittlungen.

Das Update verwendet weiterhin SQLite-Schema 16. Die Journal Card wird über die Bundle-URL mit `?v=0.5.1` geladen.

### Produktive Abnahme nach separater Freigabe

1. Vor dem Update ein Backup erstellen. Nach dem Update und dem freigegebenen Neustart das Dashboard neu laden und in den Browser-Netzwerkdetails die Bundle-URL mit `?v=0.5.1` prüfen.
2. Im Tankbuch des richtigen Fahrzeugs Datum und Uhrzeit prüfen. Diesel, Volltankung, `79,14` Liter, `1,979` €/l und `156,52` € eingeben. Kilometerstand, Tankstelle, Bemerkung und Kostenverknüpfung leer lassen.
3. Der erste Klick zeigt `156,62 €` als berechneten und `156,52 €` als eingegebenen Betrag. Bestätige den bezahlten Betrag einmal und prüfe die Erfolgsmeldung sowie genau einen Eintrag über `156,52 €`.
4. Prüfe, dass die Verbrauchsanzeige aktualisiert ist. Eine Verbrauchsschätzung setzt zwei Volltankungen und geeignete GPS-Daten oder Kilometerstände voraus.

## English

- The Journal Card shows field validation, saving status, and success directly in the fill-up form. Failed saves preserve the entered values.
- Liters, price per liter, and the total accept both decimal commas and decimal points. If the receipt total differs, the form shows both amounts and asks you to confirm the amount actually paid.
- Full and partial refills can be saved without an odometer reading, station, note, or linked expense. With sufficient GPS data, consumption can still be estimated without an odometer reading.
- The fuel log and consumption refresh after a save. If the refresh fails, it can be retried on its own. The form prevents repeat submissions while saving.

The update continues to use SQLite schema 16. The Journal Card is loaded from the bundle URL with `?v=0.5.1`.

### Production acceptance after separate approval

1. Back up the journal before updating. After the update and the approved restart, reload the dashboard and check for the bundle URL with `?v=0.5.1` in the browser network panel.
2. In the correct vehicle’s fuel log, check the date and time. Select diesel and full refill, then enter `79.14` liters, `1.979` €/l, and `156.52` €. Leave the odometer, station, note, and linked expense blank.
3. The first click shows the calculated `€156.62` and the entered `€156.52`. Confirm the paid amount once and check for a success message and a single entry for `€156.52`.
4. Check that the consumption display refreshes. An estimate requires two full refills and suitable GPS data or odometer readings.
