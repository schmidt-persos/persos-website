# Handoff — Code und HubSpot sprechen dieselbe Sprache

**Stand:** 5. September 2026 · `main` auf `6880df2` · gepusht, deployt, live verifiziert

---

## 1. Boot-Manifest — Lesereihenfolge für den nächsten Chat

1. **Dieses Dokument**, Abschnitt 2 — die eine Tatsache, ohne die man im Kreis läuft
2. **`docs/HUBSPOT_CONFIG.md`**, Abschnitt „Was die Formulare wirklich kennen" — die
   ausgelesene Felddefinition
3. **`docs/FUNNEL-LANDKARTE.html`** öffnen (nicht lesen)
4. **`docs/HANDOFF-2026-09-04-formular-funnel.md`** — der Tag davor: Wächter, Prüfstand
5. **`docs/OFFEN.md`**, Abschnitt 2

**Ein Befehl deckt alles ab:** `npm run vorflug` — sechs Prüfer, druckt eine Tabelle.

---

## 2. Die Tatsache, die alles erklärt

**HubSpot verwirft ein Feld, das im Formular nicht definiert ist, still — und antwortet
trotzdem mit `200`.** Gemessen am 05.09.2026:

```
{"name":"zz_gibt_es_nicht_a7x","value":"x"}   →   200 {"inlineMessage":""}
```

Kein Fehler, kein Log, kein Hinweis. Der Lead kommt an, die Angabe fehlt.

Deshalb reicht es **nicht**, den Absendeweg zu prüfen. Man muss die Gegenseite fragen, was
sie überhaupt annimmt. Genau das tut `npm run gate:hubspot`.

### Was die vier Formulare wirklich kennen

| Formular | Felder |
|---|---|
| **A — Quiz Pflegekraft** | firstname, lastname, email, phone, quiz_schmerz, **quiz_beruf**, quiz_fgkp, quiz_gkkp, quiz_erfahrung, quiz_status |
| **B — Quiz Einrichtung** | firstname, lastname, **name**, **jobtitle**, phone, email, **quiz_einrichtungstyp**, **quiz_bedarf**, quiz_schicht, **quiz_start** |
| **C — Bewerbung** | firstname, lastname, phone, email, **berufsgruppe** (radio, 8 Optionen), message |
| **D — Einrichtung** | firstname, lastname, **name**, **jobtitle**, phone, email, message |

**Merksätze, die Zeit sparen:**
- **`company` gibt es nicht.** Das Feld heißt `name`.
- **Form A kennt kein `message`.** Die Antworten haben dort eigene Felder.
- **`berufsgruppe` gibt es nur in Form C**, als `radio` mit acht festen Optionen.
- Die acht Werte stehen in `src/lib/berufsgruppen.ts` und sind an den Typ `Berufsgruppe`
  gebunden. Vier davon unterschieden sich früher nur in Satzzeichen (`u.a.` gegen `u. a.`) —
  das genügte, damit die Angabe nicht ankam.

**Belegt:** Es ging nie eine ganze Bewerbung verloren. Zwei Testsendungen mit passendem und
mit abweichendem Auswahlwert lieferten beide `200`.

---

## 3. Der Zugang

Private App **„Funnel-Pruefstand"** in HubSpot, Bereich **nur `forms`**.

- Kein Zugriff auf Kontakte, Deals oder sonstige Daten — Gegentest
  `GET /crm/v3/objects/contacts` → **403**, dokumentiert
- Token lokal in **`.env`** (steht in `.gitignore` Zeile 8, nie committet — geprüft mit
  `git log -S`)
- Für den Wächter als Repository-Secret **`HUBSPOT_TOKEN`**
- Ohne Token endet `gate-hubspot-felder.mjs` mit **Exit 1** („konnte nicht laufen"), nie mit 0

---

## 4. Blocker / offene Owner-Entscheidungen

| Was | Warum nur der Owner |
|---|---|
| **`hs_google_click_id` in allen vier Formularen ergänzen** | Fehlt überall. Solange das so ist, erfährt Google Ads nie, welche Anzeige eine Bewerbung gebracht hat. → Marketing → Formulare → bearbeiten → Feld hinzufügen → als **verstecktes Feld** |
| **Testkontakte löschen** | 40× Vorname `ZZTEST`, 4× `PROBE` in allen Feldern |
| **`quiz_erfahrung` bei Form B** | Kein Zielfeld vorhanden. `quiz_schicht` ist frei, aber inhaltlich etwas anderes — wird bewusst **nicht** missbraucht. Die Angabe entfällt, bis das Feld existiert. |
| **Feld „Qualifikation"** | Existiert in der Kontaktansicht, wird von keinem Formular befüllt. Ungeklärt, was hineingehört. |
| **Google-Contacts-Integration** | Ein Kontakt trug die Quelle „Offline-Quellen durch Google Contacts", gestern 10:10 archiviert. Wer, warum, wie viele? Nur im Portal sichtbar: Einstellungen → Integrationen → Verbundene Apps |

---

## 5. Anti-Carryover — was der nächste Chat NICHT tun darf

- **Nicht vermuten, was HubSpot tut — nachsehen.** Zwei Sätze in `HUBSPOT_CONFIG.md` waren
  falsch und haben einen ganzen Tag gekostet. Sie sind korrigiert; der Weg dorthin war
  `npm run gate:hubspot`, nicht Nachdenken.
- **Keine Feldnamen erfinden.** Wer ein Feld ergänzt, das im Formular nicht existiert, baut
  einen stillen Verlust ein. `ERLAUBTE_FELDER` in `verify-quiz-flows.mjs` spiegelt die
  ausgelesene Definition — dort nichts eintragen, ohne es in HubSpot zu prüfen.
- **Die Felddefinitions-Tabelle nicht von Hand pflegen.** Der Prüfer liest sie bei jedem Lauf
  neu.
- **Das Typen-Gate nicht auf einen Voll-Typecheck erweitern.** Über hundert Befunde aus
  `framer-motion`. TS2304/TS2820 stehen auf null — dabei bleibt es.
- **Kein Backend, kein Admin-Panel.** Wurde geprüft und verworfen: hätte keinen der Defekte
  gefunden.
- **`docs/persos.code-workspace`** ist eine vorbestehende Fremddatei. Nicht einchecken —
  sie ist heute einmal in den Index gerutscht und musste per `git restore --staged` wieder
  raus.

---

## 6. Env-Stand

- **`.env`** mit `HUBSPOT_TOKEN` liegt lokal, gitignored
- **GitHub-Secrets:** `HUBSPOT_TOKEN`, `SERPAPI_KEY`, `PERSOS_DATA_ID`
- **Wächter** (`.github/workflows/waechter.yml`): bei jedem Push und täglich 05:17 UTC,
  jetzt mit HubSpot-Gate. GitHub mailt bei Rot — die Mail geht an das Konto
  `athleticbmx-bot`, eine Firmenadresse ist dort **noch nicht** hinterlegt
- In der Cloud läuft Chrome nur mit `--disable-dev-shm-usage`
- **Deploy:** Push auf `main` → Vercel baut Produktion

---

## 7. Prozess-Learnings

- **Eine Erfolgsmeldung ohne Deckung ist der teuerste Fehler.** Erst tat es der Code
  (`catch` ohne Statusprüfung), dann tat ich es selbst: `HTTP 200` mit „angekommen"
  gleichgesetzt und drei Fixes committet, deren Wirkung ich nicht messen konnte.
- **Ohne Rückkanal ist jede Aussage über das CRM eine Vermutung.** Der Token hat in zehn
  Minuten geklärt, woran wir einen Tag gerätselt haben.
- **Zwei Gegengutachten gegen die eigenen Behauptungen haben sich gelohnt.** Vier von sieben
  meiner Aussagen waren widerlegt — darunter „mein Fix hat es behoben": Ich hatte eine tote
  Funktion repariert, während die lebende unverändert falsche Werte sendete.
- **Ein Gate, das dauerhaft rot steht, wird abgeschaltet.** Deshalb trennt
  `gate-hubspot-felder.mjs` Codefehler von Portal-Lücken.
