---
name: persos-oberflaeche
description: Gestaltung und Bewegung der Website PERSOS Personal (persos-personal.de) — Material der Seite (Karte mit blau-orangem Haarrand, Chips, Schalter, Blau-Orange-Balken), warme Flächen statt dunkler Bänder, Bewegungsregeln (Expo-out, kein Federn, Masken, Signatur-Objekt), Scroll-Bühnen im Motion-Graphics-Stil und die belegten Gestaltungsfallen aus den Kritiker-Runden. Aktivieren VOR jeder sichtbaren Änderung an PERSOS (neue Sektion, Bühne, Animation, Farbe, Karte, Finale), zusammen mit persos-bauen.
---

# PERSOS — Oberfläche

Seit 09.10.2026 im Repo (`.claude/skills/persos-oberflaeche/`). Bauweise, Prüfstand und technische Fallen stehen in `persos-bauen`.
Jede sichtbare Änderung braucht vor dem Livegang Bens Vorher/Nachher (persos-bauen § 2).

## 1. Material der Seite (wiederverwenden, nichts daneben erfinden)
| Baustein | Woher | Wie |
|---|---|---|
| Karte mit Haarrand blau → orange | Bento-Kacheln (`persos-gradient-border`, `--gradient-brand`) | auf einem Element: `border: 2px solid transparent; background: linear-gradient(#fff,#fff) padding-box, var(--gradient-brand) border-box` |
| Chips | Einsatzbereich-Chips im Bento | Pille, 12–14 px, 700 |
| Balken blau → orange | `.pfk-prozess__fuellung` | `linear-gradient(90deg, sky-400, hsl(213 72% 50%) 60%, orange-400)` |
| Knöpfe | Owner 09.10.: alle Knöpfe blau | `pfk-btn--blau` auf hell, `pfk-btn--leucht` auf dunkel |
| Schrift | Plus Jakarta Sans (Titel), DM Sans (Text) | keine neue Schrift ohne Owner-Wort |

## 2. Warm und Teil der Seite (Owner 09.10.2026)
- Owner: „Muss einfach wärmer sein … wirkt einfach so, als wenn das kein Teil der Seite ist.“ → **Kein Kasten im Kasten, kein dunkles Band zwischen weißen Sektionen.**
- Eine Bühne liegt auf einer leicht getönten Fläche (`--grund`, Creme `#FFF2E3`–`#FFE8D2`), die oben aus dem Weiß der Seite kommt und unten wieder hineingeht. Prüfer misst die Naht (P1) und den Kasten (P2).
- Wärme kommt aus **Licht** (weicher Lichthof, Lichtdom), nicht aus einer satt gefüllten Fläche: `#FFDDBC` von Rand zu Rand las sich als „Apricot-Band“.
- Schrift auf Creme: Titel slate-900, Text `#475569`, Kicker `#9A3412` (orange-800); orange-700 fällt auf warmem Grund unter 4,5.
- Schrift auf Orange-Verlauf: `#5C1F0C` (4,8:1), nicht `#7C2D12` (4,2).

## 3. Bewegung (Motion Engine, belegt)
- Kurven: landen `var(--ease-out-expo)`, wandeln `cubic-bezier(.65,0,.35,1)`, gehen `cubic-bezier(.7,0,.84,0)`; Überschwingen ≤ 1,3 nur für Haken/Schalter. **Kein Federn, kein Stauchen** (Engine-Lexikon: „verspielt, kindlich“).
- Langsam landen (≥ 560 ms), schnell gehen (≤ 320 ms). Nichts erscheint aus dem Nichts: Masken, Signatur-Objekt, aus dem vorigen Element.
- Text aus Masken (Wort für Wort); ein gehender Titel mit `blur` blutet über die Maske → zusätzlich `opacity: 0` nach dem Abgang.
- Reichweite: IntersectionObserver + rAF, mitlaufende Werte über `--t` (leselinie `fluss`); keine CSS-Scroll-Zeitachse. Container-Einheiten (cqw/cqh) und `@property` sind erlaubt (Safari 16+/Firefox 110+ bzw. harter Wechsel als Rückfall).
- Reduzierte Bewegung: gleiche Zustände ohne Übergang.

## 4. Gestaltungsfallen (aus drei Kritiker-Runden, 09.10.2026)
| Falle | Erkennen | Abhilfe |
|---|---|---|
| Lohnzahl in orangem Kreis oder Badge | „bis zu 60 %“ im Kreis liest sich als **Rabatt-Aufkleber** (auch mit Ring) | große Zahl in Rost-Typografie auf weichem Licht ohne Kante |
| Schalter als reine Anzeige | wirkt wie Einstellungsdialog, verspricht Bedienung | Haken „im Paket“ (orange), danach grün „erledigt“ |
| Kartenstapel mit Text in den hinteren Karten | am Handy „Textsalat“ | hintere Karten nur als Kante (`> * { opacity: 0 }`) |
| Wandernde Sonnenscheibe, Mond, Sterne | „Ball, Fleck, Clipart“ | Lichtdom auf dem Horizont, der mitwächst; keine Symbol-Deko |
| Startkarte, die sich in die Seite auflöst | im Standbild „Kasten“ bzw. „Ladegerüst“ | Bühne von Anfang an Fläche |
| Großer `box-shadow` als Leuchten | rechteckige Kante | runder Lichthof als `::before` mit `radial-gradient` |
| Satz auf der Bühne UND im Absatz | „derselbe Satz zweimal im Bild“ | Bühne zeigt nur Zahl und Pflichtteil, der Satz steht im Text |
| Dünne Leiste mit hellem Sand | Füllung verschwindet auf Creme | Sand `#EAD6BA → #DCC19C`, Kante `#C9A97F`, Volumen (Innenlicht, Schatten) |

## 5. Ablauf bei Bühnen und Animationen
1. Konzept als Art Director (Motion Engine: Stilfamilie, Lexikon-IDs, Regiebuch V2 mit Rolle · Einstellung · Träger · Übergang) und **jeder Zustand ein Bild** mit Wireframe Computer + Handy (Owner 09.10.: „screen for screen … wie ein Art Director“). Vorlage: `docs/KONZEPT-2026-10-09-lohnbuehne-motion.md`.
2. Prüfer zuerst, auf dem alten Stand rot (persos-bauen PRUEFSTAND „Lohn-Bühne“).
3. Bauen, Filmstreifen ansehen, **Kritiker-Runde** (neuer Agent je Runde, nur Bilder + Auftrag), größter Fehler zuerst.
4. Varianten nur auf `/vorschau/…` in eigenem Commit; vor dem Livegang zurücknehmen.
5. Owner wählt in der Bewegung (Standbilder-Kritiker sehen keine Bewegung), dann Ben, dann „hochladen“.
