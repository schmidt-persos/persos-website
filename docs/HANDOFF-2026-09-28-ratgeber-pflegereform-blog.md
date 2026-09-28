# HANDOFF 28.09.2026 — Ratgeber „Pflegereform 2026“ als edler Blogbeitrag (Prototyp Runde 3), Search-Console-Befund

Worktree **`~/dev/persos-ratgeber`**, Branch **`feat/ratgeber-pflegereform`** (abgezweigt von `feat/pflegefachkraft-berlin`, auf
`origin/main` = `ea1d41d` rebased). **Lokal, kein Upstream, NICHT gepusht, NICHT deployt.** Prototyp-Stand gesichert als Tag
**`prototyp-ratgeber-2026-09-28`**.

## Stand

### Gebaut (Commits `d46e0a2..HEAD`)
- **Ratgeber `/blog/pflegereform-pflegekraefte/` als echter Blogbeitrag** (Owner-Dossier „Umsetzung & QA“ §1–§10):
  Markdown in `src/content/blog/`, gerendert über `src/pages/blog/[slug].astro` → Zweig `presentation: 'editorial'` →
  `src/components/blog/editorial/EditorialArtikel.astro`. In Blog-Übersicht und Sitemap, indexierbar, Canonical www mit `/`,
  BlogPosting (image, author, dateModified) + BreadcrumbList + FAQPage, eigenes `og:image` 1200×630, `og:type=article`.
- **Text 1:1 aus der Owner-Copy** über `docs/ratgeber/copy-zu-artikel.py` (liest `docs/ratgeber/03_Seiten_Copy.md`,
  schreibt die `.md` und `src/data/ratgeber-pflegereform-rahmen.json`). Gegenprobe: jeder Copy-Satz vorhanden, keiner doppelt
  (in beide Richtungen geprüft). Freigegebene Änderungen werden NUR in `AENDERUNGEN` im Skript eingetragen.
- **Gestaltung Runde 3** (Konzept `docs/KONZEPT-2026-09-28-ratgeber-runde3-gestaltung.md`), PERSOS-Handschrift der Pflegefachkraft-Seite:
  edle Karte „Das Wichtigste“ (Verlaufsrand in heller Fassung), Bento „Arbeiten bei PERSOS“ (Wünsche + Dienstplan-Vorschau breit,
  Vergütung, Kontakt, Navy mit Handschrift), Merksatz als Navy-Kachel, Tabellen als Karten mit Icons (Icons aus `PfkIcon.astro`,
  eine Quelle), Bilder (Stock-Band, Nachtdienst KI, Bildkarten, Skyline-Finale), Quellen kompakt mit Aufklapper, Formular im Artikel
  mit „Qualifikation zuerst“ (nur Werte aus `BERUFSGRUPPEN`, Listener in `KarriereBewerbung.tsx`).
- **Abstands-System** `--pe-abschnitt` 112/72 px (gemessen exakt), **0 Striche** an Kästen, Kontrast überall ≥ 4,5 : 1.
- **BaseLayout-Props** `skipIntro`, `hideFloatingCTA`, `ogType`, `articleTimes` (statt Pfadlisten). Alte Blogartikel profitieren:
  `aria-label` an der Breadcrumb, `<time>`, `dateModified`, eigenes og:image, `og:type=article`.
- **Prüfer:** `scripts/gate-blog-semantik.mjs` (SEO-Semantik je Blogbeitrag, rot auf dem alten Prototyp: 18 Verstöße) ·
  `scripts/sicht-ratgeber.mjs` (Aufnahmen + Kontrast, Striche, Abstände, versteckter Text; rot auf dem Stand vor Runde 3).
- **Recherche & Belege:** `docs/ratgeber/RESEARCH-2026-09-28-serp-und-belege.md` (SERP, Semantik-Lücken, Primärquellen selbst geprüft:
  RefE PNOG § 72 Abs. 3g S. 48 + Begründung S. 192 f., Artikel 7 Inkrafttreten 1.1.2027, 7. PflegeArbbV §§ 1, 2, 3, 5, 6,
  § 72 Abs. 3a/3b SGB XI ab 1.9.2022, BMG-Amtsübergabe 29.07.2026), Beleg-Register aller 23 PERSOS-Aussagen.
- **SEO-Checkliste** `docs/ratgeber/SEO-CHECKLISTE-ratgeber.md` (30 Punkte mit Fundstellen, Abnahmekriterium).
- **Freigabeseite** `docs/ratgeber/FREIGABE-2026-09-28-copy.html` (Generator `freigabe-copy.py`): 21 Textänderungen, 4 Fragen an Ben, NEU-Texte.

### Gemessen am Ende (Stand dieses Handoffs)
- `node scripts/gate-blog-semantik.mjs`: Ratgeber **ROT mit genau 5 Punkten, alle hängen an der Text-Freigabe**
  (Meta 142 statt 150–160 Zeichen; „PNOG“/„Tariftreue“ fehlen in Title/H1/ersten 100 Wörtern). Alte Artikel = Altlast (nicht blockierend).
- `node scripts/sicht-ratgeber.mjs <ordner>`: Kontrast 0 Verstöße (18 Stellen auf Verlauf/Foto per Augenschein) · Striche 0 ·
  Abstände 112 (Computer) / 72 (Handy) exakt · versteckter Text 0.
- `npm run vorflug`: siehe Abschnitt „vorflug“ unten (Ergebnis eingetragen).
- Aufnahmen: `docs/screenshots/ratgeber/index.html` (jede Sektion Computer + Handy).

### Offen (in dieser Reihenfolge)
1. **Owner-Freigabe Text** (Freigabeseite): 21 Änderungen (Title „Pflegereform 2026 (PNOG): Tariftreue & Gehalt | PERSOS“, H1, Meta,
   Einleitung, Gehaltsschutz-Klausel, Mindestlohn 2027, neue FAQ …) → in `AENDERUNGEN` eintragen, Skript laufen lassen → Gate grün.
2. **Ben B1–B4:** Vergütung im Gespräch/mit Lara besprechen? · Leistungssatz trennen? · Vergütungsmodell für alle Berufsgruppen? ·
   Lara zuständig + Foto für Artikel freigegeben? (Fallback-Wortlaut steht auf der Freigabeseite.)
3. **Module** (Owner hat sie gewollt, aber erst nach Text): Bühne „Weg des Geldes“ als Grafik über den sichtbaren Absätzen von S04
   (Platzhalter `data-modul="geldweg"` ist im Artikel), Stundenlohn-Check (`data-modul="stundenlohn"`), Gesprächszettel
   (`data-modul="zettel"`, `zettel-angebot`). Bausteine liegen noch in `src/components/ratgeber/` (siehe Tech-Schuld).
4. Fakten am Tag der Veröffentlichung neu prüfen (Kabinett 30.09.!), `pubDate` = echtes Datum, dann Owner-Wort → Push.

## Boot-Manifest (Lesereihenfolge)
1. `/Users/shawn/dev/persos-ratgeber/docs/HANDOFF-2026-09-28-ratgeber-pflegereform-blog.md` (diese Datei)
2. `/Users/shawn/dev/persos-ratgeber/docs/KONZEPT-2026-09-28-ratgeber-runde3-gestaltung.md` (aktuelle Gestaltung, Abstands-System)
3. `/Users/shawn/dev/persos-ratgeber/docs/KONZEPT-2026-09-28-ratgeber-pflegereform.md` (Marketing-/SEO-Konzept, Beleg-Register, Bauplan)
4. `/Users/shawn/dev/persos-ratgeber/docs/ratgeber/FREIGABE-2026-09-28-copy.html` (was auf Owner-Antwort wartet)
5. `/Users/shawn/dev/persos-ratgeber/docs/ratgeber/RESEARCH-2026-09-28-serp-und-belege.md` + `SEO-CHECKLISTE-ratgeber.md`
6. `/Users/shawn/dev/persos-ratgeber/docs/ratgeber/copy-zu-artikel.py` (einziger Weg, den Artikeltext zu ändern)
7. `/Users/shawn/dev/persos-ratgeber/src/components/blog/editorial/EditorialArtikel.astro` + `src/styles/persos-editorial.css`
8. `/Users/shawn/dev/persos-ratgeber/docs/screenshots/ratgeber/index.html` (so sieht es aus)
9. Owner-Material: `~/Downloads/PERSOS_Pflegereform_Masterdossier.html` (Dossier), Copy liegt gesichert in `docs/ratgeber/03_Seiten_Copy.md`

## Neu bauen / prüfen
```bash
cd ~/dev/persos-ratgeber
python3 docs/ratgeber/copy-zu-artikel.py        # Artikel aus der Copy, Gegenprobe (Exit 1 bei fehlendem/doppeltem Satz)
npx astro build
node scripts/gate-blog-semantik.mjs             # SEO-Semantik je Blogbeitrag
nohup npx astro preview --port 4480 > /tmp/rg-preview.log 2>&1 &  echo $! > /tmp/rg-preview.pid   # Port aus der Ausgabe lesen!
node scripts/sicht-ratgeber.mjs /tmp/rg-sicht 4480   # Aufnahmen + Kontrast/Striche/Abstände/versteckter Text
python3 docs/ratgeber/freigabe-copy.py          # Freigabeseite neu erzeugen
p=$(cat /tmp/rg-preview.pid); pkill -P "$p"; kill "$p"   # Vorschau beenden
```
Playwright kommt aus `~/.claude/skills/playwright-skill/node_modules/playwright` (Chromium mit `channel: 'chrome'`, WebKit vorhanden).

## Blocker / offene Owner-Entscheidungen
- **BLOCKER Text:** Freigabe der 21 Änderungen + NEU-Texte (Handschrift „Ohne Lebenslauf. Ohne Anschreiben.“, „Pflege bewegt. Wir auch.“,
  Bühnen-Beschriftungen, Check-/Zettel-Texte, Tabelle „geplant / heute“).
- **BLOCKER PERSOS-Aussagen:** Ben B1–B4 (siehe oben).
- **Deploy-Sperre:** kein Push ohne ausdrückliches Owner-Wort. Push auf `main` = Livegang (Vercel-Git-Integration).
- **Funde live, Owner entscheidet (nicht angefasst):** (a) Datenschutzhinweis im Bewerbungsformular nennt „Persos Personal GmbH“ statt
  „Persos Personal Services GmbH“ (Impressum) — `src/components/karriere/KarriereBewerbung.tsx:308` (Stand Branch), im Build auf 50 Seiten; dazu `LaraSection.tsx:46`, `BjoernSection.tsx:49`; (b) die 3 alten Blogartikel versprechen
  „bis 60 %“, „5.200 €“, „48 Stunden“ und nennen „§ 3 Nr. 31“ statt § 3b EStG (Gate zeigt sie als Altlast).
- **Search Console (Teil B):** Owner liefert Screenshot Property-Menü + Exporte „Leistung“ und „Indexierung → Seiten“ der **www**-Property.
  Befund 28.09.: Website sauber auf www (308, Sitemap 51 × www); alle bisherigen Exporte stammen aus der Property **ohne** www, dort
  fallen die Zahlen seit dem Canonical-Wechsel (06.08.) künstlich ab. Keine Google-API vorschlagen.
- Aus dem Vorgänger weiter offen (Bericht): `ads_kosten_je_conversion_eur`, `absender`/`empfaenger` in `persos-seo/docs/bericht/eingaben.json`.

## Anti-Carryover (NICHT wiederbeleben)
- **Keine eigene Route** `src/pages/blog/pflegereform-pflegekraefte.astro` und keine Texte in `src/data/ratgeber-pflegereform.ts`
  (Prototyp v1, gelöscht): der Artikel läuft nur über die Collection. Owner: „Das ist doch kein Blogbeitrag.“
- **Kein Status-Etikett** („Entwurf, noch nicht beschlossen“), **keine Striche an Kästen**, keine Pills/Badges, keine Riesenziffern,
  keine Stapelkarten, kein senkrechter Strich vor Eyebrows, keine Status-Zeitleiste (war erfunden).
- **Kein Text im Artikel ohne Weg über `copy-zu-artikel.py`**; nie die `.md` von Hand ändern.
- **„Pflegeeinrichtung · dein Arbeitgeber“** ist für Zeitarbeit falsch (Repo: „Persos bleibt dein Arbeitgeber“). Die alte Bühne in
  `src/components/ratgeber/RgGeldweg.astro` trägt noch diese Beschriftung und die unbelegte Station „Versicherte zahlen Beiträge“.
- Kein „60 %“, keine 24 h/24/7/48 h, kein „100 % vertraulich“, keine Gehaltsspannen ohne Quelle, keine Aussagen zur Wirkung der
  Reform auf Leiharbeitskräfte (nicht belegt), kein SPD-Zitat (in der Quelle nicht nachprüfbar).
- Vorgänger-Anti-Carryover gilt weiter (du-Form, keine AÜG-Erwähnung in Unterlagen, Abrechnung nur in der Ben-Anlage, kein trailingSlash global,
  fremde Änderungen im Haupt-Checkout `~/dev/persos` nicht stagen, fremde Server 4461/4390/4374 nicht anfassen).

## Env-Stand
- Worktree hat `node_modules` (APFS-Klon aus `persos-pflegefachkraft`), kein `.env` (HubSpot-Token in `~/dev/persos/.env`).
- Node 25, Python 3, poppler. Playwright über den Skill-Ordner; Chrome-Kanal, WebKit. Kein gcloud.
- Maschine 28.09. 17:04: Load 3,6, CPU 78 % frei, Swap 18,2/19,4 GB belegt, aber `memory_pressure` 36 % frei → Messung als belastbar gewertet.
- Vorschau-Server 4480 aus dieser Sitzung wird am Ende beendet. Fremder Server 4461 (Pflegefachkraft-Sitzung, 2 Tage alt) nicht angefasst.
- Andere Worktrees: `~/dev/persos-seo` (Bericht, `docs/leistungsbericht`), `~/dev/persos-pflegefachkraft` (eigene Funnel-Seite, eigenes Paket).

## Known Gaps / Tech-Schuld
- `src/components/ratgeber/{RgGeldweg.astro,seitwaerts.ts,ratgeber-seite.ts,ratgeber.css}`: Bühnen-Bausteine des Prototyps, **nicht eingehängt**;
  `RgGeldweg.astro` importiert das gelöschte `RgText.astro` und nutzt Scroll-Fortschritt statt Leselinie → vor Einbau auf
  `leselinie.ts` (Absätze bleiben sichtbar) und neue Beschriftungen umbauen, nach `src/components/blog/editorial/` verschieben.
- Sprunglink-Texte im Hero („Was gilt für mein Gehalt?“, „Arbeitsangebot prüfen“) stehen im Layout, nicht im Generator.
- `docs/STATUS.html` fehlt im Projekt weiterhin.
- Lighthouse/CWV noch nicht gemessen.
- Einzelaufnahmen je Sektion zeigen den klebenden Seitenkopf mitten im Bild (Aufnahme-Effekt, nicht Seite).

## Prozess-Learnings
- **Owner-Plan hat Vorrang:** Das Dossier sagte „Markdown + `[slug].astro`“; ich baute eine eigene Landingpage und versteckte die
  Abweichung im Konzept. Jede Abweichung vorab als „ABWEICHUNG“ vorlegen (Memory `owner-plan-hat-vorrang`).
- **Keine Annahme über den Kunden** gilt auch für eigene Beschriftungen („dein Arbeitgeber“).
- **Prüfer zuerst rot:** gate-blog-semantik (18 Verstöße auf dem alten Stand), sicht-ratgeber (Kontrast 1,14, 6 Striche, 0 Abschnitte).
  Die Kontrastmessung fand dabei einen zweiten, unbemerkten Fehler (Formularfelder weiß auf weiß).
- **Messwerkzeug zuerst verdächtigen:** Drei Fehlalarme waren Werkzeugfehler (Verlauf-Hintergrund, Text über Foto, `[ ]` in JSON
  löschte Listen in der Gegenprobe, `<strong>` + Leerzeichen vor Punkt). Jedes Mal im Werkzeug behoben, nicht in der Seite.
- **Eine grün gebliebene Gegenprobe war zu schwach gebaut** (HTML-Block statt Textabsatz verdoppelt) — neu gebaut, dann rot.
- **Markdown in HTML-Blöcken:** `**fett**` wird dort nicht ausgewertet → Generator wandelt selbst in `<strong>`.

## Wiederverwendbare Werkzeuge
- `scripts/gate-blog-semantik.mjs` — SEO-Semantik je Blogbeitrag (für alle Astro-Blogs übertragbar).
- `scripts/sicht-ratgeber.mjs` — Aufnahmen + Kontrast/Striche/Abstände/versteckter Text im Browser.
- `docs/ratgeber/copy-zu-artikel.py` — Owner-Copy → Markdown mit Satz-Gegenprobe; Icons direkt aus `PfkIcon.astro`, KI-Hinweis aus `bildherkunft.ts`.
- `docs/ratgeber/freigabe-copy.py` — Freigabeseite Vorher/Nachher/Beleg mit Antwortblock.

## vorflug (28.09.2026, 17:05, auf dem Stand dieses Handoffs)
`npm run vorflug`: **10 von 11 Prüfern grün** — Typen, Build, SEO (Adressen, Sitemap), Formular-Inventur, Bildherkunft, alle
Formular-Flows (27 von 27 Quiz-Pfaden senden), Deckung, Erster Moment (Ads-LPs), Danke-Seite (3 Zustände), Funnel-Landkarte.
**HubSpot-Felder KONNTE NICHT LAUFEN** (kein `HUBSPOT_TOKEN` im Worktree) → einzeln nachgeholt mit
`set -a; . ~/dev/persos/.env; set +a; npm run gate:hubspot` → **Exit 0, deckungsgleich**, 8/8 Berufsgruppen. Bekannte Warnung:
`hs_google_click_id` fehlt in Form A–D (Owner-Arbeit im HubSpot-Portal, Paket 1).
Nicht in vorflug eingebunden: `gate-blog-semantik.mjs` und `sicht-ratgeber.mjs` (einzeln laufen lassen, Tech-Schuld: in vorflug aufnehmen).
Apex 307/308 nur mit `--live` prüfbar (übersprungen, kein Fehler).
