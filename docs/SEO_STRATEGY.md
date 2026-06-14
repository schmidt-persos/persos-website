# SEO-Strategie

## Technische SEO

### Meta-Tags (BaseLayout.astro)

Alle Seiten haben:
- `<title>` — Seitenspezifisch
- `<meta name="description">` — 150-160 Zeichen
- `<meta name="robots">` — index/follow oder noindex
- Open Graph Tags (og:title, og:description, og:image, og:url)
- Canonical URL

### noIndex-Seiten

Diese Seiten sind von der Indexierung ausgeschlossen:
- Alle 5 Ads-Landing-Pages (`/pflege-jobs-berlin` etc.)
- Quiz-Seiten (`/quiz`, `/quiz/einrichtung`)
- Danke-Seite (`/bewerbung_gesendet`)
- Einzelne Job-Detail-Seiten (teils)

### Sitemap

`public/sitemap.xml` — manuell gepflegt.
Quiz, Ads-Seiten und Danke-Seite sind ausgeschlossen.
Alle wichtigen Content-Seiten sind enthalten.

### robots.txt

```
User-agent: *
Disallow: /quiz/
Sitemap: https://www.persos-personal.de/sitemap.xml
```

## Keyword-Strategie

### Hauptkeywords (organisch)

| Keyword | Seite | Ziel |
|---|---|---|
| Pflegekraft Zeitarbeit Berlin | `/pflegekraefte` | Primäres Ziel |
| Pflegestellen Berlin | `/jobs/[slug]` | Long-Tail |
| Pflegefachkraft GKP Berlin | `/jobs/job-als-examinierte-r-...` | Long-Tail |

### Google Ads Keywords

| Keyword | Landing Page |
|---|---|
| Pflege Jobs Berlin | `/pflege-jobs-berlin` |
| Zeitarbeit Pflege Berlin | `/zeitarbeit-pflege-berlin` |
| Pflegeleasing Berlin | `/pflegeleasing-berlin` |
| Krankenschwester Berlin | `/krankenschwester-berlin` |
| Krankenpfleger Berlin | `/krankenpfleger-berlin` |

## AEO (Answer Engine Optimization)

### Prinzipien

- Erste 100 Wörter beantworten die Kernfrage direkt
- FAQ-Sektionen auf allen wichtigen Seiten
- Strukturierte Fragen im Format "Was ist / Wie / Warum"
- Konkrete Zahlen und Fakten statt vager Aussagen

### FAQ-Kategorien auf Ads-Seiten

- **Gehalt** — Außertarifliche Vergütung, TV GVP, steuerfreie Zulagen
- **Dienstplan** — Wunschdienstplan, Einspringen, Planbarkeit
- **Einstieg** — Bewerbungsprozess, Geschwindigkeit, Anforderungen

## On-Page SEO

### H1-Struktur

Jede Seite hat genau einen H1.
Job-Seiten: H1 = Job-Titel
Pflegekräfte-Seite: H1 = "Pflege Jobs in Berlin mit Wunschdienstplan"

### Interne Verlinkung

- BerufsgruppenTabs → Job-Detail-Seiten
- Job-Detail-Seiten → Ähnliche Jobs
- Blog/Ratgeber → Relevante Job-Seiten

## Content-Regeln für SEO

### Was erlaubt ist

- Konkrete Zahlen: "200+ Einrichtungen", "48h bis zum Einsatz"
- Klare Aussagen: "Wunschdienstplan steht im Vertrag"
- Außertarifliche Vergütung korrekt beschreiben (Grundlohn + Bestandteile + Zulagen)

### Was verboten ist

- Prozentversprechen ohne Grundlage ("60% mehr" pauschal)
- Konkrete Gehaltsangaben ohne Disclaimer
- Garantieversprechen ("Du verdienst garantiert mehr")
- Negative Formulierungen ("Kein X, sondern Y")
- Em-Dashes in Fließtext

### Tonalität (SEO-Texte)

- Direkt und faktisch
- Erste Person Plural (wir) oder zweite Person (du)
- Kurze Sätze
- Berlin-spezifische Fakten wo möglich

## Programmatic SEO

### Job-Seiten

Alle Job-Seiten werden aus `jobsData.ts` generiert über `jobs/[slug].astro`.
Jede Seite hat eigene Meta-Tags basierend auf Job-Titel und Kategorie.
Schema.org JobPosting Markup vorhanden.

### Berufsgruppen-Pages

`BerufsgruppenTabs` zeigt Jobs gefiltert nach Kategorie.
Jede Kategorie hat eigene Überschrift und Beschreibung.

## Schema.org

JobPosting-Markup auf allen Job-Detailseiten:
- `title` — Job-Titel
- `description` — Job-Beschreibung
- `hiringOrganization` — Persos Personal Services GmbH
- `jobLocation` — Berlin
- `employmentType` — TEMPORARY (Zeitarbeit)
