## Spontan reisen mit Camper Travel Journal 0.6.0

- Mit GPS-Aufzeichnung startet beim Verlassen des Heimradius automatisch eine Reise mit Datum als Titel. Ein eindeutiger Plan für diesen Tag wird übernommen. Der erste gültige GPS-Punkt zurück im Radius beendet die Reise, auch bei einer Durchfahrt.
- Start und Ende sind pro Reise änderbar. Abweichende Grenzen werden manuell bedient.
- Erkannte Reisestopps werden nach der eingestellten Standzeit automatisch gespeichert. Tanken, Übernachten, mehrere Reiseziele und Pausen lassen sich direkt auswählen.
- „+ Kosten“ am Stopp übernimmt Ort, Datum und Kategorie. Auch gleichnamige Orte sind über Zeitpunkt und Adresse unterscheidbar.
- Bewertungen sind eingeklappt. Halbe Sterne und Kommentare sind unabhängig voneinander möglich.

### Vor dem Update

Home-Assistant-Sicherung einschließlich der Datenbank /config/camper_travel_journal.db erstellen. Schema 17 übernimmt vorhandene Bewertungen. Für eine Rückkehr zu v0.5.1 wird die vorherige Datenbank benötigt.

### Nach dem Update

Home Assistant neu starten und das Dashboard neu laden. Reiseautomatik und automatische Stopps sind getrennt abschaltbar. Die GPS-Aufzeichnung behält ihre bisherige Einstellung. Frühere Reisen werden nicht nachträglich aufgeteilt.

„Stoppdetails automatisch suchen“ ist zunächst aus. Bei Aktivierung werden gerundete Stoppkoordinaten außerhalb des Heimradius an Nominatim übertragen. Treffer aus OpenStreetMap können ungenau sein und lassen sich korrigieren.
