# Handoff — Die Danke-Seite und die Herkunft der Bilder

**Stand:** 6. September 2026 · gemessen, gerendert, angesehen

---

## 1. Boot-Manifest — Lesereihenfolge für den nächsten Chat

1. **Dieses Dokument**, Abschnitt 3 — was an der Danke-Seite unantastbar ist
2. **`src/data/bildherkunft.ts`**, Kopfkommentar — warum die Zuordnung nicht messbar ist
3. **`docs/screenshots/danke-*.png`** und `ki-hinweis-jobseite.png` — ansehen, nicht lesen
4. **`docs/OFFEN.md`**, Abschnitt 2 — die sieben Bilder, die auf eine Auskunft warten
5. **`docs/HANDOFF-2026-09-05-ads-seiten-und-pflichtfelder.md`** — der Tag davor

**Ein Befehl deckt alles ab:** `npm run vorflug` — zehn Prüfer, druckt eine Tabelle.

---

## 2. Was gebaut wurde

### Die Danke-Seite ist wieder Teil der Website

Sie war ein fast schwarzer Vollbild-Block mit einem eigenen Inline-Style-Objekt — auf einer
Website, die `color-scheme: light only` deklariert und deren Standard Tokens aus `global.css`
verlangt. Jetzt hell, aus den vorhandenen Bausteinen, ohne `framer-motion`.

Drei Zustände, alle drei gerendert und angesehen:

| Zustand | Wege | Inhalt |
|---|---|---|
| Quiz Pflegekraft | 17 | personalisiertes Profil, Vergütung, die eigenen Schmerzpunkte |
| Quiz Einrichtung | 10 | 2 h oder 24 h je nach Dringlichkeit |
| Allgemein | **14** | alle übrigen Formulare — kein Randfall |

**Zwei Fehler hat erst der Screenshot gezeigt:**
- Der Telefon-Knopf war **unsichtbar**. `GradientButton variant="outline"` ist weiße Schrift auf
  transparent — gebaut für dunkle Flächen. Die DOM-Prüfung war grün.
- Der gemeinsame Kopf **duzte auch Einrichtungen**. Er ist jetzt anredeneutral; die Anrede steht
  im Abschnitt, der zum Absender passt, und springt nach der Hydration nicht mehr um.

### Der Fehler, der dabei auffiel

`DankePage` verglich `answers.fgkp_typ` gegen `"its"`, `"imc"`, `"op"` — das Quiz speichert
`"fgkp-its"`, `"gkkp-imc"`. Kein Treffer, also griff immer der Fallback: **jeder Fachpfleger sah
„Fachpfleger/in ITS", jeder Kinderkrankenpfleger „GKKP".**

Der eigentliche Fehler war die Verdopplung — dieselbe Tabelle stand im toten `ResultScreen` von
`QuizPflegekraft` **und** in `DankePage`, und die beiden liefen auseinander. Die richtige,
reichere Fassung lag im toten Code. Sie ist jetzt `src/lib/quizProfil.ts`; beide lesen sie.

### KI-Bilder tragen einen Hinweis

**Die Messlage bestimmt die Bauart:** In den Dateien steht nichts. 80 von 82 haben *keinerlei*
Metadaten — kein C2PA, kein XMP, keine Generator-Signatur, kein Kamera-EXIF. Beim Konvertieren
nach WebP wurde alles gestrippt; Originale gibt es auch in der Git-History nicht.
**Eine automatische Erkennung ist ausgeschlossen.**

Zugeordnet wurde über sichtbare Artefakte — zerfließende Namensschilder, verschmelzende Hände,
erfundene Monitorwerte. **Jedes Bild einzeln angesehen**, nicht vom Batch hochgerechnet; die
zwölf `fgkp-*`/`gkkp-*` sind durchweg KI. Ein Nebenfund: `einzelbetreuer-senior.webp` ist
dieselbe Aufnahme wie `altenpflege.webp`, nur KI-umgefärbt und mit erfundenem Namensschild.

| | |
|---|---|
| `src/data/bildherkunft.ts` | die eine Wahrheit: Datei → Herkunft, mit Begründung |
| `.ki-hinweis` in `global.css` | klein, unten rechts im Bild, „KI-generiert" |
| `ResponsiveImg` | trägt ihn automatisch — 20 Stellen ohne Zutun |
| `/bildnachweis` | alle 93 Bilder nach Herkunft, **aus der Liste erzeugt** |
| `scripts/gate-bildherkunft.mjs` | im Vorflug: ein Bild ohne Eintrag macht rot |

Verteilung: **27 `ki-foto`** (mit Hinweis) · 19 `ki-illustration` (ohne — ein Gradient-Icon
behauptet nie, ein Foto zu sein) · 20 `gekauft` · 12 `eigenes-foto` · 8 `logo` · **7 `unklar`**.

### Unsplash ist raus

34 tote `unsplashImage`-Felder plus der Fallback (vorher gemessen: 33 Slugs, 33 lokale Bilder,
in beide Richtungen deckungsgleich). Beim Messen fiel ein **zweiter Leser** auf, den die
Aktenlage nicht kannte: `RelatedJobs.tsx`. Die 12 sichtbaren Bilder liegen jetzt lokal, mit
sprechenden Dateinamen statt Foto-IDs.

---

## 2b. Stand: deployt und gegen die echte Adresse geprüft

`main` auf `ed7827a`, gepusht, live. Sechs atomare Commits, keine Fremddatei darin.

**Vor dem Deploy — `npm run vorflug`, zehn von zehn:** Typen · Build · Formular-Inventur ·
**Bildherkunft** · alle Formular-Wege · HubSpot-Felder · Deckung · erster Moment auf den Ads-LPs
· **Danke-Seite (3 Zustände)** · Landkarte. Dazu `verify-tracking.mjs` grün (Pflicht nach jeder
Änderung an `BaseLayout`).

**Nach dem Deploy, nur was lokal nicht messbar ist** — `npm run verify:ads` gegen
`www.persos-personal.de`: alle fünf Landingpages, Absenden bis HubSpot, Ads-Conversion feuert
**genau einmal** mit gclid, `gcs=G111`, und die Conversion greift in allen drei
Consent-Zuständen. Das war der wichtige Nachweis: heute wurden `BaseLayout` und die Danke-Seite
angefasst — genau die zwei Stellen, an denen die bezahlte Kette hängt.

Live stichprobenhaft bestätigt: `/bildnachweis` liefert 200 und enthält den Hinweistext, die
Job-Seite trägt `ki-hinweis`, `/ueber-uns` lädt **null** Bilder mehr von `images.unsplash.com`,
der Footer verlinkt den Bildnachweis.

---

## 3. Unantastbar an `/bewerbung_gesendet`

| Was | Warum |
|---|---|
| Die Route selbst, `noIndex`, `SITEMAP_EXCLUDE`, Eintrag in `OHNE_LOADER` | daran hängt der Google-Ads-URL-Trigger |
| Das Inline-Script im Slot `head-datalayer`, `is:inline`, **vor** gtm.js; `removeItem` vor dem Push | ein React-`useEffect` käme zu spät |
| **Nie ein zweites `form_submit_success`** auf dieser Seite | sonst Doppelzählung |
| Die Wendungen **„Dein persönliches Ergebnis"** und **„Ihre Anfrage"** im sichtbaren Text | Prüfstands-Anker, `verify-quiz-flows.mjs:563`. Wer sie ändert, ändert den Prüfer im selben Commit |
| Der **allgemeine Dank** als Fallback | 14 von 41 Wegen und jeder Reload landen dort |

Nach jeder Änderung an `DankePage`, `BaseLayout`, `conversion.ts` oder `analytics.ts`:
`node scripts/verify-tracking.mjs` — er braucht einen Server auf Port 4399.
**`astro preview` kam dafür nicht hoch**; ein schlichter Statik-Server auf `dist/` tut es und ist
ohnehin das, was der Formular-Prüfstand aus demselben Grund benutzt.

---

## 4. Blocker / offene Owner-Entscheidungen

| Was | Warum nur der Owner |
|---|---|
| **Herkunft von 7 Bildern bestätigen** | `op-chirurgie`, `intensivpflege`, `intensiv-pflege-frau`, `personaldisposition-office`, `kinderkrankenpflege-hero`, `team-pflegekraefte`, `berlin-skyline` stehen auf `unklar`. Sie wirken wie echte Fotografie — sicher ist das ohne Auskunft nicht. Kein Kennzeichen, offen ausgewiesen |
| **`hs_google_click_id` in allen vier HubSpot-Formularen** | unverändert offen. Solange es fehlt, ist die Ads-Zuordnung tot |
| **Testkontakte löschen** | Filter: Vorname `ZZTEST` |
| **PSI neu messen** | Die „99" stammt aus der Zeit vor dem Intro-Loader. Die API weist ohne eigenen Schlüssel ab |
| **Firmenadresse für GitHub-Alarme** | Wächter-Mails gehen an `athleticbmx-bot` |

---

## 4b. Bekannte Lücken und Tech-Schuld

- **Es gibt keine `docs/STATUS.html`.** Jedes andere Projekt hat eine; hier ist
  `docs/FUNNEL-LANDKARTE.html` der nächste Verwandte, deckt aber nur den Formular-Funnel ab.
  Die Messdateien für eine echte Statusseite liegen bereits vor
  (`research/healthcheck/data/*.json`). Wurde angeboten, noch nicht beauftragt.
- **7 Bilder auf `unklar`** — siehe Abschnitt 4. Kein Fehler, aber auch keine Auskunft.
- **Die 12 lokalisierten Unsplash-Bilder liegen als JPEG** (zusammen ~2,1 MB). `sips` kann auf
  dieser macOS-Version kein WebP schreiben, und die drei betroffenen Seiten reichen keine
  `imageVariants` durch — deshalb keine WebP-Varianten. Wer sie will, hängt
  `/src/assets/extern/*.jpg` in `SOURCES` in `src/lib/imageVariants.ts` und gibt den Seiten
  einen `ImageVariantsProvider`.
- **Der `steps`-Array in `AdsLandingSection.tsx` ist toter Code** (definiert, nie gerendert).
  Die Prozessbilder der Ads-Seiten kommen aus `FuerFachkraeftePage`.
- **`ThankYouModal.tsx` und die beiden `ResultScreen`s sind weiterhin unerreichbar.** Sie
  wurden nicht gelöscht, weil das Quiz-Profil jetzt über `src/lib/quizProfil.ts` läuft und sie
  damit keine zweite Wahrheit mehr tragen.
- **Der Plan dieser Sitzung** liegt als `docs/plaene/PLAN-2026-09-06-dankeseite-und-ki-kennzeichnung.md`
  im Repo — die Fassung unter `~/.claude/plans/` ist ephemer.

---

## 5. Anti-Carryover — was der nächste Chat NICHT tun darf

- **Die `unklar`-Bilder nicht „aufräumen"**, indem sie auf `ki-foto` oder `gekauft` gesetzt
  werden. Ein echtes Foto fälschlich als KI zu bezeichnen ist genauso falsch wie umgekehrt.
- **Die Bildliste nicht aus dem Bildnachweis heraus pflegen.** Die Seite wird *aus*
  `bildherkunft.ts` erzeugt. Eine zweite, handgeführte Liste läuft auseinander — genau das ist
  bei den Berufsgruppen-Werten schon passiert.
- **Keine `<figure>`-Hülle um `ResponsiveImg`.** Die Aufrufer geben dem Bild
  `w-full h-full object-cover` in einem positionierten Container; ein Wrapper bricht das. Der
  Hinweis ist bewusst ein Geschwister.
- **Kein `framer-motion` auf der Danke-Seite.** Dort feuert die Conversion; ein eigener
  ~124-KB-Chunk wäre der teuerste Ort im Projekt.
- **`font-weight: 900` gibt es nicht.** Geladen sind 600/700/800 (Plus Jakarta Sans) und
  400/500 (DM Sans). 900 fettet der Browser synthetisch.
- **`GradientButton variant="outline"` ist für dunkle Flächen.** Auf Weiß unsichtbar.
- **`docs/persos.code-workspace`** ist eine vorbestehende Fremddatei. Nicht einchecken.

---

## 6. Prozess-Learnings

- **Eine grüne DOM-Prüfung sagt nichts über das Bild.** `querySelectorAll('.ki-hinweis').length`
  war 4 — und der Screenshot zeigte das Firmenlogo, weil der Intro-Loader 1,5 s darüberlag.
  Geprüft wird jetzt mit `elementFromPoint`, ob der Hinweis wirklich obenauf liegt.
- **Ein unsichtbarer Knopf besteht jeden Test.** Der Telefon-Link war im DOM, klickbar, korrekt
  verlinkt — und weiß auf Weiß. Nur das Ansehen hat das gezeigt.
- **Zwei Wahrheiten für dieselbe Sache sind der eigentliche Fehler**, nicht die falsche Kopie.
  Bei den Berufsgruppen war es so, beim Quiz-Profil wieder.
- **Ein Befund, der einer bekannten Tatsache widerspricht, ist zuerst ein Verdacht gegen das
  Messwerkzeug.** Das Bild-Gate meldete eine fehlende Zuordnung, die dastand — sein Muster
  vertrug keinen Zeilenumbruch.
- **`curl` in einer `while read`-Schleife frisst die Schleifen-Eingabe.** Der Download blieb
  minutenlang stumm hängen; `</dev/null` löst es.
- **Ein Gate beweist sich an echter Arbeit, nicht am Selbsttest.** Das Bild-Gate fing die zwölf
  frisch lokalisierten Unsplash-Bilder ab, bevor sie ungekennzeichnet ausgeliefert wurden.
