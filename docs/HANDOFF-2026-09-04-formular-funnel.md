# Handoff — Formular-Funnel: jeder Weg kommt an und ist einzeln belegt

**Stand:** 5. September 2026 · gepusht, deployt, live verifiziert · Wächter läuft

---

## 1. Boot-Manifest — Lesereihenfolge für den nächsten Chat

1. **`docs/FUNNEL-LANDKARTE.html`** — was von der Website wo ankommt, in Klartext.
   Jede Zahl aus einer Messdatei. Öffnen, nicht lesen.
2. **`docs/OFFEN.md`** — was noch offen ist, Abschnitt 2 zuerst.
3. **`docs/HUBSPOT_CONFIG.md`**, Abschnitt „Was die Website sendet" — die zwei
   Eigenschaften der HubSpot-Schnittstelle, die man kennen muss, bevor man ein
   Formular anfasst.
4. **`scripts/verify-quiz-flows.mjs`**, Dateikopf — sieben Fallen, jede an der
   Stelle kommentiert, die sie betrifft. Wer ein Formular ändert, liest das vorher.
5. `.planning/` gibt es hier nicht; `docs/` ist die Wahrheit.

**Ein Befehl deckt alles ab:**

```
npm run vorflug          Typen-Gate · Build · Inventur · alle Wege · Landkarte
```

**Und seit dem 5. September läuft es von selbst:** `.github/workflows/waechter.yml`
prüft bei jedem Push und täglich um 05:17 UTC. Bei Rot schickt GitHub automatisch
eine Mail. Manuell auslösbar mit `gh workflow run waechter.yml`.

---

## 2. Stand — gebaut und belegt

| | |
|---|---|
| Quiz-Pfade, die senden | **27 von 27** |
| Weitere Sende-Wege | **9 von 9** |
| Melden Erfolg ohne zu senden | **0** |
| Live-Durchlauf gegen `www.persos-personal.de` | HTTP 200 je Weg |

**Was repariert wurde.** Beide Quizze lasen im Absende-Block eine Variable, die
in diesen Dateien nie gebunden war. Der `ReferenceError` flog **vor** dem
`fetch()`, das leere `catch` verschluckte ihn, und die Weiterleitung auf die
Danke-Seite lief trotzdem — der Bewerber sah einen Erfolg, den es nicht gab.

**Drei Absicherungen dazu:**

- **Antwortstatus in allen zehn Sende-Wegen.** `fetch()` wirft bei einer
  Ablehnung nicht; ein HTTP 400 erfüllt die Zusage ganz normal. Jetzt greift
  `meldeSendefehler()` aus `src/lib/hubspot.ts`: keine Danke-Seite, keine
  Conversion, `form_error` im dataLayer, sichtbare Meldung mit Telefonnummer.
- **Berufsgruppe übersetzt.** `BERUF_ZU_HUBSPOT` bildet die Quiz-Kürzel auf die
  Werte der HubSpot-Auswahlliste ab. Für Berufe ohne passenden Eintrag bleibt
  das Feld leer, statt einen falschen Wert zu erfinden.
- **Nichts geht verloren.** `berufsgruppeNote()` schreibt Berufsgruppe und alle
  Quiz-Antworten zusätzlich als lesbaren Text in `message`.

---

## 2b. Der Wächter — was er prüft und was er gefunden hat

| Sensor | Fängt |
|---|---|
| `gate-typen.mjs` | einen **Namen**, den es nicht gibt (`TS2304`) und einen **Wert**, den die HubSpot-Auswahlliste nicht kennt (`TS2820`/`TS2322`) |
| `scan-formulare.mjs` | Formulare, die gebaut, aber auf keiner Seite eingebunden sind |
| `verify-quiz-flows.mjs` | jeden Sende-Weg einzeln im Browser, inklusive **fünf Wert-Prüfungen** auf die abgefangene Nutzlast |
| `gate-deckung.mjs` | eine Sende-Stelle, die **kein Weg befährt** — der Sensor gegen die Wiederholung |

Grundlage ist die eigene Historie: von 16 dokumentierten Defekten waren **13
still**, und die häufigste Klasse (9 Vorkommen) ist *ein Wert, der an eine fremde
Schnittstelle geht und dort nicht passt*.

**Der Wächter hat beim ersten Einsatz fünf echte, stille Defekte gefunden:**

1. `JobSidebarForm` trug eine zweite Kopie der Slug-Zuordnung mit Kurzwerten
   (`"GKP"`, `"AP"`) — BUG-05 an einer nie reparierten Stelle
2. `KontaktPage` bot eine eigene 7er-Liste an, von der HubSpot **keinen einzigen
   Wert** kennt — jede Kontaktanfrage einer Pflegekraft kam ohne Berufsgruppe an
3. `RecruitingApplyModal` sendete den Seiten-Slug (`"altenpfleger"`)
4. + 5. Die beiden Kliniken-Formulare sendeten die **Position** des
   Ansprechpartners (`"PDL"`) in ein Auswahlfeld für Pflegeberufe

Alle behoben. Die Zuordnungen liegen jetzt **einmal** in `src/lib/berufsgruppen.ts`
und sind an den Typ `Berufsgruppe` gebunden — ein falscher Wert bricht damit den
Typecheck, statt still im CRM zu fehlen.

---

## 3. Blocker / offene Owner-Entscheidungen

| Was | Warum nur der Owner |
|---|---|
| **Einen `ZZTEST`-Kontakt in HubSpot ansehen** | Dass HubSpot annimmt, ist belegt. Was im Kontakt **steht** — Berufsgruppe als Auswahlwert, Antworten im Nachrichtenfeld — sieht man nur dort. |
| **Testkontakte löschen** | 36× Vorname `ZZTEST` (Nachname = geprüfter Weg), 4× `PROBE` in jedem Feld. |
| **`JobSidebarForm` einbinden oder entfernen** | Vollständig gebautes Bewerbungsformular auf **null** Seiten. Produktentscheidung. |
| **Hero-Bilder von `images.unsplash.com`** | Überträgt Besucher-IPs an einen Dritten, auf einer Seite mit Consent-Banner ein eigenes Thema. |
| **Wächter-Mails gehen an `athleticbmx-bot`** | In den GitHub-Benachrichtigungseinstellungen eine Firmenadresse hinterlegen, sonst sieht niemand den Alarm. |

---

## 4. Anti-Carryover — was der nächste Chat NICHT tun darf

- **Keine Datierung von Ausfällen** in Doku, Commit-Messages oder HTML. Ausdrückliche
  Owner-Vorgabe. Die Doku beschreibt den Soll-Zustand und seinen Nachweis.
- **Den Prüfstand nicht durch Wegwerf-Skripte ersetzen.** Die sieben Fallen im
  Dateikopf von `verify-quiz-flows.mjs` haben je einen Anlauf gekostet. Ein
  neues Messskript baut sie nach.
- **Das Typen-Gate nicht auf einen Voll-Typecheck erweitern.** Über hundert
  Befunde, die Mehrheit aus `framer-motion`-Typen. Ein Gate, das nie grün wird,
  wird abgeschaltet und schützt dann gar nichts. `TS2304` steht auf null — dabei bleibt es.
- **`docs/persos.code-workspace`** ist eine vorbestehende, nicht versionierte
  Fremddatei. Nicht mit einchecken.
- **Kein HubSpot-API-Token beschaffen.** War ein Umweg; der Beweis läuft über
  einen echten Durchlauf, nicht über eine Abfrage.

---

## 4b. Was als Nächstes zählt

Der Plan für den Wächter hatte sieben Schritte, fünf sind gebaut. Offen:

| | Deckt |
|---|---|
| **Seiten-Audit über alle 63 gebauten Seiten** (statisch, ohne Browser, Sekunden) | Canonicals, Titel-/Description-Längen, tote Verweise, doppelte `aggregateRating`, Sitemap ↔ robots. Die Website hat 63 Seiten, alle Prüfer zusammen betreten **etwa 14** — darunter genau **eine** der 34 Job-Seiten. |
| **Live-Header gegen `vercel.json`** | BUG-01: die CSP stand in einer Datei, die Vercel gar nicht liest. |

Dazu die kleineren: vier der fünf Browser-Prüfer haben den macOS-Pfad zu Chrome
fest verdrahtet; `verify-production`, `verify-tracking` und `verify-ads-funnel`
sind zweiwertig und melden „konnte nicht laufen" als schlichtes Rot; die
Messdaten kennen nur den letzten Lauf, „seit wann" ist unbeantwortbar.

---

## 5. Env-Stand

- **Kein Zugang nötig.** Portal-ID und Form-GUIDs stehen im Client-Code — die
  HubSpot-Forms-Schnittstelle ist unauthentifiziert. Keine `.env`, keine Secrets.
- **Prüfstand:** headless Google Chrome über CDP, Port 9461, eigener Statik-Server
  auf 4499. Beide werden vor dem Lauf geprüft und danach beendet — auch bei Abbruch.
- **`tsc`** liegt in `node_modules/.bin`; `@astrojs/check` ist **nicht** installiert
  und wird nicht gebraucht.
- **Deploy:** Push auf `main` → Vercel baut Produktion. Live verifiziert.
- **GitHub Actions:** aktiviert, das Token hat den `workflow`-Scope (früher fehlte
  er — deshalb lag `docs/reviews-refresh.workflow.yml` tot in `docs/`). In der
  Cloud läuft Chrome nur mit `--disable-dev-shm-usage`.

---

## 6. Prozess-Learnings

- **Ein Prüfer, der die defekte Stelle nicht betritt, wird grün.** Der bestehende
  Funnel-Test deckte nur fünf Anzeigen-Landingpages ab; das Quiz fasste er nie an.
- **Erst gegen den unreparierten Stand messen.** Dass die acht anderen Formulare
  grün waren, während die Quizze rot blieben, war der Beweis, dass der Prüfer die
  richtige Größe misst — nicht der spätere grüne Lauf.
- **Zwei Fehler lagen im Prüfstand, nicht im Produkt:** ein unvollständig
  beantworteter CORS-Vorabcheck ließ jeden Versand scheitern, und ein Check suchte
  das Quiz-Ergebnis im Quiz statt auf der Danke-Seite. Beide hätten als
  Produktdefekt durchgehen können.
- **Ein Prüfer, der nicht laufen konnte, endet mit Fehler — nie mit 0.** Mehrfach
  eingetreten (belegter Port, veralteter Build, Chrome kam nicht hoch), jedes Mal
  korrekt gestoppt statt grün gemeldet.
- **Der Prüfstand selbst ist Software und hat dieselben Krankheiten.** Vier Fehler
  lagen im Prüfer, nicht im Produkt: ein unvollständig beantworteter CORS-Vorabcheck,
  ein Check am falschen Ort, eine Build-Altersprüfung ohne Build, und Chrome, das in
  einem Container an 64 MB `/dev/shm` starb. Alle vier hätten als Produktdefekt
  durchgehen können.
- **Lokal grün beweist nichts über die Zielumgebung** — das gilt für die Website
  und für den Prüfstand gleichermaßen.
