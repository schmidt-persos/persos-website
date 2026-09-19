# Vertrauens-Sektionen der Startseite — gebaut, nicht veröffentlicht

**Stand:** 20.09.2026 · **Branch:** `feat/trust-sektionen` · **Nichts davon ist live. Kein Push, kein Deploy.**

Zwei Sektionen der Startseite nach dem Owner-Mockup vom 19.09.2026 neu gebaut:
„Zahlen, die für sich sprechen" und „Was dich bei uns erwartet". Die alten
Sektionen bleiben unverändert im Repo und weiter auf der Startseite; die neuen
liegen als `…V2` daneben und werden erst nach Freigabe eingehängt.

## Ansehen

```bash
node scripts/vorschau-trust.mjs          # baut, Seite entsteht NUR in dist/
node scripts/sicht-trust.mjs --bilder    # misst + Screenshots nach docs/screenshots/
```

Die Vorschau-Route liegt bewusst **nicht** unter `src/pages/`. Das Skript kopiert
`scripts/vorschau-trust-seite.astro` nur für die Dauer des Builds dorthin und
entfernt sie danach wieder. Läge sie im Repo, wäre sie nach dem nächsten Push
öffentlich erreichbar — `noIndex` hin oder her.

## Was neu ist

| Datei | Rolle |
|---|---|
| `src/data/trust.ts` | die einzige Quelle für Zahlen, Texte und Linkziele beider Sektionen |
| `src/components/sections/home/StatsSectionV2.tsx` | Bento-Zahlen mit großer Foto-Karte |
| `src/components/sections/home/TrustBadgesV2.tsx` | vier Benefit-Karten mit eigenem Motiv |
| `src/components/trust/TrustIcons.tsx` | I01–I08 der Lieferung + 6 Mikro-Zeichen |
| `src/components/trust/TrustScenes.tsx` | A03/A04/A05 als Inline-SVG (die WebPs fehlten) |
| `src/components/trust/TrustCounter.tsx` | Kennzahl, die sofort im HTML steht |
| `src/components/trust/Handwriting.tsx` | die Randnotizen als echter Caveat-Text |
| `src/components/trust/{ShiftIllustration,PlacementProcess,PremiumChips,WishRosterPreview,SeasonalFrames}.tsx` | U01–U05 der Lieferung |
| `src/components/trust/trust-assets.css` | deren Styles, auf die Projekt-Tokens umgestellt |
| `src/assets/trust/*.webp` | A01/A02/A06/A07/A08 (+ 5 Einträge in `bildherkunft.ts`) |
| `scripts/vorschau-trust.mjs`, `scripts/sicht-trust.mjs`, `scripts/vorschau-trust-seite.astro` | Vorschau und Prüfstand |

Geändert wurde außerhalb davon nur `src/lib/imageVariants.ts` (eine Zeile: der
Glob kennt jetzt auch `src/assets/trust/`) und `src/data/bildherkunft.ts`.

## Was bewusst vom Mockup abweicht

1. **„bis zu 60 %" statt „60 % über Tarif".** `PERSOS_STANDARD.md:319-330` erlaubt
   nur die eingeschränkte Form, der Hero sagt sie bereits (`HeroSection.tsx:25`).
   Das Sternchen hängt am bestehenden `PayAsterisk` und öffnet das Modal zur
   Gesamtvergütung — kein zweiter Fußnotentext.
2. **Kein „Mehr erfahren" an jeder Karte.** Acht gleichlautende Links sind für
   Screenreader und Suchmaschinen wertlos. Gemessen existieren die Ziele auch
   nicht: auf `/pflegekraefte` gibt es nur `id="bewerbung"`, auf `/einrichtungen`
   `#anfrage`, `#arbeitnehmerueberlassung`, `#coaching`. Statt erfundener
   Sprungmarken: drei sprechende Links in den Zahlen und ein Weg am Ende der
   Benefits.
3. **Die Handschrift ist Text, nicht die gelieferte SVG.** U06/U07 sind
   nachgezeichnete Rastergrafiken (ein Pfad, 28/31 KB); U07 liest sich gerendert
   „Deir röchster Schrit!". Ersetzt durch Caveat 600, das im Projekt schon
   geladen ist.
4. **Ohne „Dienst erfolgreich besetzt" und ohne Avatar-Gesichter.** Beides aus
   Mockup 2 behauptet Daten: einen Live-Status und drei Personen, die es nicht
   gibt.
5. **Die Zahl steht sofort im HTML.** `AnimatedCounter` startet bei 0; ohne
   JavaScript und für Crawler stand dort „0 Schichten besetzt". `TrustCounter`
   rendert den Zielwert und zählt nur die letzten 15 % sichtbar hoch — bei
   „Bewegung reduzieren" gar nicht.

## Offene Owner-Entscheidungen

- **100+ oder 200+ Kooperationspartner?** Die Startseite sagt 100+,
  `PERSOS_STANDARD.md:336` und die FAQ auf `FuerFachkraeftePage.tsx:437` sagen
  200+. Gebaut ist der konservative Wert.
- **Zeitbezug zu „120.000+ Schichten"** — seit Gründung? pro Jahr? Aktuell ohne.
- **Reihenfolge beim Einbau:** Mockup zeigt Zahlen vor Benefits, die Startseite
  hat es umgekehrt (`index.astro:91-98`), mit `ClinicsTeaser` und `GoogleReviews`
  dazwischen.
- **A03/A04/A05:** bleiben meine SVG-Neubauten, oder taucht das Originalpaket
  `lieferung/PERSOS_Assets` noch auf?

## Integration (erst nach Freigabe)

In `src/pages/index.astro`:

```diff
- <TrustBadges client:visible />
+ <TrustBadgesV2 imageVariants={imageVariants} client:visible />
...
- <StatsSection client:visible />
+ <StatsSectionV2 imageVariants={imageVariants} client:visible />
```

`imageVariants` steht dort bereits zur Verfügung (`index.astro` ruft
`getImageVariants()` für `ClinicsTeaser`). Danach: `npm run vorflug` einmal,
dann erst der Deploy-Weg aus `docs/OFFEN.md:85-105`.

## Prozess-Learnings dieser Sitzung

- **Zwei von drei „Defekten" lagen im Prüfstand, nicht im Code.** Ein Sprung ans
  Seitenende lädt `loading="lazy"`-Bilder dazwischen nicht — das Foto galt als
  fehlend, war aber da. Und `elementFromPoint` trifft nie ein Element mit
  `pointer-events: none`, also nie den KI-Hinweis. Beide Prüfungen sind jetzt
  anders gebaut, die Überdeckungsprüfung hat mit
  `--selbsttest-ueberdeckung` eine Gegenprobe, die sie rot macht.
- **Der Typprüfer hat den einzigen echten Baufehler gefunden:** die Hausmaße der
  Netzwerk-Illustration waren Strings, `"28" + 6` ergab `"286"`, die Fenster
  lagen außerhalb des Bildes. `npx tsc --noEmit` nennt das TS2322 — im Bild war
  nur „blass" zu sehen.
