# Handoff — Die Ads-Seiten, ein stiller Totalausfall und ein Prüfstand, der ihn jetzt sieht

**Stand:** 5. September 2026 · gemessen, repariert, belegt

---

## 1. Boot-Manifest — Lesereihenfolge für den nächsten Chat

1. **Dieses Dokument**, Abschnitt 2 — der Defekt und warum kein Prüfer ihn sah
2. **`research/healthcheck/data/pflichtfeld-beweis.json`** — die drei Sendungen, die alles entschieden haben
3. **`docs/HUBSPOT_CONFIG.md`**, Abschnitt „Was die Formulare wirklich kennen"
4. **`docs/FUNNEL-LANDKARTE.html`** öffnen (nicht lesen)
5. **`docs/OFFEN.md`**, Abschnitt 2 — was nur im HubSpot-Portal zu beheben ist

**Ein Befehl deckt alles ab:** `npm run vorflug` — sieben Prüfer, druckt eine Tabelle.

---

## 2. Der Defekt: eine Landingpage nahm keine Bewerbung mehr an

`/recruiting/rettungssanitaeter` sendete `berufsgruppe: ""`. `BERUF_SLUG_ZU_BERUFSGRUPPE`
kannte zwei der drei Recruiting-Slugs; für den dritten fiel der Wert auf den Leerstring.

**In Form C ist `berufsgruppe` ein Pflichtfeld** (`required: true`, Typ `radio`) — aus der
HubSpot-API ausgelesen, nicht angenommen. Und seit dem letzten Fluss prüft der Code den
Antwortstatus. Aus dem leeren Pflichtfeld wurde damit ein Totalausfall: Fehlerbanner statt
Danke-Seite, keine Bewerbung, keine Conversion.

Drei echte Sendungen haben es entschieden (`scripts/beweis-pflichtfeld.mjs`):

| gesendet | HubSpot |
|---|---|
| `berufsgruppe: ""` — der Stand von heute früh | **400 · `REQUIRED_FIELD`** |
| `berufsgruppe: "rettungssanitaeter"` — der Stand davor | 200 |
| `berufsgruppe: "Pflegehilfskraft mit Basiskurs"` — die Reparatur | 200 |

Die mittlere Zeile ist die unangenehme: **die Seite hat vorher funktioniert.** Der roher Slug
war ein ungültiger Auswahlwert, HubSpot verwarf ihn still — die Bewerbung kam aber an, und
die Berufsbezeichnung stand im Klartext im Nachrichtenfeld. Es war eine Regression.

**Reparatur:** `"rettungssanitaeter": "Pflegehilfskraft mit Basiskurs"` in
`src/lib/berufsgruppen.ts` — dieselbe Zuordnung, die `SLUG_ZU_BERUFSGRUPPE` für den
Rettungssanitäter-Job seit jeher verwendet. Zwei Wahrheiten für denselben Beruf in derselben
Datei waren der eigentliche Fehler; der Kommentar begründete ausdrücklich das Gegenteil und
ist mit korrigiert.

### Warum kein Prüfer das sah — drei Gründe, alle behoben

| Warum es durchging | Was jetzt greift |
|---|---|
| Ein Leerstring ist typkorrekt | `gate-hubspot-felder.mjs` liest `required` aus der API und wird rot, wenn ein Pflichtfeld leer rausgeht |
| Der Feldname war zulässig — geprüft wurden nur **Namen** | dazu jetzt die **Werte** gegen die Optionslisten, über alle Formulare |
| Der Browser-Prüfstand **erfindet** die HubSpot-Antwort und landet deshalb auch mit leerem Pflichtfeld auf der Danke-Seite | der Echt-Lauf (`--echt`) fragt die Gegenseite wirklich |

Dazu der vierte, unauffälligste: **`/recruiting/rettungssanitaeter` stand in keinem Prüfweg.**
Von drei Recruiting-Seiten wurde eine befahren.

---

## 3. Die Ads-Seiten — die eigentliche Frage

**Am Sendeweg hat der letzte Fluss nichts gebrochen.** `src/lib/conversion.ts`,
`useTrackingParams`, `/bewerbung_gesendet`, `vercel.json` (CSP), `astro.config.mjs` und die
Layout-Kette sind unangetastet; die Feldnamen der beiden Ads-Formulare ebenfalls. Geändert
haben sich vier Dropdown-Texte (jetzt zeichengenau deckungsgleich mit HubSpot) und die
Weiterleitung, die nur noch bei HTTP 2xx erfolgt. Beides ist eine Verbesserung — Letzteres
senkt allerdings die gemeldete Conversionzahl, ohne dass etwas schlechter geworden wäre.

**Nicht in Ordnung war zweierlei:**

- **Vier von fünf Landingpages betrat kein laufender Prüfer.** Nur `/pflege-jobs-berlin` wurde
  durchgeklickt. Die einzige Liste aller fünf lag in `verify-ads-funnel.mjs` — einem Skript,
  das weder `package.json`, noch `vorflug.mjs`, noch der Wächter je aufrief, und das den
  macOS-Pfad zu Chrome fest verdrahtet hatte. Jetzt sind alle fünf eigene Sende-Wege im
  Prüfstand, und der Ads-Prüfer läuft wieder (`npm run verify:ads`, eigener Wächter-Job).
- **Der Intro-Loader deckte den Einstieg 1,5 s ab** — weißer Vollbild-Overlay über Hero, CTA
  **und** Cookie-Banner, `pointer-events:none` erst im End-Keyframe, beim ersten Aufruf pro
  Session. Also bei genau dem Aufruf, den ein Anzeigenklick auslöst. Auf den fünf LPs
  abgeschaltet, auf der übrigen Website bleibt er.

**Belegt statt behauptet:** `npm run sicht:ads` misst 250 ms nach dem Laden, ob an der Stelle
des Haupt-CTA der CTA liegt — aus Sicht des Klicks, per `elementFromPoint`. Alle fünf: Loader
weg, CTA klickbar. Screenshots in `docs/screenshots/ads-lp-*-erster-aufruf.png`.

Der Prüfer trägt seinen eigenen Selbsttest: Er misst zusätzlich `/pflegekraefte`, wo der
Loader bewusst stehen bleibt, und **muss ihn dort finden**. Findet er ihn nicht, misst er die
falsche Größe und sein Grün auf den Ads-Seiten ist wertlos.

---

## 4. Was jetzt geprüft wird — und was das kostet

`npm run vorflug` fährt sieben Prüfer und druckt eine Tabelle:

| Prüfer | fängt |
|---|---|
| `gate-typen.mjs` | einen Namen, den es nicht gibt · einen Wert, den die Auswahlliste nicht kennt |
| Build | — |
| `scan-formulare.mjs` | ein Formular, das auf keiner Seite eingebunden ist |
| `verify-quiz-flows.mjs` | jeden Sende-Weg einzeln im Browser — **41 Wege** |
| `gate-hubspot-felder.mjs` | Feldnamen · **Pflichtfelder je Weg** · **Werte gegen die Optionslisten** |
| `gate-deckung.mjs` | eine Sende-Stelle, die **kein Weg befährt** — jetzt nach **Komponente**, nicht nach Anzahl |
| `sicht-ads-lp.mjs` | etwas, das auf einer bezahlten Landingpage über Hero und CTA liegt |

**Zahlen des letzten Laufs:** 27 Quiz-Pfade · 14 Formularwege · 41 Wege gegen ihre
Pflichtfelder geprüft · 9 von 9 Sende-Stellen namentlich gedeckt · 0 gefallen.

**Der Ende-zu-Ende-Beweis:** `node scripts/verify-quiz-flows.mjs --echt` hat **42 vollständig
ausgefüllte Bewerbungen** über jeden Weg der Website wirklich an HubSpot geschickt.
**42 × HTTP 200.** Protokoll: `research/healthcheck/data/echt-lauf.json`. Das ist der Modus,
der den 400er direkt gesehen hätte — er war gebaut und wurde nie aufgerufen.

### Gegenproben, die gefahren wurden

Ein Prüfer, der nur zeigt, dass er grün wird, beweist nichts.

- **Pflichtfeld-Gate:** rot (Exit 2) auf dem unreparierten Stand, mit Namensnennung des Wegs —
  grün nach der Reparatur.
- **Deckungs-Gate:** künstlich gebrochen (alle `QuickApplyModal`-Wege entfernt → Exit 2;
  Tippfehler in einer Deckungsangabe → Exit 2), Messdatei entfernt → Exit 1, wiederhergestellt
  → Exit 0. **Drei Zustände belegt.**
- **Sicht-Prüfer:** findet den Loader auf `/pflegekraefte`, wo es ihn noch gibt.

---

## 5. Blocker / offene Owner-Entscheidungen

| Was | Warum nur der Owner |
|---|---|
| **`hs_google_click_id` in allen vier Formularen ergänzen** | Der Code sendet es korrekt, kein Formular kennt es, HubSpot verwirft es still und antwortet 200. Solange das so ist, **ist die Ads-Zuordnung tot.** Marketing → Formulare → bearbeiten → Feld hinzufügen → als **verstecktes Feld** |
| **Testkontakte löschen** | Filter: Vorname `ZZTEST`. Neu dazu: **42 aus dem Echt-Lauf**, **3 aus dem Pflichtfeld-Beweis**. Dazu die älteren und vier mit `PROBE` |
| **Einen dieser Kontakte ansehen** | Dass HubSpot annimmt, ist jetzt echt belegt. Was im Kontakt **steht** — Berufsgruppe als sauberer Auswahlwert, Quiz-Antworten im Nachrichtenfeld — sieht man nur im Portal |
| **PSI neu messen** | „Performance 99" stammt aus der Zeit **vor** dem Intro-Loader. Für den heutigen Stand ist die Zahl unbelegt |
| **Firmenadresse für GitHub-Alarme** | Wächter-Mails gehen an `athleticbmx-bot`; sonst sieht niemand Rot |
| **Google-Contacts-Integration** | archiviert — wer, warum, wie viele Kontakte. Nur im Portal sichtbar |
| **Feld „Qualifikation"** | von keinem Formular befüllt, Zweck ungeklärt |
| **`quiz_erfahrung` bei Form B** | Kein Zielfeld vorhanden. Die Angabe entfällt, bis das Feld existiert — `quiz_schicht` wird bewusst **nicht** dafür missbraucht |

---

## 6. Anti-Carryover — was der nächste Chat NICHT tun darf

- **Nicht vermuten, was HubSpot tut — nachsehen.** `npm run gate:hubspot` fragt die Gegenseite.
  Zwei Sätze in der Doku waren einmal falsch und haben einen Tag gekostet.
- **Keine Feldnamen erfinden und keinen Wert raten.** Ein Feld, das das Formular nicht kennt,
  wird still verworfen; ein leeres Pflichtfeld wird mit 400 abgewiesen. Beides sieht man der
  Antwort nicht an.
- **Die Felddefinitions-Tabelle nicht von Hand pflegen**, und die Berufsgruppen-Werte nicht ein
  zweites Mal in der Doku führen. Genau das war schon einmal falsch. Quelle ist
  `src/lib/berufsgruppen.ts`, geprüft wird gegen das Portal.
- **`deckt` an jedem neuen Prüfweg setzen.** Ohne die Angabe deckt der Weg nichts ab — das
  Deckungs-Gate sagt es, aber nur, wenn jemand hinsieht.
- **Das Typen-Gate nicht auf einen Voll-Typecheck erweitern.** Über hundert Befunde aus
  `framer-motion`. `TS2304`/`TS2820` stehen auf null — dabei bleibt es.
- **Kein Backend, kein Admin-Panel.** Geprüft und verworfen.
- **`docs/persos.code-workspace`** ist eine vorbestehende Fremddatei. Nicht einchecken.

---

## 7. Env-Stand

- **`.env`** mit `HUBSPOT_TOKEN` liegt lokal, gitignored. Ohne Token endet
  `gate-hubspot-felder.mjs` mit **Exit 1** („konnte nicht laufen"), nie mit 0
- **GitHub-Secrets:** `HUBSPOT_TOKEN`, `SERPAPI_KEY`, `PERSOS_DATA_ID`
- **Wächter** (`.github/workflows/waechter.yml`): bei jedem Push und täglich 05:17 UTC.
  Vier Jobs — `quelltext`, `formulare`, `live`, **neu `ads`** (nur Zeitplan/manuell)
- **Prüfstand:** headless Chrome über CDP. Ports: 9461/4499 (Formular-Wege),
  9472/4501 (Sicht-Prüfer), 9451 (Ads-Funnel). Chrome-Pfad überall per `--chrome`
  überschreibbar; in der Cloud zusätzlich `--disable-dev-shm-usage`
- **Deploy:** Push auf `main` → Vercel baut Produktion

---

## 8. Prozess-Learnings

- **Ein grüner Prüflauf kann eine kaputte Seite bescheinigen.** Der Vorflug meldete „Alles
  gemessen und sauber. Deployen." — während eine Landingpage jede Bewerbung mit 400 abwies.
  Der Prüfstand fälschte die Antwort der Gegenseite und betrat die Seite gar nicht.
- **Eine Reparatur kann eine Seite kaputtmachen, die vorher lief.** Ein ungültiger Wert wurde
  still verworfen, die Bewerbung kam trotzdem an. Der Leerstring, der „ehrlicher" wirkte, war
  in einem Pflichtfeld ein Totalausfall. **„Lieber leer als falsch" gilt nur für optionale
  Felder** — welche das sind, weiß nur die Gegenseite.
- **Zwei Wahrheiten für dieselbe Sache in derselben Datei** sind der eigentliche Fehler.
  `SLUG_ZU_BERUFSGRUPPE` und `BERUF_SLUG_ZU_BERUFSGRUPPE` widersprachen sich beim selben Beruf.
- **Ein Kommentar, der einen Defekt begründet, macht ihn unsichtbar.** Die leere Zuordnung sah
  wie eine bewusste Entscheidung aus — sie war ausführlich begründet. Der Kommentar war die
  Tarnung, nicht der Code.
- **Ein rot gewordener Prüfer ist zuerst ein Verdacht gegen den Prüfer.** Der Sicht-Prüfer
  meldete auf allen fünf LPs „CTA nicht im Bild". Der Screenshot zeigte den CTA groß und
  sichtbar — gegriffen wurde ein unsichtbarer Eintrag im zugeklappten Mobilmenü.
  **Angesehen schlägt gemessen, wenn die Messung dem Bild widerspricht.**
- **Ein Gate, das nur einen Weg je Formular vergleicht, prüft fünf Sechstel nicht.**
  `gate-hubspot-felder.mjs` nahm den ersten Weg je GUID; Form C hat sechs. Jetzt 41.
