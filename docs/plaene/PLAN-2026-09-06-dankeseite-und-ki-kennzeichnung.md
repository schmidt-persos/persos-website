# Persos — Schöne Danke-Seite und ehrliche Bilder

## Context

Zwei Aufgaben, die nichts miteinander zu tun haben außer dem Repo:

1. **Die Danke-Seite `/bewerbung_gesendet` neu gestalten** — „simpel aber schön", primär für den
   Weg nach dem Quiz. Heute ist sie ein fast schwarzer Vollbild-Block mit einem eigenen
   Inline-Style-Objekt, während die übrige Website ausdrücklich hell ist (`color-scheme: light
   only`) und `PERSOS_STANDARD.md` sagt: Tokens gehören in `global.css`, **nicht inline**, und
   dunkel heißt Navy `#0D1521`, nie Schwarz. Die Seite ist heute ein Fremdkörper.

2. **KI-Bilder kennzeichnen.** Viele Motive sind generiert; gekennzeichnet ist bisher **nichts**
   — eine Suche nach „Bildnachweis", „Symbolbild", „KI-generiert" ergibt null Treffer im ganzen
   Projekt. Das Impressum verspricht in `ImpressumPage.tsx:68` sogar bereits, Inhalte Dritter
   würden gekennzeichnet.

**Die eine Tatsache, die alles andere bestimmt:** `/bewerbung_gesendet` ist die Seite, auf der
die **Google-Ads-Conversion feuert** — über einen reinen URL-Trigger (`GTM_CONFIG.md:34`). Jede
Gestaltung dort ist Arbeit an der Kasse. Deshalb steht unten eine Liste von Dingen, die exakt so
bleiben.

### Was gemessen wurde, bevor geplant wurde

- **Die Bilddateien geben nichts her.** 86 von 88 haben *keinerlei* Metadaten — kein C2PA, kein
  XMP, keine Signatur von Midjourney/DALL·E/Firefly/Flux, kein Kamera-EXIF. Beim Konvertieren
  nach WebP wurde alles gestrippt, Originale existieren auch in der Git-History nicht. **Eine
  automatische KI-Erkennung ist damit ausgeschlossen.**
- Was funktioniert: **sichtbare Artefakte** (zerfließende Namensschilder, verschmelzende Hände)
  und **Batch-Cluster** (identische Maße, ein Commit). 15 Dateien sind so belegt KI, ~20 belegt
  echt, 17 noch ungeprüft.
- `office-admin.webp` und `bewerbung-persos.webp` sind laut Owner **gekauft** — echte Fotos,
  kein KI-Fall, kein Lizenzproblem. Erledigt.

### Entschieden

- Danke-Seite **hell**, mit den vorhandenen Bausteinen.
- **Badge „KI-generiert" am Bild** (nur bei fotorealistischen KI-Bildern) **plus** eine Seite
  `/bildnachweis` und ein Satz im Impressum.
- Sichtbare Unsplash-Bilder **lokal kopieren**, Motive bleiben gleich.
- Der FGKP/GKKP-Fehler auf der Danke-Seite wird mitbehoben.

---

# Teil 1 — Die Danke-Seite

## 1.1 Unantastbar (sonst bricht Geld oder Prüfstand)

| Was | Wo | Warum |
|---|---|---|
| Route `/bewerbung_gesendet`, kein Redirect davor | `src/pages/bewerbung_gesendet.astro` | daran hängt der Ads-URL-Trigger |
| `BaseLayout`, `noIndex`, Eintrag in `SITEMAP_EXCLUDE` und in `OHNE_LOADER` | `astro.config.mjs:13`, `BaseLayout.astro:76` | kein Overlay auf der Conversion-Seite |
| Das Inline-Script bleibt im Slot `head-datalayer`, `is:inline`, **vor** gtm.js; `removeItem` **vor** dem Push; Key aus `CONVERSION_CONTEXT_KEY` | `bewerbung_gesendet.astro:24-34` | ein React-`useEffect` käme zu spät |
| **Nie ein zweites `form_submit_success`** auf dieser Seite | `conversion.ts:12-13` | sonst Doppelzählung |
| `sessionStorage["persosQuizResult"]`, Unterscheidung über `result.quiz` | `DankePage.tsx:273-287` | |
| Der **`GenericDanke`-Fallback** bleibt | `DankePage.tsx:227` | er bedient **14 von 41** Wegen und jeden Reload — kein Randfall |
| Die Texte **„Dein persönliches Ergebnis"** und **„Ihre Anfrage"** | `DankePage.tsx:88`, `:178` | Prüfstands-Anker, `verify-quiz-flows.mjs:563` |

Zum letzten Punkt: Ich möchte die Überschriften beim Redesign frei formulieren können. Dann wird
**`verify-quiz-flows.mjs:563` im selben Commit mitgeändert** — nie das eine ohne das andere, sonst
steht der Prüfer grün auf einer Seite, die er nicht mehr versteht.

## 1.2 Was neu wird

Ein Aufbau für alle drei Zustände, unterschiedlich tief gefüllt:

1. **Bestätigung** — Häkchen, das sich zeichnet; darunter Name und die Ergebniszeile.
2. **Die Ergebnis-Karte** — `persos-gradient-border` (das Signature-Muster der Seite): erkannte
   Berufsgruppe, Vergütungsspanne mit `<PayAsterisk />`, drei bis vier Vorteile mit Häkchen.
3. **„Was das für dich bedeutet"** — die Antworten aus `answers.pain` als kurze Zeilen.
4. **„Was jetzt passiert"** — 1 · 2 · 3 mit Zeit-Pills, Bauart aus `FuerFachkraeftePage.tsx:276-286`.
5. **Ein Haupt-CTA** (`GradientButton variant="accent"`) plus Telefon-Link, darunter die
   Trustzeile im Stil `text-[13px] text-slate-500 italic`.

**Handwerklich:**

- Das Inline-Style-Objekt `S` (`DankePage.tsx:55-68`) fällt weg — Tokens aus `global.css`,
  Klassen aus Tailwind, Bausteine aus `src/components/ui/`.
- **`framer-motion` fällt auf dieser Seite weg**, stattdessen `AnimatedSection` (CSS +
  IntersectionObserver, `delay` in **Millisekunden**). Das spart ausgerechnet auf der
  Conversion-Seite einen eigenen ~124-KB-Chunk. Das Häkchen zeichnet sich per CSS statt per JS.
- `fontWeight: 900` → **800**. Gewicht 900 ist gar nicht geladen (`global.css:3-5`), der Browser
  fettet heute synthetisch.
- **`if (!ready) return null` (`DankePage.tsx:284`) fällt weg.** Heute ist der erste Paint leer.
  Stattdessen sofort die Hülle rendern und die Personalisierung nachziehen.
- **`FloatingCTA` auf dieser Seite ausblenden** — nach demselben Pfad-Muster wie `OHNE_LOADER`
  (`BaseLayout.astro:75-83`). Ein „Jetzt bewerben"-Button auf der Danke-Seite ist eine Sackgasse.
- **Material nutzen, das schon da ist:** `answers.erfahrung` und `answers.status` (Pflegekraft)
  sowie `answers.typ` und `answers.bereiche` (Einrichtung) werden heute gespeichert und nie
  angezeigt. Ebenso `profil.jobHref`/`jobLabel` — der Haupt-CTA zeigt heute pauschal auf
  `/pflegekraefte`, obwohl die passende Job-Seite berechnet wird.

## 1.3 Der Fehler, der dabei behoben wird

`DankePage.tsx:20-34` vergleicht `answers.gkkp_typ || answers.fgkp_typ` gegen die Schlüssel
`"its"`, `"imc"`, `"op"` — gespeichert werden aber die **präfixierten** Werte `"fgkp-its"`,
`"gkkp-imc"` (`QuizPflegekraft.tsx:40-53`). Kein Treffer, also greift immer der Fallback:
**jeder Fachpfleger sieht „Fachpfleger/in ITS", jeder Kinderkrankenpfleger sieht „GKKP".**
Die korrekte Wertetabelle liegt bereits im toten `ResultScreen` (`QuizPflegekraft.tsx:163ff.`) —
sie wird zur einen Wahrheit, das Präfix wird gestrippt wie in `QuizPflegekraft.tsx:665-666`.

## 1.4 Ein Sensor, der diese Fehlerklasse fängt

Der Prüfstand prüft heute nur, ob **irgendwo** „Dein persönliches Ergebnis" steht — deshalb war
der Fehler unsichtbar. Neu in `verify-quiz-flows.mjs`: Für jeden der 17 Pflegekraft-Pfade wird
geprüft, dass die **angezeigte Berufsbezeichnung zur gewählten Antwort passt** (erwarteter Wert
je Pfad, gegen `document.body.innerText`).

**Zuerst rot:** Der Sensor läuft auf dem unreparierten Stand und muss dort für die 10 FGKP/GKKP-
Pfade fallen. Bleibt er grün, misst er die falsche Größe.

---

# Teil 2 — KI-Bilder kennzeichnen

## 2.1 Erst die Liste vollständig machen

15 Dateien sind belegt KI, 17 sind ungeprüft — überwiegend der `fgkp-*`/`gkkp-*`-Batch
(identische Maße 1600×900, ein Commit, beide Stichproben daraus waren KI). Ich sehe mir die 17
an, bevor irgendetwas gebaut wird. **Die fertige Liste geht danach an dich zur Bestätigung** —
sie ist am Ende eine Auskunft, keine Messung, und das steht auch so in der Doku.

## 2.2 Eine Wahrheit für die Herkunft

Neu: **`src/data/bildherkunft.ts`** — Dateiname → Herkunft, mit vier Werten:

| Herkunft | Badge am Bild | Beispiel |
|---|---|---|
| `ki-foto` | **ja, „KI-generiert"** | `jobs/fgkp-its.webp`, `process-step-2-gespraech.webp` |
| `ki-illustration` | nein, nur im Bildnachweis | die 18 Gradient-Icons in `tasks/` |
| `gekauft` | nein | `office-admin.webp`, `bewerbung-persos.webp` |
| `eigenes-foto` | nein | alle 12 in `team/` |

Warum Illustrationen kein Badge bekommen: Ein Gradient-Icon behauptet nie, ein Foto zu sein. Die
Transparenzpflicht zielt auf Bilder, die eine echte Person oder Situation vortäuschen. In der
Liste stehen sie trotzdem, vollständig.

## 2.3 Wo das Badge hin muss — und wie man 20 Stellen spart

- **`ResponsiveImg`** (`src/components/shared/ImageVariants.tsx`) bekommt die Kennzeichnung
  eingebaut: eine `<figure class="relative">`-Hülle mit dem Badge unten rechts. Damit sind
  **20 Verwendungen in 7 Dateien** auf einen Schlag erledigt.
- Für die verbleibenden **rohen `<img>`** an fotorealistischen KI-Bildern dieselbe Hülle als
  eigene Komponente. Betroffen sind vor allem: Job-Hero (`JobDetailPage.tsx:76`),
  Prozess-Sektion (`FuerFachkraeftePage.tsx`), `AdsLandingSection.tsx`,
  `FuerKlinikenPage.tsx` (`team-pflegekraefte.webp`).
- **Das betrifft auch die fünf Anzeigen-Landingpages** — `process-step-2-gespraech.webp` steht
  dort im Prozess-Block. Das Badge erscheint also auch auf bezahlten Seiten. Das ist richtig so:
  die Pflicht endet nicht bei Werbung. Der Hinweis bleibt klein und stört den CTA nicht.

Gestaltung: `text-[11px]`, weiß auf `rgba(15,23,42,0.55)` mit `backdrop-blur`, `rounded-full`,
`px-2 py-0.5`, unten rechts mit `8px` Abstand — lesbar, aber nie das Motiv erschlagend.

## 2.4 Die Seite `/bildnachweis`

Eine schlichte, **indexierbare** Seite: alle Bilder nach Herkunft gruppiert, je Zeile Dateiname,
Verwendung und Herkunft. **Automatisch aus `bildherkunft.ts` erzeugt**, nicht von Hand gepflegt —
eine handgeführte zweite Liste ist genau der Fehler, der bei den Berufsgruppen einen Tag gekostet
hat. Verlinkt aus dem Footer und aus dem Impressum; der Satz in `ImpressumPage.tsx:68` wird
eingelöst statt nur behauptet.

## 2.5 Das Gate, damit es so bleibt

Neu: **`scripts/gate-bildherkunft.mjs`** — jedes Bild unter `src/assets/**` muss in
`bildherkunft.ts` eingetragen sein, und jeder Eintrag muss zu einer existierenden Datei gehören.
Rot bei einer Lücke in beide Richtungen, Exit 1 wenn es nicht laufen konnte. Aufgenommen in
`npm run vorflug`.

Ohne das rutscht das nächste hinzugefügte Bild ungekennzeichnet durch — und niemand merkt es,
weil die Kennzeichnung an der Aufmerksamkeit hinge statt an einem Prüfer.

**Zuerst rot:** Das Gate wird gegen den heutigen Stand (ohne `bildherkunft.ts`) gefahren und muss
dort fallen; danach gegen eine künstlich entfernte Zeile.

---

# Teil 3 — Unsplash

- **Tot:** das Feld `unsplashImage` an allen 33 Jobs plus der Fallback
  `jobHeroImages[job.slug] ?? job.unsplashImage` (`JobDetailPage.tsx:68`). Vorher wird gemessen,
  dass wirklich jeder der 33 Slugs ein lokales Bild hat — erst dann fällt der Fallback.
- **Sichtbar:** die ~16 Bilder in `KlinikenHero.tsx:9-12`, `UeberUnsPage.tsx:83-85,221,375`,
  `FuerKlinikenPage.tsx:517-522`, `PropEdMedPage.tsx:125` werden einmal heruntergeladen, als WebP
  ins Repo gelegt und lokal eingebunden. **Motive bleiben identisch**, die Seiten sehen aus wie
  heute. Quelle je Bild im Bildnachweis, Herkunft `gekauft` (Unsplash-Lizenz).
- Danach lädt die Seite keine Bilder mehr von einem Fremd-Host. Belegt wird das, nicht behauptet:
  `verify-quiz-flows.mjs` zählt bereits durchgelassene Fremd-Requests (`escaped`).

---

## Dateien

**Danke-Seite:** `src/components/pages/DankePage.tsx` (Neubau) · `src/pages/bewerbung_gesendet.astro`
(nur der Slot bleibt) · `src/layouts/BaseLayout.astro` (FloatingCTA-Ausnahme) ·
`scripts/verify-quiz-flows.mjs` (Textanker + neuer Berufs-Sensor)

**Bilder:** neu `src/data/bildherkunft.ts` · neu `src/pages/bildnachweis.astro` · neu
`scripts/gate-bildherkunft.mjs` · `src/components/shared/ImageVariants.tsx` ·
`src/components/pages/ImpressumPage.tsx` · `src/components/layout/Footer.astro` ·
die Render-Stellen mit rohen `<img>` an KI-Fotos

**Unsplash:** `src/data/jobsData.ts` · `src/components/pages/JobDetailPage.tsx` ·
`src/components/kliniken/KlinikenHero.tsx` · `src/components/pages/{UeberUns,FuerKliniken,PropEdMed}Page.tsx`
· neue Dateien unter `src/assets/`

**Verdrahtung/Doku:** `scripts/vorflug.mjs` · `package.json` · `docs/OFFEN.md` · neues Handoff

## Wiederverwenden statt neu bauen

`AnimatedSection` · `SectionLabel` · `GradientText` · `GradientButton variant="accent"` ·
`PayAsterisk` · die Klassen `persos-gradient-border(-inner)`, `persos-card`, `badge-sky`,
`badge-orange`, `section-surface`, `card-lift` aus `global.css` · `lucide-react`-Icons ·
`ThankYouModal.tsx` als inhaltliche Vorlage (Häkchen-Animation, 1-2-3-Schritte, CTA-Paar) —
es ist bereits der hell gestaltete Danke-Inhalt und wird heute nirgends angezeigt.

## Verifikation

1. **Zuerst rot:** der Berufs-Sensor auf dem unreparierten Stand (10 FGKP/GKKP-Pfade müssen
   fallen), das Bild-Gate ohne `bildherkunft.ts`. Danach beides grün.
2. `node scripts/verify-tracking.mjs` — laut Kopfkommentar Pflicht nach **jeder** Änderung an
   `bewerbung_gesendet.astro`: kein doppeltes `form_submit_success`, `sessionStorage` aufgeräumt,
   `lp_path` und `berufsgruppe` erhalten.
3. `npm run vorflug` — jetzt neun Prüfer, einmal, auf dem Stand der ausgeliefert wird.
4. **Angesehen, nicht behauptet:** Screenshot der Danke-Seite in **allen drei Zuständen**
   (Quiz Pflegekraft, Quiz Einrichtung, Generic) und je einer Seite mit KI-Badge, im Repo unter
   `docs/screenshots/`. Die Seite ist `light only` — ein Dunkel-Screenshot wäre ohne Aussage.
5. Nach dem Deploy nur, was lokal nicht messbar ist: `npm run verify:ads` und
   `node scripts/verify-production.mjs` gegen live — dort feuert die echte Conversion.

## Offen bei dir

- **Die fertige KI-Liste bestätigen**, sobald ich die 17 ungeprüften Bilder angesehen habe.
- `hs_google_click_id` in allen vier HubSpot-Formularen (unverändert offen aus der letzten
  Sitzung — solange es fehlt, ist die Ads-Zuordnung tot).
