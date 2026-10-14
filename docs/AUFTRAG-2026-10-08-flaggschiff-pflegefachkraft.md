# KONZEPT — Flaggschiff-Seite „Pflegefachkraft Berlin“: gegengeprüft, verbessert, sicher online

## Context

Owner 08.10.: Fokus nur auf **die Lohn-Änderung des Owners** und **das Online-Schalten der Seite Pflegefachkraft Berlin** (`/pflegekraefte/pflegefachkraft/berlin`).
Die Seite ist die **Flaggschiff-Seite** von Persos. Sie wird gegen jeden SEO-, GEO- und AEO-Punkt geprüft, an die Google-Spam-Updates von August und September 2026 angepasst und bekommt konkrete neue Texte statt Kritik.
PostHog kommt erst, wenn alles online ist. Der Owner reicht danach die Sitemap ein.

Arbeitsplatz: `~/dev/persos-indexierung` (Zweig `feat/indexierung-livegang`, ohne Upstream). Er enthält Bens freigegebene Änderungen, der Build ist grün, live ist unverändert.
Quelle der Seite: Zweig `feat/pflegefachkraft-berlin` (`~/dev/persos-pflegefachkraft`), alle Texte in `src/data/pflegefachkraft-berlin.ts`.

---

## 1. Kritische Prüfung deiner Antworten

| # | Du sagst | Befund | Folge |
|---|---|---|---|
| A1 | „27,75 € ist nicht der echte Stundenlohn, da steht Pflegefachkraft 33,05 €“ | **Widerspruch.** Dein eigener Text nennt 33,05 € einen „**rechnerischen Bruttovergleichswert**“. Das ist laut deinem OTA-Text ausdrücklich „kein tatsächlich ausgezahlter Bruttostundenlohn“ (OTA: 36,66 € Vergleichswert, 33,00 € echter Lohn). Am 02.10. hast du wörtlich gesagt: „Der tatsächlich abgerechnete Bruttostundenlohn beträgt 27,75 €“ (steht so in `src/data/jobsData.ts:519` und `:563`). | **Geklärt (Owner 08.10.: „ich habe beides verwechselt“):** 27,75 € ist der tatsächliche Bruttostundenlohn (bis zu), 33,05 € der rechnerische Vergleichswert. Oben steht groß 33,05 €*, die 27,75 € stehen weiter unten im Aufklapper (Bereich 4b). In den Google-Daten der Stellen GKP und Krankenschwester bleiben die 27,75 € wie freigegeben. Der Vergleichswert kommt nie in Google-Daten. |
| A2 | „Bis zu 60 % über Tariflohn stimmt auch, Sternchen dran“ | Passt rechnerisch: **33,05 € ÷ 1,6 = 20,66 €.** Ist 20,66 € der Tariflohn einer Pflegefachkraft, sind beide Zahlen dieselbe Aussage. | **Entschieden: getrennt lassen.** Die Bühne mit „+60 %“ bleibt, kein Umbau nötig. Hinweis: Andere Persos-Seiten sagen „38 %“ (Inventur 30.09.). Das ist nicht Teil dieser Runde, bleibt aber ein Widerspruch auf der Website. |
| A3 | „[Ben] hat die Pflegefachkraft-Seite gesehen“ | Ich lese „wenn“ als „Ben“. | Blocker entfällt. Die neuen Texte zeige ich dir als Vorher/Nachher. Ob Ben sie noch einmal sehen muss, entscheidest du. |
| A4 | „Prüfe sie gegen jeden SEO-/EO-Parameter“ | Katalog mit **57 Punkten** in Abschnitt 4, je Punkt gemessen oder ausdrücklich „noch zu messen“. | 21 Mängel, 11 noch zu messen, Rest erfüllt. |
| A5 | „Wie garantieren wir, dass die Seite rankt?“ | **Platz 1 kann niemand garantieren**, das entscheidet Google. | Garantieren können wir zwei Dinge: Jeder Punkt, den wir steuern, ist erfüllt und wird **bei jedem Bau automatisch geprüft** (Flaggschiff-Prüfer, rot = kein Livegang). Und wir messen nach 7 und 28 Tagen. |
| A6 | „Disposition rund um die Uhr: ja“ | Bestätigt. | Satz bleibt. Bürozeiten (Mo–Fr 9–17) und Disposition (24/7) stehen künftig getrennt da, damit es nicht widersprüchlich wirkt. |
| A7 | „Was meinst du mit Frage 5 (Altenpflege)?“ | Erklärung: In der FAQ steht „Bei Persos zählen alle [Abschlüsse] gleich“. Das klingt, als würde eine Altenpflegerin genauso auf der Intensivstation eingesetzt wie eine Krankenpflegerin. Das können wir nicht versprechen. | **Keine Entscheidung nötig.** Neuer Satz ohne Versprechen (Wortlaut in Bereich 6). |
| A8 | „3–4 Sätze erster Persos-Alltag haben wir nicht“ | Dann wird nichts erfunden. | Statt Alltag nehmen wir echte, belegbare Fakten: § 4 Pflegeberufegesetz, die vier Schritte, Bezirke, Wunschdienstplan. |
| A9 | „sechstens punktexen“ | Unklar. Ich lese es als: Es gibt kein echtes Teamfoto. | KI-Foto im Hero bleibt (ist gekennzeichnet). Partner-Kliniken nennen wir nicht: Die Logos (Charité, Vivantes …) liegen zwar vor, sind aber laut `bildherkunft.ts:154` „fremde Marke, derzeit nicht eingebunden“. |
| A10 | „Erkläre Punkt 7“ | Siehe **Bereich 7**: Heute führt kein einziger Link zu der neuen Seite. Google findet Seiten vor allem über Links. Wir setzen zwei kleine Hinweise auf die Seite, von `/pflegekraefte/` und von der Stelle „Pflegefachmann/-frau“. | Du hast „ja“ gesagt. Du siehst die zwei Stellen als Vorher/Nachher, bevor es live geht. |
| A11 | „Warum brauchst du die Wortmarke? Ist sie so schlecht?“ | **Gemessen:** Die Datei `persos-logo.webp` ist 300 Bildpunkte breit. Auf der Seite wird sie bis 260 Punkte breit gezeigt. Ein iPhone braucht dafür 520 Bildpunkte, also wirkt sie leicht weich. Die große Datei (1500 px) ist nur das Symbol ohne Schrift. Es ist dasselbe Logo wie auf der ganzen Website heute. | **Kein Material nötig.** Auf dieser Seite zeigen wir das Logo höchstens 150 Punkte breit, dann ist es scharf. Frage gestrichen. |

---

## 2. Expertenauftrag

| | |
|---|---|
| **Aufgabe** | Die Flaggschiff-Seite live-fertig machen: Fakten, Texte, Owner-Lohn, Google-Daten, Links, Leistung — und die SEO-Grundsätze von Persos an die Spam-Updates Aug/Sep 2026 anpassen. |
| **Kontext** | Seite in 5 Runden gebaut, Ben hat sie gesehen, sie steht auf noindex, kein Link führt hin. Der Quellzweig trägt 8 fremde, nie freigegebene Commits (Danke-Seite, Vertrauens-Sektionen). |
| **Ziel** | Die Seite sagt nichts Falsches, klingt wie von Menschen aus der Pflege, erfüllt jeden steuerbaren SEO-/GEO-/AEO-Punkt, trifft keines der Muster, die Google gerade abstraft. Ein automatischer Prüfer hält das dauerhaft fest. |
| **Grenzen** | Push auf `main` = live, nur auf Owner-Wort. Owner-Text ist gesperrt (Pitch Wort für Wort). Vergleichswerte nie in die Google-Daten. Keine Zahl ohne Beleg. Funnel: kein Link führt weg. Unantastbar: `/bewerbung_gesendet`, `form_submit_success`, Form-GUIDs, Arbeitsvertrags-Satz. Keine Gedankenstriche als Satzzeichen, kein „fair“/„wertschätzend“ (PERSOS_STANDARD). |
| **Abnahme** | Flaggschiff-Prüfer grün (vorher auf dem alten Stand rot) · `npm run vorflug` 11/11 · Vorher/Nachher vom Owner abgesegnet · live: 200, indexierbar, in der Sitemap, Formular kommt an · Ladezeit-Werte gemessen. |

**Kopierbarer Prompt** (kommt als `docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md` ins Repo):

```
ORT: ~/dev/persos-indexierung · ZWEIG: feat/indexierung-livegang (ohne Upstream, NIE pushen ohne Owner-Wort)
Zuerst: Skill persos-bauen, dann docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md (dieses Konzept).
AUFGABE: /pflegekraefte/pflegefachkraft/berlin als Flaggschiff live-fertig machen.
1) 17 eigene Commits aus feat/pflegefachkraft-berlin übernehmen (333c08d^..8af3c2a OHNE 9a8874d 813ca38 61a1dc2 beeaa3f).
2) Flaggschiff-Prüfer in scripts/gate-seo.mjs bauen, auf dem übernommenen Stand laufen lassen: MUSS rot sein.
3) Unsichtbares: Google-Daten (nur FAQPage, kein Prozent/Euro), URLs mit /, Hero-Vorladen mit imagesrcset.
4) Sichtbares nach Wortlaut-Tabellen (Bereiche 1–7), Pitch 33,05 € Wort für Wort, Sternchen-Hinweis Variante „vergleichswert“.
5) Vorher/Nachher-Seite (docs/werkzeuge/vorher-nachher/), Owner-Ja abwarten.
6) noindex aus, Sitemap rein, vorflug, Flaggschiff-Prüfer grün, Owner-Wort „hochladen“, live messen.
GRENZEN: Owner-Text gesperrt. Vergleichswerte nie ins Schema. Keine Zahl ohne Beleg. /bewerbung_gesendet byte-gleich zu live.
```

---

## 3. Google-Updates und neue SEO-Grundsätze

| Update | Zeitraum | Google sagt | Beobachter sehen |
|---|---|---|---|
| **September 2026 Spam-Update** | 24.09.–08.10.2026 | „normal spam update“, kein Ziel genannt | Vorlagen-Seiten je Stadt/Beruf mit wenig Unterschied (Doorway), KI-Massentexte |
| **August 2026 Spam-Update** | 18.–21.08.2026 | kein Ziel genannt | keine belastbare Auswertung |
| Core-Updates März + Mai 2026 | 27.03.–08.04. · 21.05.–02.06. | kein Ziel genannt | Sichtbarkeit wandert von Vermittlern und Portalen zu Marken und Fachquellen |

Richtlinien 2026, die uns betreffen: KI-Antworten zu manipulieren ist Spam (15.05.) · FAQ-Sonderergebnisse abgeschafft (07.05.) · JobPosting nur auf Seiten mit **einer** Stelle, `baseSalary` nur echter Lohn · KI-Texte „manually factcheck and review“.
Die Daten stammen aus einer Web-Recherche (Google Search Status Dashboard, Search Central). Die Quellen-Links kommen in die Grundsätze-Datei.

**Neue Grundsätze** (gehen als `docs/SEO-GRUNDSAETZE-2026-10.md` ins Repo und in den Skill `persos-bauen` §3, je mit Prüfer):

| # | Grundsatz | Prüfer |
|---|---|---|
| G1 | Eine Seite je Beruf und Ort nur mit eigenen Fakten. Unterscheidet sie sich nur im Ortsnamen: nicht bauen. | Mensch, vor jeder neuen Seite |
| G2 | Hierarchie Startseite → Pflegekräfte → Beruf → Stelle. Jede Ebene verlinkt die nächste. | Flaggschiff-Prüfer: eingehende Links ≥ 2 |
| G3 | JobPosting nur auf Stellenseiten, eine Stelle je Seite. | `gate-seo`: JobPosting außerhalb `/jobs/` = rot |
| G4 | Im Schema nur echte Zahlen. Vergleichswerte nur sichtbar, mit Fußnote. | `gate-seo`: „%“, „Vergleich“, Owner-Vergleichswerte im JSON-LD = rot |
| G5 | Schema zeigt nur, was sichtbar ist. | Flaggschiff-Prüfer: BreadcrumbList nur mit sichtbaren Brotkrumen |
| G6 | Floskel-Test: Könnte jede Pflegefirma den Satz schreiben, wird er ersetzt. | Flaggschiff-Prüfer: Sperrliste (Abschnitt 6) |
| G7 | Jeder KI-Text wird von einem Menschen geprüft, auch Titel, Schema, Alt-Texte. | Vorher/Nachher mit Owner-Ja |
| G8 | KI-Bilder sichtbar kennzeichnen, nie als echte Mitarbeitende ausgeben. | `gate-bildherkunft` (vorhanden) |
| G9 | Zeitarbeit offen benennen. Wer Persos ist, steht im ersten Absatz. | Flaggschiff-Prüfer: Entitäts-Satz vorhanden |
| G10 | Titelwörter nur mit Beleg aus der Search Console. | Mensch + GSC-Export |
| G11 | Datum nur bei echter Änderung ändern. | `gate-seo`: `datePosted` fest |
| G12 | Keine Tricks für KI-Antworten (keine llms.txt als SEO, keine Bestenlisten, keine gekauften Erwähnungen). | Mensch |
| G13 | Nach jedem Google-Update erst messen (Search Console vorher/nachher, Manuelle Maßnahmen), dann deuten. | Statusseite |

---

## 4. Prüfkatalog: jeder SEO-, GEO- und AEO-Punkt

✓ erfüllt (gemessen am Build vom 07.10.) · ✗ Mangel → Maßnahme · ○ noch zu messen (wann)

| # | Punkt | Stand | Maßnahme |
|---|---|---|---|
| **Crawling und Index** ||||
| 1 | Live-Antwort 200 | ○ nach Livegang | `curl`, Flaggschiff-Prüfer `--live` |
| 2 | Robots-Angabe indexierbar | ✗ noindex (gewollt bis Freigabe) | `noIndex: false` |
| 3 | robots.txt erlaubt | ✓ | — |
| 4 | In der Sitemap | ✗ ausgeschlossen | Ausschluss in `astro.config.mjs` raus |
| 5 | Canonical zeigt auf sich selbst | ✓ mit `/` | — |
| 6 | Eine URL-Schreibweise überall | ✗ Schema ohne `/`, Canonical mit | alle mit `/` |
| 7 | Keine Weiterleitungskette, kein Soft-404 | ○ nach Livegang | jev-seo, Flaggschiff-Prüfer `--live` |
| 8 | Text steht im HTML ohne JavaScript | ✓ ca. 1.840 Wörter | — |
| 9 | Snippet erlaubt (kein `nosnippet`) | ○ | Flaggschiff-Prüfer |
| **Suchabsicht und Inhalt** ||||
| 10 | Haupt-Suchbegriff mit Beleg | ○ | GSC-Export: „Pflegefachkraft Berlin“ vs. „Pflegefachmann Jobs Berlin“ vs. „Stellenangebote“ |
| 11 | Titel ≤ 60 Zeichen, Begriff vorn, Marke hinten | ✓ 52 | nach Punkt 10 ggf. anpassen |
| 12 | Beschreibung ≤ 155, Nutzen + Aufforderung | ✓ 149 | neue Fassung in Bereich 1 |
| 13 | Genau eine H1 mit Suchbegriff | ✓ | — |
| 14 | Zwischenüberschriften tragen Begriffe der Suchenden | ✗ meist Slogans | neue H2 (Bereiche 2–6) |
| 15 | Antwort in den ersten 120 Wörtern | ~ teilweise | Entitäts-Satz (Bereich 2) |
| 16 | Eigene Fakten statt Allgemeinplätze | ✗ Aufgaben = Lehrbuch | § 4 Pflegeberufegesetz (Bereich 5) |
| 17 | Keine Wiederholung | ✗ „ohne Lebenslauf/Anschreiben“ ≈ 10× | auf 3 Stellen kürzen |
| 18 | Lohnangabe nachvollziehbar | ✗ 33,05 € fehlt noch | Pitch + Sternchen-Hinweis (Bereich 1) |
| 19 | Suchbegriffe abgedeckt (Pflegefachfrau/-mann, GKP, Krankenschwester, examinierte Pflegekraft) | ✓ | — |
| 20 | Zeitarbeit offen benannt | ✗ Wort kommt nicht vor | Entitäts-Satz + FAQ (Bereiche 2, 6) |
| **Vertrauen** ||||
| 21 | Firma, Adresse, Telefon sichtbar | ✓ | — |
| 22 | Echte Bewertungen mit Quelle | ✓ Google | — |
| 23 | KI-Bilder gekennzeichnet | ✓ 9 von 9 | — |
| 24 | Aussagen belegt, nichts überzogen | ✗ „Vermittlung“, „zählen alle gleich“ | neue Sätze (Bereich 6) |
| 25 | Impressum, Datenschutz erreichbar | ✓ | — |
| 26 | Bürozeiten und 24/7 widerspruchsfrei | ✗ | getrennt benennen (Bereich 6) |
| **Links und Struktur** ||||
| 27 | Eingehende Links ≥ 2 | ✗ 0 | Bereich 7 |
| 28 | Funnel: nur Pflichtlinks hinaus | ✓ | — |
| 29 | Brotkrumen-Schema nur mit sichtbaren Brotkrumen | ✗ | Schema-Block entfernen |
| 30 | Klare Rolle neben GKP-Stelle und `/pflegekraefte` | ✗ Konkurrenz um dieselbe Suche | Landingpage = Suche „Pflegefachkraft Berlin“; Stelle = Google-Jobs-Kasten; beide verlinken sich |
| **Strukturierte Daten** ||||
| 31 | Organization | ✓ aus BaseLayout | — |
| 32 | JobPosting nur auf Stellenseite | ✗ doppelt (hier und GKP-Stelle) | hier entfernen |
| 33 | Kein Prozent/Vergleichswert im Schema | ✗ „bis zu 60 %“ 2× | entfernen |
| 34 | FAQPage wortgleich mit sichtbarer FAQ | ✓ | bleibt, kein Gewinn versprochen |
| **Bilder** ||||
| 35 | Alt-Texte beschreibend | ✓ | — |
| 36 | Hero-Bild vorgeladen mit passender Größe | ✗ ohne `imagesrcset` | ergänzen |
| 37 | Moderne Formate, mehrere Größen | ✓ webp, 640–2048 | — |
| 38 | Eigenes Vorschaubild für Teilen/KI-Vorschau | ✗ allgemeines Bild | 1200×630-Ausschnitt aus dem Hero |
| 39 | Logo scharf | ✗ 300 px bei bis 260 px Anzeige | höchstens 150 px anzeigen |
| **Leistung (Handy, gedrosselt)** ||||
| 40 | LCP ≤ 2,5 s | ○ Phase 2 | Lighthouse gedrosselt, lokal und live |
| 41 | CLS ≤ 0,1 | ○ Phase 2 | dto. |
| 42 | INP/TBT im grünen Bereich | ○ Phase 2 | dto. |
| 43 | JavaScript beim Laden klein | ✗ 52 KB gzip React (Sternchen-Hinweis lädt sofort) | nur ändern, wenn 40–42 rot sind |
| 44 | Knopf im ersten Bildschirm (4 Telefonhöhen) | ✓ | nach Pitch neu prüfen (Randfall Bereich 1) |
| 45 | Kein seitliches Scrollen | ✓ | — |
| **Barrierefreiheit** ||||
| 46 | Kontrast, Fokus sichtbar, Tastatur | ○ Phase 2 | Prüfer (axe) |
| 47 | Bewegung reduzierbar (`prefers-reduced-motion`) | ○ Phase 2 | Bühnen-Prüfer mit reduzierter Bewegung |
| **GEO / AEO (KI-Antworten)** ||||
| 48 | Wer, was, wo im ersten Absatz (zitierfähig) | ✗ | Entitäts-Satz (Bereich 2) |
| 49 | Frage-Antwort-Paare in Klartext | ✓ 10 Fragen | + 1 Frage zum Vergleichswert |
| 50 | Fakten mit Zahl und Quelle | ~ § 3b EStG, LAGeSo ✓ | + § 4 PflBG, + 33,05 € mit Fußnote |
| 51 | KI-Suchbots zugelassen | ✓ robots.txt erlaubt alle | — |
| 52 | Keine Tricks | ✓ keine llms.txt | — |
| **Lokal** ||||
| 53 | Ort in Titel, H1, Text | ✓ | — |
| 54 | Adresse gleich wie im Google-Unternehmensprofil | ○ Phase 4 | Abgleich live |
| 55 | Bezirke genannt | ✓ 12 | — |
| **Recht und Messung** ||||
| 56 | Lohnangabe mit Erklärung (UWG) | ✗ | Sternchen-Hinweis „Vergleichswert“ (Owner-Text) |
| 57 | Bewerbung zählt genau einmal | ✓ laut `vorflug` | — |

---

## 5. Seitenfluss (bleibt, nur Inhalte ändern sich)

> **Maßgeblich für jeden Text ist das Copy-Deck in Abschnitt 10.** Die Wortlaut-Tabellen in den Bereichen zeigen den Ort; wo sie abweichen, gilt Abschnitt 10.

```
Kopf (Logo, Telefon)                         ← Logo 150 px
Hero ── H1 · NEU Lohn-Pitch 33,05 €* · Knopf ← Bereich 1
Hier kannst du arbeiten (5 Orte)
Das Wichtigste zuerst ── Entitäts-Satz, 4 Karten     ← Bereich 2
Deine Vorteile (Bento)                                ← Bereich 3
Lohn-Bühne +60 % · Paket · Finale                     ← Bereich 4
NEU Aufklapper „Wie setzt sich unsere Vergütung zusammen?“ (27,75 €) ← Bereich 4b
Deine Aufgaben (§ 4 PflBG)                            ← Bereich 5
Einsatzbereiche · Berlin · Bewertungen · Schritte · Voraussetzungen · FAQ · Bewerbung · Schluss ← Bereich 6
                    ▲
/pflegekraefte (Reiter Pflege) ──┐               ← Bereich 7
/jobs/…-gkp (unter dem Lohnblock) ┘
```

---

### Bereich 1 — Hero mit Lohn-Pitch des Owners

**Nutzerfrage:** „Was verdiene ich hier, und wie bewerbe ich mich?“

**Wireframe Computer** (≥ 1024 px, Text links, Foto rechts, wie heute):

```
┌──────────────────────────────────────────────────────────────────────┐
│ ── Pflege-Zeitarbeit in Berlin                 ┌───────────────────┐ │
│ Pflegefachmann &                               │                   │ │
│ Pflegefachfrau:                                │   [Hero-Foto, KI] │ │
│ Jobs in Berlin.                                │  ⏱ Dienste nach   │ │
│                                                │    deinem Wunsch  │ │
│ Bis zu ca. 33,05 €*          ← groß, 40 px     │  ★★★★★ 4,9 von 5  │ │
│ rechnerischer Bruttovergleichswert pro Stunde  │                   │ │
│ Für examinierte Pflegefachkräfte in Berlin     └───────────────────┘ │
│ Außertarifliche Vergütung · steuerfreie Zusatzleistungen ·           │
│ attraktive Zuschläge                                                 │
│ [ Jetzt als Pflegefachkraft bewerben → ]                             │
│ Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.                    │
│ ✓ Ohne Anschreiben ✓ In 2 Minuten ✓ Antwort in 24 Stunden            │
│ ~Pflege bewegt. Wir auch.~  Persos Personal, Berlin-Wilmersdorf      │
└──────────────────────────────────────────────────────────────────────┘
```

**Wireframe Handy** (375 × 553, Foto trägt den Titel, wie heute):

```
┌─────────────────────────┐
│ [Logo 120px]   📞       │
│                         │
│     [Hero-Foto, KI]     │
│ ─ Pflege-Zeitarbeit     │
│ Pflegefachmann &        │
│ Pflegefachfrau:         │
│ Jobs in Berlin.         │
│ Bis zu ca. 33,05 €*     │ ← 30 px, eine Zeile
│ Vergleichswert/Stunde*  │ ← 13 px
│ [Jetzt als Pflegefach-  │
│  kraft bewerben →]      │ ← muss im 1. Bildschirm bleiben
├─────────────────────────┤ (Bildschirmende)
│ Rechnerischer Brutto-   │
│ vergleichswert pro Std. │
│ Für examinierte Pflege- │
│ fachkräfte in Berlin    │
│ Außertarifliche Vergü-  │
│ tung · steuerfreie …    │
│ ★★★★★ 4,9 · Bewertungen │
└─────────────────────────┘
```

**Wortlaut** (Owner-Text gesperrt, Wort für Wort):

| Element | Vorher | Nachher |
|---|---|---|
| Eyebrow | Für examinierte Pflegekräfte in Berlin | Pflege-Zeitarbeit in Berlin *(sonst doppelt mit der Owner-Zeile)* |
| H1 | Pflegefachmann & Pflegefachfrau: Jobs in Berlin. | bleibt |
| Pitch Zahl | — | **Bis zu ca. 33,05 €*** |
| Pitch Unterzeile | — | rechnerischer Bruttovergleichswert pro Stunde |
| Zielgruppe | — | Für examinierte Pflegefachkräfte in Berlin |
| Argumente | — | Außertarifliche Vergütung · steuerfreie Zusatzleistungen · attraktive Zuschläge |
| Lead | Wunschdienstplan, bis zu 60 % über Tariflohn* und jede Minute wird bezahlt. | entfällt (Geld steht jetzt im Pitch; Wunschdienstplan im Chip) |
| Knopf | Jetzt in 2 Minuten bewerben | **Jetzt als Pflegefachkraft bewerben** |
| Mikro | Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben. | bleibt |
| Chip auf Foto | Mehr Zeit für das, was zählt. | Dienste nach deinem Wunschplan |
| Handschrift-Zusatz | Gemeinsam für eine starke Pflege in Berlin. | Persos Personal, Berlin-Wilmersdorf |
| Sternchen-Hinweis (neu, Variante „Vergleichswert“) | — | Owner-Text aus OTA-Fußnote, allgemeiner Teil: „Der rechnerische Bruttovergleichswert berücksichtigt neben der regulären Bruttovergütung zusätzliche steuerfreie bzw. steuerbegünstigte Vergütungsbestandteile und dient der besseren Vergleichbarkeit der Gesamtvergütung. Er stellt keinen tatsächlich ausgezahlten Bruttostundenlohn dar. In dem ausgewiesenen Vergleichswert sind Zuschläge für Nacht-, Sonn- und Feiertagsarbeit sowie das Urlaubs- und Weihnachtsgeld gemäß GVP noch nicht berücksichtigt. Diese zusätzlichen Vergütungsbestandteile können, abhängig von Einsatz, Arbeitszeit und individuellen Voraussetzungen, zusätzlich hinzukommen.“ |
| Meta-Beschreibung | Pflegefachfrau oder Pflegefachmann in Berlin: außertariflich bezahlt, Wunschdienstplan, jede Minute zählt. Bewirb dich in 2 Minuten ohne Anschreiben. | Pflegefachfrau oder Pflegefachmann in Berlin: außertariflich bezahlt, Wunschdienstplan, jede Minute bezahlt. Persos ist dein Arbeitgeber. Bewirb dich in 2 Minuten. *(152 Zeichen, ohne Zahl, weil im Suchergebnis keine Fußnote steht)* |

**Knöpfe:**

| Knopf | Maß | Ruhe | Hover | Gedrückt | Fokus | Ziel |
|---|---|---|---|---|---|---|
| Jetzt als Pflegefachkraft bewerben | 52 px hoch, Radius 16, Innenabstand 28 (wie heute) | Verlauf orange | heller, Pfeil 4 px nach rechts | 1 px tiefer | 2 px Ring | `#bewerbung` |
| Sternchen `*` an 33,05 € | Trefferfläche ≥ 24 × 24 px | hochgestellt, Farbe Akzent | unterstrichen | — | Ring | öffnet Hinweis „Vergleichswert“ |

**Bewegung:** Der Pitch erscheint mit dem übrigen Hero-Text (keine eigene Animation, keine Zählanimation: die Zahl ist das wichtigste Element und muss sofort lesbar sein). Bei `prefers-reduced-motion` wie heute statisch.

**Randfälle:**
- 375 × 553: Knopf muss im ersten Bildschirm bleiben. Deshalb mobil nur Zahl + Kurzzeile auf dem Foto; Zielgruppe und Argumente rutschen unter das Foto. Geprüft mit `pruefen-mobil-und-links.cjs` (4 Telefonhöhen).
- Sternchen vor dem Laden der Seite-Skripte geklickt: Der Hinweis öffnet, sobald das Skript da ist (Ereignis wird gepuffert).
- 320 px Breite: „Bis zu ca. 33,05 €*“ bricht nicht um (`white-space: nowrap`, Schrift 28 px).

**Barrierefreiheit:** Pitch ist Text, kein Bild. Sternchen ist ein `<button>` mit `aria-label="Hinweis zum rechnerischen Bruttovergleichswert"`. Kontrast der Zahl auf dem Foto-Verlauf ≥ 4,5 : 1 (wird gemessen).

**Datei/Signatur:**
- `src/data/pflegefachkraft-berlin.ts`: `HERO.pitch: { zahl: string; unterzeile: string; zielgruppe: string; argumente: string[] }`, `HERO.lead` entfällt, `HERO.ctaPrimaer.text` neu.
- `src/components/pflegefachkraft/PfkHero.astro`: Block `.pfk-hero__pitch` zwischen H1 und Knopf.
- `src/components/shared/PayDisclaimerProvider.tsx`: `open(variante?: 'gesamt' | 'vergleichswert')`; Ereignis `persos:pay-disclaimer` mit `detail.variante`. Standard bleibt `'gesamt'`, alle anderen Seiten unverändert.
- `src/components/pflegefachkraft/PfkText.astro`: neues Zeichen `°` → Sternchen-Knopf mit Variante `vergleichswert` (bisheriges `*` bleibt „gesamt“ für die 60 %).

---

### Bereich 2 — „Das Wichtigste zuerst“ mit Entitäts-Satz

**Nutzerfrage:** „Wer ist Persos, und was bekomme ich?“ Auch die Frage, die KI-Antworten zitieren.

**Wireframe Computer:**

```
┌──────────────────────────────────────────────────────────────┐
│ DAS WICHTIGSTE ZUERST                                        │
│ Alles, was vor deinem Start wichtig ist.                     │
│ Persos Personal ist ein Personaldienstleister für Pflege in  │
│ Berlin. Du bist bei uns angestellt und arbeitest in Berliner │
│ Krankenhäusern, Pflegeheimen und ambulanten Diensten. …      │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│ │€ Vergütung│ │📅 Dienste │ │📍 Einsatz │ │👤 Betreuung│        │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘          │
└──────────────────────────────────────────────────────────────┘
```

**Wireframe Handy:**

```
┌─────────────────────────┐
│ DAS WICHTIGSTE ZUERST   │
│ Alles, was vor deinem   │
│ Start wichtig ist.      │
│ Persos Personal ist …   │
│ ┌─────────────────────┐ │
│ │ € Vergütung          │ │
│ ├─────────────────────┤ │
│ │ 📅 Dienstplanung     │ │
│ └─────────────────────┘ │ (4 Karten untereinander)
└─────────────────────────┘
```

**Wortlaut:**

| Element | Vorher | Nachher |
|---|---|---|
| Unterzeile (Entitäts-Satz, AEO) | Du bist Pflegefachfrau, Pflegefachmann oder examinierte/r Gesundheits- und Krankenpfleger/in? Bei Persos arbeitest du in Berliner Krankenhäusern, Pflegeheimen und ambulanten Diensten. Mit Wunschdienstplan, bis zu 60 % über Tariflohn* inklusive steuerfreier Zuschläge, und jede Minute wird bezahlt. | Persos Personal ist ein Personaldienstleister für Pflege in Berlin. Als Pflegefachfrau, Pflegefachmann oder examinierte/r Gesundheits- und Krankenpfleger/in bist du bei uns angestellt und arbeitest in Berliner Krankenhäusern, Pflegeheimen und ambulanten Diensten. Du bestimmst deine Dienste, verdienst bis zu 60 % über Tariflohn* und jede Minute wird bezahlt. |
| Karte Vergütung | Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge. | bleibt |
| Karte Betreuung | Eine feste Ansprechperson, rund um die Uhr erreichbar. | bleibt (Owner bestätigt 24/7) |

**Knöpfe:** keine in diesem Bereich. Sternchen wie Bereich 1.

**Bewegung:** unverändert (Karten blenden beim Hineinscrollen ein).

**Randfälle:** Entitäts-Satz muss in den ersten 120 Wörtern der Seite stehen (Flaggschiff-Prüfer zählt). Ohne JavaScript sichtbar.

**Barrierefreiheit:** unverändert; Karten sind Liste (`<ul>`).

**Datei/Signatur:** `START.unterzeile`, `START.karten[0].text` in `src/data/pflegefachkraft-berlin.ts`. Keine Komponenten-Änderung.

---

### Bereich 3 — Vorteile (Bento)

**Nutzerfrage:** „Was habe ich davon, bei Persos statt direkt im Krankenhaus zu arbeiten?“

**Wireframe Computer:**

```
┌──────────────────────────────────────────────────────────────┐
│ DEINE VORTEILE                                               │
│ Du planst deine Dienste, verdienst mehr                      │
│ und hast eine feste Ansprechperson.                          │
│ ┌──────────────────────┐ ┌────────────┐ ┌────────────┐       │
│ │ Wunschdienstplan     │ │ Vergütung  │ │ Einsatz    │       │
│ │ Mo Di Mi Do [Fr] …   │ ├────────────┤ ├────────────┤       │
│ └──────────────────────┘ │ Betreuung  │ │ NAVY:      │       │
│                          └────────────┘ │ Jede Minute│       │
│ [ Jetzt bewerben ]  Dauert 2 Minuten.   │ wird bezahlt│      │
└──────────────────────────────────────────────────────────────┘
```

**Wireframe Handy:**

```
┌─────────────────────────┐
│ DEINE VORTEILE          │
│ Du planst deine Dienste,│
│ verdienst mehr und hast │
│ eine feste Ansprech-    │
│ person.                 │
│ [Wunschdienstplan-Karte]│
│ [Vergütung]             │
│ [Einsatz] [Betreuung]   │
│ [NAVY Jede Minute …]    │
│ [Jetzt bewerben]        │
└─────────────────────────┘
```

**Wortlaut:**

| Element | Vorher | Nachher |
|---|---|---|
| Eyebrow | Deine Vorteile bei Persos | Deine Vorteile |
| H2 | Mehr als nur ein Job. / Ein Arbeitsumfeld, das zu dir passt. | Du planst deine Dienste, verdienst mehr und hast eine feste Ansprechperson. |
| Navy-Titel | Jede Minute zählt. | Jede Minute wird bezahlt. |
| Navy-Text | Bezahlt wird ab der ersten Minute, nach TV GVP. Auch die Übergabe. | Ab der ersten Minute nach TV GVP, auch die Übergabe. |
| Navy-Handschrift | Weil du so viel mehr / als ein Dienstplan bist. | entfällt |
| Knopf-Zusatz | Dauert 2 Minuten. Ohne Lebenslauf. | Dauert 2 Minuten. |

**Knöpfe:** „Jetzt bewerben“ unverändert (Maß, Zustände wie Bereich 1, Ziel `#bewerbung`).

**Bewegung:** unverändert (Dienstplan-Animation bleibt). Entfallene Handschrift = eine Animation weniger.

**Randfälle:** Längere H2 bricht auf dem Computer in 2 Zeilen, auf dem Handy in 4 (geprüft per Aufnahme 1440 und 390). Navy-Kachel ohne Handschrift darf nicht leer wirken: Höhe folgt dem Text.

**Barrierefreiheit:** unverändert.

**Datei/Signatur:** `BENTO.eyebrow`, `BENTO.h2: string[]` (eine Zeile), `BENTO.navy.handschrift` entfernt (Komponente `PfkBento.astro` rendert sie nur, wenn vorhanden), `BENTO.cta.zusatz`.

---

### Bereich 4 — Lohn-Bühne (+60 % bleibt) und Finale

**Nutzerfrage:** „Woraus setzt sich mein Gehalt zusammen?“

**Wireframe Computer** (Bühne klebt rechts, Text scrollt links, wie heute):

```
┌──────────────────────────────────────────────────────────────┐
│ DEIN EINKOMMEN                                               │
│ So setzt sich dein Gehalt zusammen.                          │
│ ┌───────────────────────┐   ┌───────────────────────────┐    │
│ │ Das Fundament         │   │      bis zu +60 %         │    │
│ │ Grundlohn TV GVP …    │   │  ▓ Zuschläge (§ 3b EStG)  │    │
│ │ Obendrauf …           │   │  ▓ Außertariflich         │    │
│ │ Steuerfrei …          │   │  ▓ Grundlohn TV GVP       │    │
│ │ Zusammen: bis zu 60 % │   │  Schematische Darstellung │    │
│ │ Dazu kommen 5 Extras  │   └───────────────────────────┘    │
│ └───────────────────────┘                                    │
│        [Logo 150px]  Bewirb dich jetzt.  [Jetzt bewerben]    │
└──────────────────────────────────────────────────────────────┘
```

**Wireframe Handy:**

```
┌─────────────────────────┐
│ DEIN EINKOMMEN          │
│ So setzt sich dein      │
│ Gehalt zusammen.        │
│ ┌─────────────────────┐ │
│ │ Säule klebt oben    │ │
│ │ bis zu +60 %        │ │
│ └─────────────────────┘ │
│ Takt-Text scrollt …     │
│ [Logo 120px]            │
│ Bewirb dich jetzt.      │
│ [Jetzt bewerben]        │
└─────────────────────────┘
```

**Wortlaut:**

| Element | Vorher | Nachher |
|---|---|---|
| H2 | Dein Gehalt. Baustein für Baustein. | So setzt sich dein Gehalt zusammen. |
| Takt „Zusammen“ | Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge. | bleibt |
| Takt „Und dazu“ | Mehr als Gehalt. Fünf Extras, die mit dir unterschreiben. | Dazu kommen fünf Extras. |
| Takt „Deine Bewerbung“ | In 2 Minuten erledigt. Ohne Lebenslauf, ohne Anschreiben. | In 2 Minuten erledigt. |
| Finale-Text | Alles, was du hier gesehen hast, beginnt mit einer Bewerbung von 2 Minuten. Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation. | Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation. |
| Finale-Mikro | Ohne Lebenslauf · Ohne Anschreiben · Antwort in 24 Stunden | Antwort in 24 Stunden |

**Knöpfe:** Finale „Jetzt bewerben“ unverändert.

**Bewegung:** Bühnen-Takte unverändert (−1 bis 6). Kein neuer Takt, also keine Änderung an den Takt-Selektoren in `pfk-verguetung.css`.

**Randfälle:** Logo 150 px (Computer) / 120 px (Handy) statt bis 260 px → scharf auf Retina. Bühnen-Prüfer `aufnehmen-verguetung-takte.cjs` muss weiter grün sein (Finale mittig).

**Barrierefreiheit:** unverändert; Säule bleibt `aria-hidden`, Text trägt die Aussage.

**Datei/Signatur:** `VERGUETUNG.h2`, `VERGUETUNG.takte[3..5].text`, `VERGUETUNG.finale.text|mikro` in den Daten; Logo-Breite in `pfk-verguetung.css` (`.pfk-vb__logo { max-width: 150px }`).

---

### Bereich 4b — Aufklapper „Wie setzt sich unsere Vergütung zusammen?“ (Owner-Vorgabe 08.10.)

**Nutzerfrage:** „Was bekomme ich wirklich ausgezahlt, und was steckt in den 33,05 €?“
**Ort:** direkt nach dem Finale der Lohn-Bühne, vor „Deine Aufgaben“. Damit steht er „weiter unten“, wie der Owner es will, und gleich hinter dem Abschnitt über das Geld. Eigener Anker `#verguetung-details`.
**Rangfolge (Owner):** Der Pitch oben bleibt das Größte. Der Aufklapper ist ruhig: Überschrift in normaler H2-Größe, die 27,75 € erst nach dem Klick und in Fließtextgröße, nie als große Zahl.

**Wireframe Computer — zu (Ausgangszustand):**

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│   Wie setzt sich unsere Vergütung zusammen?                  │ ← H2, 32 px
│   ┌──────────────────────────────┐                           │
│   │  Mehr zur Vergütung      ▾   │                           │ ← Aufklapp-Knopf
│   └──────────────────────────────┘                           │
│                                                              │
└──────────────────────────────────────────────────────────────┘
   max. Breite 720 px, links bündig mit dem übrigen Text
```

**Wireframe Computer — offen:**

```
┌──────────────────────────────────────────────────────────────┐
│   Wie setzt sich unsere Vergütung zusammen?                  │
│   ┌──────────────────────────────┐                           │
│   │  Weniger anzeigen        ▴   │                           │
│   └──────────────────────────────┘                           │
│   Der tatsächliche Bruttostundenlohn kann bei entsprechender │
│   Qualifikation, Berufserfahrung, Zusatzqualifikation und    │
│   Einsatzbereich bis zu 27,75 € pro Stunde betragen.         │
│   Zusätzlich können steuerfreie bzw. steuerbegünstigte       │
│   Leistungen und weitere Vergütungsbestandteile hinzukommen. │
│                                                              │
│   Die Bestandteile                                           │
│   ① Grundlohn nach TV GVP                                    │
│   ② Außertarifliche Bestandteile                             │
│   ③ Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertags-   │
│     dienste (§ 3b EStG)                                      │
│   ④ Urlaubs- und Weihnachtsgeld                              │
│   ⑤ BVG-Abo bei Vollzeit · Betriebliche Altersvorsorge ·     │
│     Kita-Zuschuss möglich                                    │
│                                                              │
│   Was bedeutet „rechnerischer Bruttovergleichswert“?         │
│   Der rechnerische Bruttovergleichswert … kein tatsächlich   │
│   ausgezahlter Bruttostundenlohn … (Owner-Text, s. Wortlaut) │
│                                                              │
│   [ Jetzt als Pflegefachkraft bewerben → ]                   │
└──────────────────────────────────────────────────────────────┘
```

**Wireframe Handy — zu:**

```
┌─────────────────────────┐
│ Wie setzt sich unsere   │
│ Vergütung zusammen?     │ ← H2, 24 px
│ ┌─────────────────────┐ │
│ │ Mehr zur Vergütung ▾│ │ ← volle Breite, 48 px hoch
│ └─────────────────────┘ │
└─────────────────────────┘
```

**Wireframe Handy — offen:**

```
┌─────────────────────────┐
│ Wie setzt sich unsere   │
│ Vergütung zusammen?     │
│ ┌─────────────────────┐ │
│ │ Weniger anzeigen   ▴│ │
│ └─────────────────────┘ │
│ Der tatsächliche Brutto-│
│ stundenlohn kann … bis  │
│ zu 27,75 € pro Stunde   │
│ betragen. Zusätzlich …  │
│ Die Bestandteile        │
│ ① Grundlohn TV GVP      │
│ ② Außertariflich        │
│ ③ Zuschläge § 3b EStG   │
│ ④ Urlaubs-/Weihn.-Geld  │
│ ⑤ BVG · bAV · Kita      │
│ Was bedeutet …?         │
│ [Jetzt als Pflegefach-  │
│  kraft bewerben →]      │
└─────────────────────────┘
```

**Wortlaut:**

| Element | Text | Quelle |
|---|---|---|
| H2 | Wie setzt sich unsere Vergütung zusammen? | Owner 08.10. |
| Knopf zu | Mehr zur Vergütung | Owner 08.10. |
| Knopf offen | Weniger anzeigen | neu |
| Absatz 1 | Der tatsächliche Bruttostundenlohn kann bei entsprechender Qualifikation, Berufserfahrung, Zusatzqualifikation und Einsatzbereich bis zu 27,75 € pro Stunde betragen. Zusätzlich können steuerfreie bzw. steuerbegünstigte Leistungen und weitere Vergütungsbestandteile hinzukommen. | Owner 08.10., Wort für Wort |
| Zwischenzeile | Die Bestandteile | neu |
| ① | Grundlohn nach TV GVP | `VERGUETUNG.bausteine` (Seite) |
| ② | Außertarifliche Bestandteile | dto. |
| ③ | Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste (§ 3b EStG) | dto. + FAQ |
| ④ | Urlaubs- und Weihnachtsgeld | `VERGUETUNG.extras` |
| ⑤ | BVG-Abo bei Vollzeit · Betriebliche Altersvorsorge · Kita-Zuschuss möglich | `VERGUETUNG.extras` |
| Unterüberschrift | Was bedeutet „rechnerischer Bruttovergleichswert“? | neu |
| Absatz 2 | Der rechnerische Bruttovergleichswert berücksichtigt neben der regulären Bruttovergütung zusätzliche steuerfreie bzw. steuerbegünstigte Vergütungsbestandteile und dient der besseren Vergleichbarkeit der Gesamtvergütung. Er stellt keinen tatsächlich ausgezahlten Bruttostundenlohn dar. | Owner-Text (OTA-Fußnote, allgemeiner Teil) |
| Knopf | Jetzt als Pflegefachkraft bewerben | Owner 08.10. |

Keine weiteren Zahlen. Insbesondere keine Rechnung „27,75 € + … = 33,05 €“, solange der Owner sie nicht liefert.

**Knöpfe:**

| Knopf | Maß | Ruhe | Hover | Gedrückt | Fokus | Aus |
|---|---|---|---|---|---|---|
| Mehr zur Vergütung / Weniger anzeigen | Computer 48 px hoch, Breite nach Text + 24 px; Handy volle Breite; Radius 12 | weiß, 1 px Rand Navy 20 %, Text Navy 600 | Rand Navy 40 %, Hintergrund Navy 4 % | 1 px tiefer | 2 px Ring Akzent | — |
| Jetzt als Pflegefachkraft bewerben | wie Hero-Knopf (52 px, Radius 16) | Verlauf orange | heller, Pfeil 4 px | 1 px tiefer | Ring | — |

**Bewegung:** Aufklappen 240 ms, Höhe und Deckkraft (`ease-out`), Pfeil ▾ dreht 180°. Bei `prefers-reduced-motion` ohne Animation. Kein Scroll-Sprung: Die Überschrift bleibt an ihrer Stelle, der Inhalt wächst nach unten.

**Randfälle:**
- **Ohne JavaScript:** natives `<details>`/`<summary>`. Aufklappen geht immer, der Text steht im HTML. Google liest zugeklappten Inhalt mit (für die Suche zählt er).
- **Direktlink** `#verguetung-details` (z. B. aus der FAQ): öffnet den Aufklapper automatisch (`toggle` per kleinem Skript, ohne Skript zeigt der Browser ihn trotzdem an).
- **Google-Daten:** Der Aufklapper hat **kein** Schema. 27,75 € erscheinen nicht im JSON-LD dieser Seite (kein JobPosting hier).
- **Wiederholung:** 27,75 € steht genau einmal auf der Seite (Flaggschiff-Prüfer zählt: = 1).
- **Bühne:** Der Aufklapper liegt nach dem Bühnen-Finale. Die klebende Bühne darf ihn nicht überdecken (Bühnen-Prüfer, Takt 6 Deckkraft 0).

**Barrierefreiheit:** `<summary>` ist per Tastatur bedienbar und wird als aufklappbar angesagt. Bestandteile als `<ol>`. Kontrast Navy auf Weiß ≥ 7 : 1. Fokusring sichtbar.

**Datei/Signatur:**
- `src/data/pflegefachkraft-berlin.ts`: `export const VERGUETUNG_DETAILS = { anker: 'verguetung-details', h2: string, knopfZu: string, knopfOffen: string, absatz: string, bestandteileTitel: string, bestandteile: string[], vergleichTitel: string, vergleichText: string, cta: { text: string; href: '#bewerbung' } } as const;`
- neu `src/components/pflegefachkraft/PfkVerguetungDetails.astro` (rendert `<section id="verguetung-details"><h2/><details><summary/>…</details></section>`), Stil in `pflegefachkraft.css` (`.pfk-vd`).
- `src/pages/pflegekraefte/pflegefachkraft/berlin.astro`: `<PfkVerguetungDetails />` nach `<PfkVerguetung />`.

---

### Bereich 5 — Deine Aufgaben (Fakten statt Lehrbuch)

**Nutzerfrage:** „Was mache ich als Pflegefachkraft, und darf ich das?“

**Wireframe Computer:**

```
┌──────────────────────────────────────────────────────────────┐
│ DEINE AUFGABEN                                               │
│ Deine Aufgaben als Pflegefachkraft                           │
│ Drei Aufgaben sind laut § 4 Pflegeberufegesetz nur dir       │
│ vorbehalten. Planung, Abrechnung und Krankmeldung laufen     │
│ über uns.                                                    │
│ [📋 Bedarf erheben] [🧭 Prozess steuern] [📄 Durchführen] [✓ Qualität] │
└──────────────────────────────────────────────────────────────┘
```

**Wireframe Handy:**

```
┌─────────────────────────┐
│ DEINE AUFGABEN          │
│ Deine Aufgaben als      │
│ Pflegefachkraft         │
│ Drei Aufgaben sind …    │
│ [📋 Bedarf erheben]     │
│ [🧭 Prozess steuern]    │
│ [📄 Durchführen]        │
│ [✓ Qualität sichern]    │
└─────────────────────────┘
```

**Wortlaut:**

| Element | Vorher | Nachher |
|---|---|---|
| H2 | Dein Beruf. Deine Verantwortung. / Unsere Unterstützung. | Deine Aufgaben als Pflegefachkraft |
| Unterzeile | Als Pflegefachkraft steuerst du den Pflegeprozess, von der Einschätzung bis zur Evaluation. Wir sorgen dafür, dass du dich darauf konzentrieren kannst. | Drei Aufgaben sind laut § 4 Pflegeberufegesetz nur Pflegefachkräften vorbehalten. Planung, Abrechnung und Krankmeldung laufen über uns. |
| Karte 1 | Pflegebedarf einschätzen · Du erhebst den individuellen Pflegebedarf. | Pflegebedarf erheben · Du stellst fest, welche Pflege ein Mensch braucht. *(vorbehalten)* |
| Karte 2 | Pflege planen und steuern · Du organisierst und gestaltest den Pflegeprozess. | Pflegeprozess steuern · Du planst, organisierst und passt die Pflege an. *(vorbehalten)* |
| Karte 3 | Durchführen und dokumentieren · Grund- und Behandlungspflege, lückenlos dokumentiert. | bleibt |
| Karte 4 | Qualität sichern · Du evaluierst die Pflege und entwickelst sie weiter. | Qualität sichern · Du prüfst, ob die Pflege wirkt, und entwickelst sie weiter. *(vorbehalten)* |

**Knöpfe:** keine.

**Bewegung:** unverändert. Kleine Marke „vorbehalten“ an Karte 1, 2, 4 ohne eigene Animation.

**Randfälle:** Der Paragraf muss stimmen. § 4 Abs. 2 PflBG: Erhebung des Pflegebedarfs, Organisation/Gestaltung/Steuerung des Pflegeprozesses, Analyse/Evaluation/Sicherung der Qualität. Prüfe ich vor dem Bau an gesetze-im-internet.de.

**Barrierefreiheit:** Marke „vorbehalten“ ist Text, nicht nur Farbe.

**Datei/Signatur:** `AUFGABEN.h2`, `AUFGABEN.unterzeile`, `AUFGABEN.eintraege[].{titel,text,vorbehalten?: boolean}`; `PfkAufgaben.astro` zeigt die Marke bei `vorbehalten`. JobPosting entfällt, deshalb keine Schema-Folge.

---

### Bereich 6 — Einsatz, Berlin, Schritte, Voraussetzungen, FAQ, Bewerbung, Schluss

**Nutzerfrage:** „Wo arbeite ich, was brauche ich, was kostet es, wie schnell geht es?“

**Wireframe Computer** (Abfolge, Layout unverändert):

```
┌──────────────────────────────────────────────────────────────┐
│ Wo du arbeitest: Krankenhaus, Pflegeheim, ambulant, Intensiv │
│ [Krankenhaus][Pflegeheim][Ambulant][Intensiv]                │
│ Du wählst deinen Bezirk.          [Skyline]                  │
│ Bewertungen (echt)                                           │
│ In vier Schritten zum ersten Dienst.  ①②③④                   │
│ Das bringst du mit.  • Ausbildung … • Berufserlaubnis …      │
│ Häufige Fragen … (11 Fragen, aufklappbar)                    │
│ Bewirb dich in 2 Minuten.   [Formular]                       │
│ Noch Fragen? Ruf uns an.  [Jetzt bewerben] 030 208 475 040   │
└──────────────────────────────────────────────────────────────┘
```

**Wireframe Handy:**

```
┌─────────────────────────┐
│ Wo du arbeitest: …      │
│ [Karten untereinander]  │
│ Du wählst deinen Bezirk.│
│ ①②③④ untereinander      │
│ Das bringst du mit.     │
│ ▸ Frage 1 … ▸ Frage 11  │
│ Bewirb dich in 2 Min.   │
│ [Formular]              │
│ Noch Fragen? Ruf uns an.│
│ [Jetzt bewerben] [📞]   │
└─────────────────────────┘
```

**Wortlaut:**

| Element | Vorher | Nachher |
|---|---|---|
| Einsatz H2 | Vielfältige Einsatzbereiche in Berlin und Umgebung. | Wo du arbeitest: Krankenhaus, Pflegeheim, ambulant oder Intensiv. *(„und Umgebung“ ohne Beleg, entfällt)* |
| Einsatz Unterzeile | Ob Krankenhaus, Pflegeheim oder ambulante Pflege: Wir finden gemeinsam den Einsatz, der zu dir passt. | Du sagst uns, welcher Bereich zu dir passt. Wir schlagen dir nur Einsätze vor, die dazu passen. |
| Berlin H2 | Arbeiten, wo Berlin lebt. | Du wählst deinen Bezirk. |
| Schritte H2 | So einfach geht's. | In vier Schritten zum ersten Dienst. |
| Schritte Unterzeile | Vier Schritte bis zu deinem ersten Dienst. Du entscheidest bei jedem davon. | Bei jedem Schritt entscheidest du. |
| Voraussetzungen Handschrift | Dein Wissen / macht den Unterschied. | entfällt |
| FAQ Abschlüsse (Antwort, Schluss) | … bleiben voll gültig. Bei Persos zählen alle gleich. | … bleiben voll gültig. Mit jedem dieser Abschlüsse kannst du dich bei Persos bewerben. Wo du eingesetzt wirst, besprechen wir im Gespräch. |
| FAQ Kosten (Frage) | Kostet mich die Vermittlung etwas? | Kostet mich das etwas? |
| FAQ Kosten (Antwort) | Nein. Für dich ist alles kostenlos. Wir werden von den Einrichtungen bezahlt. | Nein. Du zahlst nichts. Persos wird von den Einrichtungen bezahlt, in denen du arbeitest. |
| FAQ Anstellung (Antwort, Zusatz) | … Persos bleibt dein Arbeitgeber, auch wenn du in verschiedenen Einrichtungen arbeitest. | … Persos bleibt dein Arbeitgeber, auch wenn du in verschiedenen Einrichtungen arbeitest. Das nennt man Arbeitnehmerüberlassung oder Zeitarbeit. |
| FAQ Lohn (Antwort) | Du bekommst bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge. … | bleibt |
| FAQ neu | — | **Was bedeutet „rechnerischer Bruttovergleichswert“?** · Er zeigt, was deine Vergütung im Vergleich wert ist, wenn man steuerfreie Bestandteile in Brutto umrechnet. Er ist kein ausgezahlter Stundenlohn. Wie sich deine Vergütung zusammensetzt, steht im Abschnitt „Wie setzt sich unsere Vergütung zusammen?“ (Sprung zu #verguetung-details). *(Owner sieht es in der Vorher/Nachher-Seite)* |
| FAQ Erreichbarkeit (Zusatz zur Krankmeldungs-Frage) | — | „Unser Büro ist Mo–Fr von 9 bis 17 Uhr besetzt, die Disposition erreichst du rund um die Uhr.“ |
| Bewerbung H2 | Dein nächster Schritt wartet. / Bewirb dich in 2 Minuten. | Bewirb dich in 2 Minuten. |
| Schluss H2 | Gemeinsam für eine starke Pflege. / Werde Teil von Persos. | Noch Fragen? Ruf uns an oder bewirb dich direkt. |
| Schluss Handschrift | Pflege bewegt. / Wir auch. | entfällt (steht schon im Hero) |

**Knöpfe:** „Wunschbezirk angeben“, „Schritt 1 starten: jetzt bewerben“, Schluss „Jetzt bewerben“, Telefon: unverändert (Maße, Zustände wie Bereich 1).

**Bewegung:** unverändert. Zwei Handschrift-Animationen entfallen.

**Randfälle:** FAQ-Schema folgt automatisch der sichtbaren FAQ (eine Quelle). 11 statt 10 Fragen. Das Sternchen `°` im FAQ-Schema wird wie `*` entfernt (`ohneStern` erweitert). Die Lohn-Antwort im Schema enthält **keinen** Prozent- und keinen Euro-Wert (eigene `schemaAntwort` für diese Frage).

**Barrierefreiheit:** FAQ bleibt `<details>`/`<summary>` (Tastatur, Bildschirmleser).

**Datei/Signatur:** `EINSATZ`, `BERLIN`, `SCHRITTE`, `VORAUSSETZUNGEN.handschrift` (entfernt), `FAQ.eintraege[]` mit optionalem `schemaAntwort?: string`, `BEWERBUNG.h2`, `SCHLUSS.h2|handschrift` in `src/data/pflegefachkraft-berlin.ts`. `strukturierteDaten(): object[]` gibt nur noch `[faqPage]` zurück.

---

### Bereich 7 — Zwei Wege zur neuen Seite (Punkt 7, erklärt)

**Nutzerfrage (Google und Besucher):** „Wo finde ich die ausführliche Seite zur Pflegefachkraft?“
**Warum:** Heute zeigt kein einziger Link auf die Seite. Google stuft Seiten ohne Links als unwichtig ein und findet sie nur über die Sitemap. Zwei Links aus bestehenden, starken Seiten geben ihr Gewicht und machen die Ordnung klar: Pflegekräfte → Pflegefachkraft (Landingpage) → Stelle.

**Wireframe Computer** — `/pflegekraefte/`, Reiter „Pflege“, als erster Eintrag der Liste:

```
┌──────────────────────────────────────────────────────────────┐
│ [Pflege] [Fachweiterbildung] [Rettungsdienst] …              │
│ ┌──────────────────────────────────────────────────────────┐ │
│ │ ★ Alles zur Arbeit als Pflegefachkraft in Berlin      → │ │ ← NEU, hervorgehoben
│ │   Lohn, Dienste, Einsatzorte, Bewerbung in 2 Minuten     │ │
│ └──────────────────────────────────────────────────────────┘ │
│ [Bild] Pflegefachmann/-frau                              →   │
│ [Bild] Gesundheits- & Krankenpfleger/in (GKP)            →   │
└──────────────────────────────────────────────────────────────┘
```

**Wireframe Handy** — `/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/`, direkt unter dem Lohnblock:

```
┌─────────────────────────┐
│ GKP (m/w/d)  [Hero]     │
│ [Lohnblock]             │
│ ┌─────────────────────┐ │
│ │ Mehr zur Arbeit als │ │ ← NEU
│ │ Pflegefachkraft in  │ │
│ │ Berlin            → │ │
│ └─────────────────────┘ │
│ Aufgaben …              │
└─────────────────────────┘
```

(Gleiches Kärtchen auf dem Computer an derselben Stelle; Reiter-Eintrag auf dem Handy als erster Listeneintrag.)

**Wortlaut:**

| Ort | Text |
|---|---|
| `/pflegekraefte/` Reiter Pflege | **Alles zur Arbeit als Pflegefachkraft in Berlin** · Lohn, Dienste, Einsatzorte, Bewerbung in 2 Minuten |
| GKP-Stelle | **Mehr zur Arbeit als Pflegefachkraft in Berlin** |

**Knöpfe:**

| Knopf | Maß | Ruhe | Hover | Fokus | Ziel |
|---|---|---|---|---|---|
| Reiter-Eintrag | wie die Job-Einträge darunter (Höhe 80 px), Rand Akzent | weiß, Rand sky | Schatten wie Job-Einträge | Ring | `/pflegekraefte/pflegefachkraft/berlin/` |
| Kärtchen GKP | volle Breite, 64 px, Radius 12 | hellblau | dunkler | Ring | dasselbe |

**Bewegung:** wie die Nachbarn (Reiter: `persos-reveal-line`), keine eigene.

**Randfälle:** Der Reiter-Inhalt steht im HTML auch zugeklappt (`hidden`, Skill-Regel „Menüs immer rendern“). Link mit `/` am Ende. Nur auf der GKP-Stelle, nicht auf allen 33 (sonst Vorlagen-Muster).

**Barrierefreiheit:** echte `<a href>`, Text sagt das Ziel, Pfeil `aria-hidden`.

**Datei/Signatur:**
- `src/components/fachkraefte/BerufsgruppenTabs.tsx`: optionaler `hinweis?: { href: string; titel: string; text: string }` je Kategorie, gesetzt nur für Pflege.
- `src/data/jobsData.ts`: optionales Feld `landingpage?: { href: string; text: string }` nur am GKP-Eintrag; `src/components/pages/JobDetailPage.tsx` rendert es unter `<VerguetungBlock />`.

---

## 6. Flaggschiff-Prüfer (die „Garantie“)

Erweitert den vorhandenen `scripts/gate-seo.mjs` (keine neue Werkzeugkette). Er prüft alle automatisierbaren Punkte aus Abschnitt 4 für diese eine Seite. Er läuft in `npm run vorflug` mit. Rot = kein Livegang.

```js
// scripts/gate-seo.mjs
const FLAGGSCHIFF = ['/pflegekraefte/pflegefachkraft/berlin/'];
const FLOSKELN = ['Mehr als nur ein Job', 'was zählt', 'macht den Unterschied', 'Pflege bewegt. Wir auch',
  'Arbeiten, wo Berlin lebt', 'Baustein für Baustein', 'die mit dir unterschreiben', 'starke Pflege'];
/** @returns {{punkt:number, ok:boolean, wert:string}[]} */
function pruefeFlaggschiff(html, pfad, { sitemap, eingehend }) { /* Punkte 2,4,6,9,13,15,17,20,27,29,32,33,36,39,48 */ }
```

Prüfregeln (Auszug): indexierbar · in der Sitemap · alle URLs mit `/` · kein `nosnippet` · genau 1 H1 · Entitäts-Satz („Persos Personal ist“) in den ersten 120 Wörtern · „Ohne Lebenslauf“ höchstens 3× · „Zeitarbeit“ oder „Arbeitnehmerüberlassung“ kommt vor · eingehende Links ≥ 2 · kein BreadcrumbList · kein JobPosting · im JSON-LD kein „%“, kein „33,05“, kein „36,66“ · Hero-Vorladen mit `imagesrcset` · Logo-Anzeige ≤ 150 px · „27,75 €“ genau 1× und nur im Aufklapper · Aufklapper `#verguetung-details` vorhanden · 0 Treffer der Floskel-Liste.

**Gegenprobe (Regel „erst rot auf dem gemeldeten Stand“):** Der Prüfer läuft zuerst auf dem übernommenen, unveränderten Stand und **muss dort rot** sein (erwartet: noindex, Sitemap, Schema, Floskeln, Links). Danach auf dem neuen Stand grün. Zweite Gegenprobe mit anderem Mechanismus: Floskel künstlich zurücksetzen → muss rot werden.

---

## 7. Daten

| Datei | Änderung |
|---|---|
| `src/data/pflegefachkraft-berlin.ts` | `HERO.pitch` neu, `VERGUETUNG_DETAILS` neu (Bereich 4b), `HERO.lead` entfällt, Texte laut Bereichen 1–6, `FAQ.eintraege[].schemaAntwort?`, `AUFGABEN.eintraege[].vorbehalten?`, `SEITE.noIndex = false`, `strukturierteDaten()` → nur FAQPage |
| `src/data/jobsData.ts` | `landingpage?` am GKP-Eintrag. `gehalt` 27,75 € an GKP und Krankenschwester bleibt unverändert (Owner 08.10. bestätigt) |
| `src/components/shared/PayDisclaimerProvider.tsx` | Variante `vergleichswert` (Text = Owner-Fußnote OTA, allgemeiner Teil) |
| `astro.config.mjs` | Sitemap-Ausschluss für `/pflegekraefte/pflegefachkraft` raus |
| `docs/AUFTRAG-…`, `docs/SEO-GRUNDSAETZE-2026-10.md`, Skill `persos-bauen` §3 | neu / erweitert |

---

## 8. Phasen (je Phase ein Halt; Unsichtbares beginne ich sofort nach Freigabe)

| Phase | Was | Braucht Owner? | Checkpoint |
|---|---|---|---|
| **0** | Entscheidungsseite bauen und öffnen (`docs/ZEIGEN-2026-10-08-entscheidungen.html`, Vorlage der ZEIGEN-Seiten). Auftrag + Grundsätze ins Repo. | nein | Seite offen in Chrome |
| **1** | Bens Änderungen: `vorflug`, dann **Halt „hochladen“**. | **ja** | `gate-seo --live` grün |
| **2** | Seite herüberholen (17 Commits), Flaggschiff-Prüfer bauen, **rot** auf altem Stand. Unsichtbare Korrekturen (Schema, URLs, Vorladen). Ladezeit + Barrierefreiheit messen (Punkte 40–42, 46–47). | nein | Prüfer rot → nach Korrektur nur noch die sichtbaren Punkte rot |
| **3** | Sichtbares nach Bereichen 1–7 bauen. Vorher/Nachher-Seite (Computer + Handy, hell/dunkel) mit `docs/werkzeuge/vorher-nachher/`. **Halt: Owner-Ja.** | **ja** | Flaggschiff-Prüfer grün, Bühnen- und Link-Prüfer grün |
| **4** | noindex aus, Sitemap rein, `vorflug`. **Halt „hochladen“.** Live messen: 200, indexierbar, Sitemap, Formular, Ladezeit live, Adresse wie Google-Profil. | **ja** | Flaggschiff-Prüfer `--live` grün |
| **5** | Owner reicht Sitemap ein + Prüfung der neuen Seite. jev-seo einmal von außen (Scratchpad, ohne Schlüssel). Grundsätze in Skill, Statusseite neu. | **ja** (Search Console) | Befunde von jev-seo einzeln bewertet |
| danach | PostHog (eigener Plan, Bauweise Immo Homies) | — | — |

---

## 9. Owner-Entscheidungen

**Entschieden 08.10. (Owner-Antworten):**
- **Lohn-Rangfolge nach Owner:** 1. Aufmerksamkeit: 33,05 € groß im Hero · 2. Einordnung: „rechnerischer Bruttovergleichswert“ · 3. Transparenz: Sternchen erklärt die Berechnung · 4. Vollständige Information: 27,75 € und die Vergütungsstruktur weiter unten im Aufklapper (Bereich 4b). Die 27,75 € werden nicht versteckt, bekommen aber nicht dieselbe Größe wie der Pitch und stehen sonst nirgends im Text.
- **27,75 € ist der tatsächliche Bruttostundenlohn (bis zu).** In den Google-Daten der Stellen GKP und Krankenschwester bleibt er, wie von Ben freigegeben. Auf der Seite Pflegefachkraft gibt es keine Lohnangabe in den Google-Daten (kein JobPosting, T3).
- **60 % und 33,05 € getrennt lassen.** „Bis zu 60 % über Tariflohn*“ bleibt, wo es heute steht.
- **Ben sieht Vorher/Nachher** vor dem Livegang.

**Offen, kommt auf die Entscheidungsseite:**

| # | Was | blockiert |
|---|---|---|
| **E6** | Wort „hochladen“ für Phase 1 (Bens Paket) und Phase 4 (Seite Pflegefachkraft) | Phase 1, 4 |
| **E7** | Search-Console-Zugang zur www-Property | Phase 5 |

## 10. Copy-Grill und Copy-Deck v2 (maßgeblich)

Methode: Skill `copy-editing` (sieben Durchgänge: Klarheit · Ton · „Na und?“ · Beleg · Konkretheit · Gefühl · Null Risiko) plus Expertenrunde.
Grundlage: alle Texte aus `src/data/pflegefachkraft-berlin.ts`, Regeln aus `PERSOS_STANDARD.md` Teil 6 (keine Gedankenstriche, kein „fair“, Du-Form, „inkl. steuerfreier Zuschläge“ bei 60 %, Tonalität „provokativ im Hero, warm und konkret“) und die **Sprache der echten Google-Bewertungen** (`src/data/reviews.json`):
„gehen auf meine Wünsche wirklich ein“ · „du hast immer einen Ansprechpartner“ · „immer erreichbar“ · „besorgen immer gute und viele Dienste“ · „Bezahlung stimmt auch“ · „mehr Zeit für meine Familie“ · „Flexibilität“.

### 10.1 Expertenrunde (vorher → nach Copy-Deck v2)

| Prüfer | vorher | nachher | Kernkritik |
|---|---|---|---|
| Conversion-Texter | 5 | 8 | Hero verkauft nur Geld. Der größte Schmerz von Pflegekräften (aus dem Frei einspringen) steht erst in der FAQ. 5 verschiedene Knopf-Texte. |
| UX-Texterin | 6 | 8 | Zu lang durch Wiederholung („ohne Lebenslauf“ ≈ 10×). Überschriften sagen nichts, man muss den Fließtext lesen. |
| Zielgruppe: examinierte Pflegefachkraft, 34, Station, müde | 5 | 8 | „Mehr als nur ein Job“ liest sie auf jeder Seite. Sie fragt: Muss ich einspringen? Wechsle ich ständig das Haus? Was kriege ich wirklich? Erfährt mein Chef davon? |
| Markenstratege | 6 | 8 | Persos hat drei echte Unterschiede (PERSOS_STANDARD 6.3: jede Minute bezahlt, kein ungeplantes Einspringen, steuerfreie Zuschläge). Nur einer steht prominent. |

### 10.2 Was die Bewerbung heute bremst (nach Wirkung sortiert)

| # | Bremse | Wo | Was es kostet | Lösung im Deck |
|---|---|---|---|---|
| K1 | Der stärkste Grund zu wechseln fehlt oben: **kein Einspringen aus dem Frei**. | Hero, Bento | Die Leserin sieht nur „Geld“ und vergleicht mit anderen Zeitarbeitsfirmen, die auch „mehr Geld“ sagen. | Hero-Häkchen, Foto-Chip, Bento-Überschrift |
| K2 | **Fünf verschiedene Knopf-Texte** („Jetzt in 2 Minuten bewerben“, „Jetzt bewerben“, „Schritt 1 starten: jetzt bewerben“, …). | ganze Seite | Jeder neue Wortlaut lässt kurz zweifeln, ob es derselbe Schritt ist. | Hauptknopf überall: **„Jetzt als Pflegefachkraft bewerben“** (Owner). Nur „Wunschbezirk angeben“ bleibt als Zusatz. |
| K3 | **Zeitarbeit wird nie genannt.** Wer es im Gespräch erfährt, fühlt sich getäuscht und springt ab. | ganze Seite | Abbruch nach dem Anruf, schlechte Bewertungen | Eyebrow + Entitäts-Satz + FAQ, ehrlich und mit Nutzen |
| K4 | **Zwei Bewertungen von Einrichtungen**, darunter eine mit 1 Stern über einen Pflegehelfer, stehen in der Liste für Pflegekräfte. | Bewertungen | Falsche Zielgruppe, Zweifel | Die ersten 3 sichtbaren sind Stimmen von Pflegekräften. Alle 10 bleiben erreichbar, die Durchschnittsnote bleibt unverändert. |
| K5 | **Kein Mengenbeleg.** Die Website sagt an 5 Stellen „200+ Einrichtungen“, diese Seite nie. | Netzwerk-Leiste | „Kriege ich überhaupt genug Dienste?“ bleibt offen | Leiste: „200+ Einrichtungen in Berlin“ |
| K6 | **Wiederholung** macht die Seite lang. | überall | Leser scrollt quer, verpasst Formular | „Ohne Lebenslauf“ 3×, „Wohnortnah“ 1×, „Jede Minute“ 2× |
| K7 | **Angst vor ständigem Wechsel** („jede Woche ein anderes Haus“) wird nur in der FAQ beantwortet. | Einsatz | Abbruch bei Wechsel-Muffeln | Einsatz-Unterzeile: festes Team über Monate möglich |
| K8 | Zwei „bis zu“-Zahlen (33,05 €, 60 %) wirken auf Skeptiker wie Werbung. | Hero, Bühne | Misstrauen | Gesperrt (Owner). Abgefedert durch Sternchen und Aufklapper mit dem echten Lohn (Bereich 4b). |
| K9 | Floskel-Überschriften zwingen zum Lesen des Fließtexts. | H2 überall | Wer nur Überschriften liest (die meisten am Handy), erfährt nichts | Jede H2 ist eine Aussage |
| K10 | Nach dem Klick ist unklar, was passiert („Wir melden uns“). | Bewerbung | Zögern vor dem Absenden | „Wir rufen dich innerhalb von 24 Stunden an.“ |

### 10.3 Copy-Deck v2 — jeder Text an seinem Platz

🔒 = Owner-Text, gesperrt · ✎ = geändert · = = bleibt · ⚑ = braucht dein Ja (neue Aussage)

**Kopf und Suche**

| Feld | Text |
|---|---|
| Titel = | Pflegefachmann & Pflegefachfrau Jobs Berlin \| PERSOS *(nach GSC-Abgleich, Punkt 10)* |
| Meta ✎ | Pflegefachfrau oder Pflegefachmann in Berlin: außertariflich bezahlt, Wunschdienstplan, kein Einspringen ohne dein Ja. Bewirb dich in 2 Minuten. *(144 Zeichen)* |

**Hero**

| Feld | Text |
|---|---|
| Eyebrow ✎ | Pflege-Zeitarbeit in Berlin |
| H1 = | Pflegefachmann & Pflegefachfrau: Jobs in Berlin. |
| Pitch 🔒 | **Bis zu ca. 33,05 €*** · rechnerischer Bruttovergleichswert pro Stunde · Für examinierte Pflegefachkräfte in Berlin · Außertarifliche Vergütung · steuerfreie Zusatzleistungen · attraktive Zuschläge |
| Knopf 🔒 | Jetzt als Pflegefachkraft bewerben |
| Mikro = | Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben. |
| Häkchen ✎ (Computer) | Kein Einspringen ohne dein Ja · Jede Minute bezahlt · Antwort in 24 Stunden *(vorher: Ohne Anschreiben · Ohne Lebenslauf · In 2 Minuten · Antwort in 24 Stunden; drei davon standen schon in der Mikrozeile)* |
| Foto-Chip ✎ | Dienste nach deinem Wunschplan |
| Handschrift = | Pflege bewegt. Wir auch. *(aus deinem Mockup, bleibt einmal)* |
| Zusatz ✎ | Persos Personal, Berlin-Wilmersdorf |

**Leiste „Hier kannst du arbeiten“**

| Feld | Text |
|---|---|
| Label ✎ ⚑ | 200+ Einrichtungen in Berlin *(Beleg: dieselbe Zahl steht live auf `/pflegekraefte`, im Quiz und auf der Berlin-Seite)* |
| Einträge = | Krankenhäuser · Pflegeheime · Ambulante Dienste · Intensivpflege · Reha-Kliniken |

**Das Wichtigste zuerst**

| Feld | Text |
|---|---|
| Eyebrow = | Das Wichtigste zuerst |
| H2 ✎ | So arbeitest du bei Persos. |
| Absatz ✎ | Persos Personal ist ein Personaldienstleister für Pflege in Berlin. Als Pflegefachfrau, Pflegefachmann oder examinierte/r Gesundheits- und Krankenpfleger/in bist du bei uns angestellt und arbeitest in Krankenhäusern, Pflegeheimen und ambulanten Diensten. Du bestimmst deine Dienste, verdienst bis zu 60 % über Tariflohn* und jede Minute wird bezahlt. |
| Karte 1 = | **Vergütung** · Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge. |
| Karte 2 ✎ | **Wunschdienstplan** · Du sagst, wann du arbeitest. Kein Einspringen ohne dein Ja. |
| Karte 3 ✎ | **Einsatzorte** · Krankenhaus, Pflegeheim, ambulant oder Intensiv, möglichst nah an deinem Zuhause. |
| Karte 4 ✎ | **Feste Ansprechperson** · Für alles, was deinen Einsatz betrifft. Die Disposition erreichst du rund um die Uhr. |

**Vorteile (Bento)**

| Feld | Text |
|---|---|
| Eyebrow ✎ | Deine Vorteile |
| H2 ✎ | Dein freier Tag bleibt frei. / Deine Dienste planst du selbst. |
| Dienstplan-Titel ✎ | Dein Wunschdienstplan |
| Dienstplan-Text = | Früh, Spät oder Nacht, Wochentage oder Wochenende, Vollzeit oder Teilzeit. Was nicht in deinem Wunschdienstplan steht, wird nicht von dir erwartet. |
| Karte Vergütung = | Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge für Nacht-, Sonn- und Feiertagsdienste. |
| Karte Einsatz ✎ | Krankenhaus, Pflegeheim, ambulante Pflege oder Intensivpflege. Wohnortnahe Einsätze haben Vorrang. *(einziges Vorkommen)* |
| Karte Betreuung = | Eine feste Ansprechperson für alles, von der Einsatzplanung bis zur Krankmeldung. Du meldest dich bei uns, nicht bei der Einrichtung. |
| Navy ✎ | **Jede Minute wird bezahlt.** · Ab der ersten Minute nach TV GVP, auch die Übergabe. *(Handschrift entfällt)* |
| Knopf ✎ | Jetzt als Pflegefachkraft bewerben · Dauert 2 Minuten. |

**Lohn-Bühne**

| Feld | Text |
|---|---|
| Eyebrow = | Dein Einkommen |
| H2 ✎ | So setzt sich dein Gehalt zusammen. |
| Unterzeile = | Dein Gehalt setzt sich aus drei Bausteinen zusammen. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Berufserfahrung ab. |
| Takte 0–3 = | wie heute (Fundament · Obendrauf · Steuerfrei · Zusammen: bis zu 60 %) |
| Takt 4 ✎ | Dazu kommen fünf Extras. |
| Takt 5 ✎ | In 2 Minuten erledigt. |
| Finale ✎ | **Bewirb dich jetzt.** · Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation. So weißt du vorher, was du verdienst. · Antwort in 24 Stunden · [Jetzt als Pflegefachkraft bewerben] |

**Aufklapper Vergütung (Bereich 4b)** — Wortlaut dort, unverändert (🔒 Owner-Satz mit 27,75 €).

**Aufgaben**

| Feld | Text |
|---|---|
| Eyebrow = | Deine Aufgaben |
| H2 ✎ | Deine Aufgaben als Pflegefachkraft |
| Absatz ✎ | Drei Aufgaben sind laut § 4 Pflegeberufegesetz nur Pflegefachkräften vorbehalten. Planung, Abrechnung und Krankmeldung laufen über uns. |
| Karten ✎ | Pflegebedarf erheben (vorbehalten) · Pflegeprozess steuern (vorbehalten) · Durchführen und dokumentieren · Qualität sichern (vorbehalten) — Texte wie Bereich 5 |

**Einsatzbereiche, Berlin, Bewertungen**

| Feld | Text |
|---|---|
| Einsatz H2 ✎ | Wo du arbeitest: Krankenhaus, Pflegeheim, ambulant oder Intensiv. |
| Einsatz Absatz ✎ | Du sagst uns, welcher Bereich zu dir passt. Wechselnde Einsätze oder ein festes Team über Monate: Du entscheidest. *(Beleg: FAQ „Dauereinsätze über mehrere Monate möglich“)* |
| Berlin H2 ✎ | Du wählst deinen Bezirk. |
| Berlin Text ✎ | Sag uns, in welchem Bezirk du arbeiten möchtest und wo lieber nicht. |
| Berlin Knopf = | Wunschbezirk angeben |
| Bewertungen = | Echte Erfahrungen · Das sagen Pflegekräfte über Persos. |
| Reihenfolge ✎ | Sichtbar zuerst: „Top Team … besorgen immer gute und viele Dienste … mehr Zeit für meine Familie“ · „… man geht auf deine Wünsche ein, du hast immer einen Ansprechpartner … LG Peter“ · „Ich mag die Flexibilität …“. Die zwei Bewertungen von Einrichtungen stehen am Ende der aufklappbaren Liste. |

**Schritte, Voraussetzungen**

| Feld | Text |
|---|---|
| Schritte H2 ✎ | In vier Schritten zum ersten Dienst. |
| Schritte Absatz ✎ | Bei jedem Schritt entscheidest du. |
| Schritt 1–4 = | Bewerbung · Persönliches Gespräch · Passender Einsatz · Dein Start (Texte wie heute) |
| Schritte Knopf ✎ | Jetzt als Pflegefachkraft bewerben |
| Voraussetzungen = | Das bringst du mit. · Liste wie heute · Handschrift entfällt |

**FAQ** (neu sortiert nach den Fragen, die eine Bewerbung verhindern)

| # | Frage | Antwort |
|---|---|---|
| 1 = | Wie viel verdiene ich als Pflegefachkraft bei Persos? | wie heute + „Wie sich deine Vergütung zusammensetzt, steht weiter oben unter „Mehr zur Vergütung“.“ *(im Google-Schema ohne Zahl)* |
| 2 ↑ | Kann ich meine Dienstzeiten selbst bestimmen? | = |
| 3 ✎ | Bin ich bei Persos fest angestellt? | wie heute + „Das nennt man Arbeitnehmerüberlassung oder Zeitarbeit.“ |
| 4 ✎ | Kostet mich das etwas? | Nein. Du zahlst nichts. Persos wird von den Einrichtungen bezahlt, in denen du arbeitest. |
| 5 ↑ | Wie schnell bekomme ich eine Rückmeldung? | = |
| 6 = | Welche Zuschläge werden bezahlt? | = |
| 7 ✎ | Was ist der Unterschied zwischen Pflegefachfrau/-mann und Gesundheits- und Krankenpfleger/in? | … bleiben voll gültig. Mit jedem dieser Abschlüsse kannst du dich bei Persos bewerben. Wo du eingesetzt wirst, besprechen wir im Gespräch. |
| 8 ✎ | Was passiert, wenn ich krank bin oder Urlaub möchte? | wie heute + „Unser Büro ist Mo–Fr von 9 bis 17 Uhr besetzt, die Disposition erreichst du rund um die Uhr.“ |
| 9 = | Ich habe meinen Abschluss im Ausland gemacht. Kann ich mich bewerben? | = |
| 10 = | In welchen Einrichtungen arbeite ich? | = |
| 11 neu | Was bedeutet „rechnerischer Bruttovergleichswert“? | Er zeigt, was deine Vergütung im Vergleich wert ist, wenn man steuerfreie Bestandteile in Brutto umrechnet. Er ist kein ausgezahlter Stundenlohn. Wie sich deine Vergütung zusammensetzt, steht unter „Mehr zur Vergütung“. |
| 12 ⚑ optional | Erfährt mein jetziger Arbeitgeber von meiner Bewerbung? | Nein. Deine Bewerbung bleibt bei uns. *(nur, wenn du das bestätigst)* |

**Bewerbung und Schluss**

| Feld | Text |
|---|---|
| Bewerbung Eyebrow = | Jetzt bewerben |
| Bewerbung H2 ✎ | Bewirb dich in 2 Minuten. |
| Bewerbung Text ✎ | Ohne Anschreiben. Ohne Lebenslauf. Wir rufen dich innerhalb von 24 Stunden an. |
| Chips ✎ | In 2 Minuten · Unverbindlich · Vertraulich behandelt |
| Schluss H2 ✎ | Noch Fragen? Ruf uns an oder bewirb dich direkt. |
| Schluss Knopf ✎ | Jetzt als Pflegefachkraft bewerben |
| Schluss Anruf ✎ | Ruf uns an: +49 30 208 475 040 |
| Schluss Handschrift ✎ | entfällt (steht im Hero) |

### 10.4 Datei/Signatur der Copy-Änderungen
- Alle Texte: `src/data/pflegefachkraft-berlin.ts` (eine Quelle, FAQ-Schema folgt automatisch).
- Bewertungs-Reihenfolge: `STIMMEN.zuerst: string[]` (Bewertungs-IDs aus `reviews.json`), `GoogleReviews.astro` Variante `landing` sortiert diese nach vorn, Rest in Originalreihenfolge. Note und Anzahl unverändert aus `reviewStats.ts`.
- Netzwerk-Label: `NETZWERK.label`.
- Flaggschiff-Prüfer zählt: „Ohne Lebenslauf“ ≤ 3 · Hauptknopf-Text einheitlich · 0 Floskeln · „Zeitarbeit“ ≥ 1.

## Abgelehnt
jev-ultrafast · Jev/TypeSafe · Leadpipe · lemlist — abgelehnt, weil unsicher oder qualitativ nicht hochwertig. Partner-Klinik-Logos: nicht nennen (fremde Marken ohne Freigabe).

## Verifikation
- Lokal: Flaggschiff-Prüfer rot (alter Stand) → grün (neu) · `npm run vorflug` Exit 0 · `aufnehmen-verguetung-takte.cjs` grün · `pruefen-mobil-und-links.cjs`: Knopf im ersten Bildschirm bei 4 Telefonhöhen, 0 Links führen weg · Lighthouse gedrosselt Handy (LCP, CLS, TBT) · axe ohne schwere Befunde.
- Gegenproben: JSON-LD 0× „%“, 0× „33,05“, kein JobPosting, kein BreadcrumbList · `/bewerbung_gesendet` byte-gleich zu live · Floskel künstlich zurück → Prüfer rot.
- Bilder: Vorher/Nachher jedes Bereichs, Computer 1440 + Handy 390, hell und dunkel, im Repo unter `docs/screenshots/pfk-flaggschiff-*`.
- Live: `gate-seo --live`, `curl -sI` (200, kein noindex), Route in `sitemap-0.xml`, Testbewerbung nach Owner-Ansage.
