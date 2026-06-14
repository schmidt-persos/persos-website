# Component Map

## Layouts

| Datei | Verwendung | Enthält |
|---|---|---|
| `src/layouts/BaseLayout.astro` | Alle Seiten außer Quiz | GTM, Consent Mode, Meta-Tags, CookieConsent, Nav, Footer |
| `src/layouts/QuizLayout.astro` | Quiz-Seiten | GTM, Consent Mode, minimales Layout ohne Nav |

## Pages (src/pages/)

| Datei | Route | Komponente |
|---|---|---|
| `index.astro` | `/` | HomePage |
| `pflegekraefte.astro` | `/pflegekraefte` | FuerFachkraeftePage |
| `einrichtungen.astro` | `/einrichtungen` | EinrichtungenPage |
| `kontakt.astro` | `/kontakt` | KontaktPage |
| `bewerbung_gesendet.astro` | `/bewerbung_gesendet` | DankePage |
| `quiz/index.astro` | `/quiz` | QuizPflegekraft |
| `quiz/einrichtung.astro` | `/quiz/einrichtung` | QuizEinrichtung |
| `jobs/[slug].astro` | `/jobs/[slug]` | JobDetailPage |
| `pflege-jobs-berlin.astro` | `/pflege-jobs-berlin` | FuerFachkraeftePage (Ads) |
| `zeitarbeit-pflege-berlin.astro` | `/zeitarbeit-pflege-berlin` | FuerFachkraeftePage (Ads) |
| `pflegeleasing-berlin.astro` | `/pflegeleasing-berlin` | FuerFachkraeftePage (Ads) |
| `krankenschwester-berlin.astro` | `/krankenschwester-berlin` | FuerFachkraeftePage (Ads) |
| `krankenpfleger-berlin.astro` | `/krankenpfleger-berlin` | FuerFachkraeftePage (Ads) |

## Page-Komponenten (src/components/pages/)

### FuerFachkraeftePage.tsx
**Props:**
- `headline?` — Hero-Headline
- `subheadline?` — Hero-Subheadline
- `badge?` — Badge-Text oben
- `hideFaq?` — FAQ ausblenden (true auf Ads-Seiten)
- `showAdsSections?` — Ads-Sektionen anzeigen
- `adsKeywordShort?` — z.B. "Pflegefachkraft"
- `adsKeywordPlural?` — z.B. "Pflegefachkräfte"
- `adsStat?` — z.B. "200+"
- `adsStatLabel?` — z.B. "Berliner Einrichtungen"
- `adsSubheadline?` — Keyword-spezifische Subheadline
- `adsTrustCards?` — Array von {icon, title, text}
- `adsFaqs?` — Array von {q, a}

**Sektionen-Reihenfolge:**
1. FachkraefteHero
2. BenefitsShowcase
3. LaraSection
4. BerufsgruppenTabs
5. AdsLandingSection (wenn showAdsSections)
6. ProcessSection
7. KarriereBewerbung
8. LaraSection (variant="secondary")
9. FAQSection (wenn !hideFaq)
10. QuickApplyModal

### JobDetailPage.tsx
**Props:** `job: Job`

Enthält SLUG_TO_QUAL Mapping (alle Slugs → HubSpot-Dropdown-Werte).
Rendert KarriereBewerbung mit `defaultBerufsgruppe={SLUG_TO_QUAL[job.slug]}`.

### KontaktPage.tsx
Zwei Formulare: Fachkraft (Form C) + Einrichtung (Form D).
Telefon ist Pflichtfeld.

### DankePage.tsx
Liest sessionStorage für Quiz-Personalisierung.
noIndex: true.

## Formular-Komponenten

### src/components/karriere/KarriereBewerbung.tsx
**Props:** `className?`, `defaultBerufsgruppe?`
**Felder:** Vorname, Nachname, Telefon, E-Mail, Berufsgruppe (Select), Arbeitsmodell (Radio), Datenschutz
**Form:** C
**Importiert:** BERUFSGRUPPEN aus `@/lib/berufsgruppen`

### src/components/ui/QuickApplyModal.tsx
**Props:** `isOpen`, `onClose`, `defaultBerufsgruppe?`
**Felder:** Vorname, Nachname, Telefon, E-Mail, Berufsgruppe (Select)
**Form:** C
**Importiert:** BERUFSGRUPPEN aus `@/lib/berufsgruppen`

### src/components/kliniken/KlinikenAnfrageForm.tsx
**Form:** D
**Felder:** Name, E-Mail, Telefon, Position (berufsgruppe), Nachricht

### src/components/kliniken/LeistungAnfrageForm.tsx
**Form:** D
**Felder:** Name, E-Mail, Telefon, Position (berufsgruppe), Nachricht

### src/components/quiz/QuizPflegekraft.tsx
**Form:** A
**Flow:** Multi-Step → sessionStorage → Redirect /bewerbung_gesendet

### src/components/quiz/QuizEinrichtung.tsx
**Form:** B
**Flow:** Multi-Step → sessionStorage → Redirect /bewerbung_gesendet

### src/components/recruiting/RecruitingApplyModal.tsx
**Form:** C
**Props:** `profession` aus URL

## Ads-Komponenten

### src/components/ads/AdsLandingSection.tsx
**Props:** keyword, keywordShort, keywordPlural, text, stat, statLabel, trustCards, subheadlineSpecific, faqs, onOpenModal?
**Sektionen:** Stat+CTA → FAQ (revolutioniert mit Kategorie-Filter)
**Enthält eigenes QuickApplyModal** wenn kein onOpenModal übergeben

## Shared-Komponenten

| Datei | Funktion |
|---|---|
| `src/components/shared/CookieConsent.tsx` | Cookie-Banner + Consent-Update |
| `src/components/shared/LaraSection.tsx` | Testimonial/Trust-Sektion, variant primary/secondary |
| `src/components/ui/AnimatedSection.tsx` | Scroll-Fade-In Wrapper |
| `src/components/ui/GradientText.tsx` | Gradient-Text Utility |

## Navigation

| Datei | Funktion |
|---|---|
| `src/components/layout/Nav.astro` | Hauptnavigation |
| `src/components/layout/Footer.astro` | Footer mit Cookie-Reset |

## Lib-Dateien

| Datei | Funktion |
|---|---|
| `src/lib/berufsgruppen.ts` | Zentrale Berufsgruppen-Liste (8 Werte) |
| `src/lib/tracking.ts` | useTrackingParams() Hook — GCLID aus URL |
| `src/lib/analytics.ts` | trackEvent() Funktion |
| `src/lib/imageHelper.ts` | imgSrc() für Astro-Image-Handling |
| `src/lib/submitGuard.ts` | Doppel-Submit-Schutz |
| `src/lib/utils.ts` | Allgemeine Utilities |
