# Job-Seiten System

## Architektur

Alle Job-Seiten laufen über eine einzige dynamische Route:
`src/pages/jobs/[slug].astro` → `JobDetailPage.tsx`

## Job-Daten

**Datei:** `src/data/jobsData.ts`

Jeder Job hat:
```typescript
{
  slug: string,        // URL-Slug (URL-safe)
  title: string,       // Anzeige-Titel
  category: string,    // Kategorie-Gruppe
  location: string,    // "Berlin"
  type: string,        // "Zeitarbeit" | "Festanstellung"
  description: string,
  requirements: string[],
  benefits: string[],
}
```

## Alle Job-Slugs und ihre Qualifikations-Zuordnung

### Pflegefachkraft (3-jährig)

| Slug | Titel |
|---|---|
| `job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp` | GKP / Krankenpfleger |
| `job-als-krankenschwester-und-krankenpfleger` | Krankenschwester / Krankenpfleger |
| `job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp` | GKKP |

### Altenpflegefachkraft

| Slug | Titel |
|---|---|
| `job-als-examinierte-altenpfleger-in-ap` | Examinierte Altenpflegekraft |

### Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)

| Slug | Titel |
|---|---|
| `job-als-ota-op-schwester` | OTA / OP-Schwester |
| `job-als-imc-intensiv-kraft` | IMC / Intensivkraft |
| `fgkp-geriatrie` | FGKP Geriatrie |
| `fgkp-gerontopsychiatrie` | FGKP Gerontopsychiatrie |
| `fgkp-imc` | FGKP IMC |
| `fgkp-its` | FGKP ITS |
| `fgkp-neurologie-rehabilitation` | FGKP Neurologie & Reha |
| `fgkp-notfallpflege` | FGKP Notfallpflege |
| `fgkp-onkologie` | FGKP Onkologie |
| `fgkp-op-pflege` | FGKP OP-Pflege |
| `fgkp-palliativ-hospiz` | FGKP Palliativ & Hospiz |
| `fgkp-psychiatrie` | FGKP Psychiatrie |
| `fgkp-rehabilitation-langzeit` | FGKP Reha / Langzeit |
| `fgkp-stroke-unit` | FGKP Stroke Unit |
| `gkkp-anaesthesie` | GKKP Anästhesie |
| `gkkp-imc` | GKKP IMC |
| `gkkp-its-erwachsene` | GKKP ITS Erwachsene |

### Funktionsfachkraft (ATA / OTA)

| Slug | Titel |
|---|---|
| `job-als-einzelbetreuer-in-sitzwache` | Einzelbetreuer / Sitzwache |
| `job-als-stationsassistent-in-stat` | Stationsassistent |

### Qualifizierte Pflegehilfskraft (APH / KPH / PFA u.a.)

| Slug | Titel |
|---|---|
| `job-als-alten-und-krankenpflegehelfer-in-aph-kph` | APH / KPH |
| `job-als-pflegefachassistent-in` | Pflegefachassistent |

### Pflegehilfskraft mit Basiskurs

| Slug | Titel |
|---|---|
| `job-als-rettungssanitaeter-in` | Rettungssanitäter |
| `job-als-rettungsassistent-in-bzw-notfallsanitaeter-in` | Notfallsanitäter |
| `medizinische-fachangestellte-mfa` | MFA |
| `job-als-sozialassistent-in` | Sozialassistent |

### Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)

| Slug | Titel |
|---|---|
| `job-als-pflegehelfer-in-ph` | Pflegehelfer |
| `job-in-wachkoma-beatmung` | Wachkoma & Beatmung |

### Interne Karriere bei Persos

| Slug | Titel |
|---|---|
| `buchhaltung-sachbearbeitung` | Buchhaltung / Sachbearbeitung |
| `intern-bei-persos-personalmanagement` | HR & Officemanagement |

## Neuen Job hinzufügen

1. Eintrag in `src/data/jobsData.ts` hinzufügen
2. Slug in `SLUG_TO_QUAL` in `JobDetailPage.tsx` mappen
3. Slug auf einen der 8 exakten HubSpot-Dropdown-Werte mappen
4. Build und Deploy

## Formular auf Job-Seiten

Job-Seiten nutzen `KarriereBewerbung` (nicht mehr `JobSidebarForm`).
`defaultBerufsgruppe` wird aus `SLUG_TO_QUAL[job.slug]` gesetzt.
User sieht Berufsgruppe vorbelegt, kann sie aber ändern.

Fallback wenn Slug nicht im Mapping:
```js
SLUG_TO_QUAL[job.slug] || job.category
```

## BerufsgruppenTabs

Zeigt Jobs gruppiert nach Kategorie.
User wählt Kategorie → Jobs werden gefiltert angezeigt.
Jeder Job-Tab verlinkt auf die entsprechende Job-Detail-Seite.

Komponente: `src/components/jobs/BerufsgruppenTabs.tsx`
