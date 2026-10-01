# Beweis „für Besucher ändert sich nichts"

Zwei Builds (`dist/`) vergleichen: Was ein Besucher sieht, muss gleich bleiben, auch wenn sich das HTML ändert
(z. B. ein Menü, das jetzt immer im HTML steht, aber zugeklappt bleibt). Gebaut am 01.10.2026 für Welle 1
(`docs/KONZEPT-2026-10-01-sichtbarkeit.md`, Teil 0.3).

## Warum kein Pixelvergleich ganzer Seiten
Ganze Seiten sind auf dieser Website **nicht reproduzierbar fotografierbar**. Gemessen am 01.10.: Zwei Durchgänge auf
**demselben** Build wichen in 17 von 29 Bildern ab. Auch mit eingefrorener Uhr blieben es 11. Die Ursachen sind
Einblend-Abschnitte, die je nach Zeitpunkt sichtbar sind oder nicht, und der Hero mit Bildwechsel. Ein Pixelvergleich
ganzer Seiten meldet deshalb Rauschen und keine Änderung.

## Die zwei Verfahren (verschiedene Mechanismen)
1. **Layout-Fingerabdruck** (`.txt`): Für jedes sichtbare Element werden Lage, Größe, Link und eigener Text erfasst.
   Sichtbar heißt hier `display`/`visibility`, nicht Deckkraft. Transformationen und Animationen sind abgeschaltet.
   Erfasst werden 11 Seiten × 1440/390, das Menü zu, alle 4 Gruppen offen, wieder zu, und jeder Reiter auf `/pflegekraefte`.
2. **Pixelvergleich nur der Bauteile** (`.png`): das geöffnete Menü-Panel und die Reiterliste. Ohne Hero dahinter.

## Ablauf (Pflicht: zuerst der Rauschtest)
```bash
S=<scratchpad>; mkdir -p $S/pw && cd $S/pw && npm init -y >/dev/null && npm i playwright-core@1.61.1   # nicht ins Repo
cp <repo>/docs/werkzeuge/unsichtbar-beweis/* .
node fingerabdruck.mjs <dist-vorher> $S/fa-vorher-1     # zweimal auf DEMSELBEN Build …
node fingerabdruck.mjs <dist-vorher> $S/fa-vorher-2
python3 vergleich.py $S/fa-vorher-1 $S/fa-vorher-2       # … = was hier abweicht, ist Rauschen
node fingerabdruck.mjs <dist-nachher> $S/fa-nachher
python3 vergleich.py $S/fa-vorher-1 $S/fa-nachher        # nur Abweichungen zählen, die NICHT im Rauschtest stehen
```
- playwright-core **1.61.1** pinnen (neuere hängen auf macOS 14), Chrome des Systems.
- Bekanntes Rauschen am 01.10.: Ein 3 px breiter Fortschrittsbalken (`DIV 387,3664 3x…`) hängt von der Scrollposition ab.
  Dazu kommen Kantenglättungs-Pixel in verkleinerten Vorschaubildern.

## Ergebnis Welle 1 (01.10.2026)
Alle Seiten- und Menü-Fingerabdrücke sind vorher/nachher identisch. Die Abweichungen bei den Reitern stehen genauso
im Rauschtest bzw. sind Kantenglättung (geprüft per Nebeneinander-Bild). Belege: `docs/screenshots/sichtbarkeit-welle-1/`.
