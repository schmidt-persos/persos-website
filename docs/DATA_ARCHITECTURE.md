# Data Architecture

## Job-Datenstruktur

Jobs sind als statische Daten im Code hinterlegt.

```typescript
interface Job {
  slug: string;           // URL-Slug z.B. "fgkp-its"
  title: string;          // Anzeige-Titel
  category: string;       // Kategorie z.B. "Fachpflegekraft"
  location: string;       // "Berlin"
  type: string;           // "Zeitarbeit" | "Festanstellung"
  description: string;    // Stellenbeschreibung
  requirements: string[]; // Anforderungsliste
  benefits: string[];     // Vorteile-Liste
}
```

**Datei:** `src/data/jobsData.ts`

## Berufsgruppen

**Zentrale Quelle:** `src/lib/berufsgruppen.ts`

```typescript
export const BERUFSGRUPPEN = [
  "Pflegefachkraft (3-jährig)",
  "Altenpflegefachkraft",
  "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "Funktionsfachkraft (ATA / OTA)",
  "Qualifizierte Pflegehilfskraft (APH / KPH / PFA u.a.)",
  "Pflegehilfskraft mit Basiskurs",
  "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  "Interne Karriere bei Persos (Disposition / Buchhaltung / Sachbearbeitung)",
] as const;
```

**Wichtig:** Diese Werte müssen 1:1 mit HubSpot-Dropdown übereinstimmen.

## sessionStorage Keys

| Key | Inhalt | Gesetzt von | Gelesen von |
|---|---|---|---|
| `persos_quiz_answers` | Quiz-Antworten als JSON | QuizPflegekraft | DankePage |
| `persos_quiz_type` | "pflegekraft" oder "einrichtung" | Quiz-Komponenten | DankePage |
| `persos_tracking` | GCLID + UTM-Params | useTrackingParams() | Alle Submit-Handler |

## localStorage Keys

| Key | Inhalt | Gesetzt von | Gelesen von |
|---|---|---|---|
| `persos_cookie_consent` | "all" oder null | CookieConsent | BaseLayout (Consent Mode) |

## URL-Parameter (Tracking)

```
?gclid=...          → Google Ads Click ID
?utm_source=...     → UTM-Quelle
?utm_medium=...     → UTM-Medium
?utm_campaign=...   → UTM-Kampagne
```

Alle werden von `useTrackingParams()` in sessionStorage gespeichert.

## Datenfluss: Formular-Submit

```
1. User kommt auf Seite (URL: ?gclid=ABC123)
   ↓
2. useTrackingParams() läuft
   → sessionStorage.set('persos_tracking', { gclid: 'ABC123' })
   ↓
3. User füllt Formular aus
   → React Hook Form validiert mit Zod
   ↓
4. Submit-Handler
   → liest sessionStorage('persos_tracking')
   → baut HubSpot-Payload
   → POST zu api.hsforms.com
   ↓
5. Erfolg
   → dataLayer.push({ event: "form_submit_success" })
   → window.location.href = "/bewerbung_gesendet"
   ↓
6. /bewerbung_gesendet
   → GTM Trigger feuert
   → Google Ads Conversion-Tag feuert
```

## Datenfluss: Quiz

```
1. User startet Quiz
   ↓
2. Multi-Step Formular
   → Antworten in lokalem State
   ↓
3. Letzter Schritt: Kontaktdaten eingeben
   → HubSpot-Submission (Form A oder B)
   ↓
4. Submit
   → sessionStorage.set('persos_quiz_answers', answers)
   → sessionStorage.set('persos_quiz_type', 'pflegekraft')
   → window.location.href = "/bewerbung_gesendet"
   ↓
5. DankePage
   → liest sessionStorage
   → personalisierte Anzeige basierend auf Antworten
```

## Datenfluss: Job-Seite → HubSpot

```
1. User öffnet /jobs/fgkp-its
   ↓
2. JobDetailPage
   → SLUG_TO_QUAL["fgkp-its"] = "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)"
   → KarriereBewerbung defaultBerufsgruppe="Fachpflegekraft..."
   ↓
3. User füllt Formular aus
   → Berufsgruppe vorbelegt aber änderbar
   ↓
4. Submit → HubSpot berufsgruppe = "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)"
   → Matcht HubSpot-Dropdown-Option → Submission akzeptiert
```

## Form-Validierung (Zod-Schemas)

### KarriereBewerbung

```typescript
{
  vorname: z.string().min(2).max(50),
  nachname: z.string().min(2).max(50),
  telefon: z.string().min(1).max(30),
  email: z.string().email(),
  berufsgruppe: z.string().min(1),
  arbeitsmodell: z.enum(["zeitarbeit", "festanstellung"]),
  datenschutz: z.literal(true),
}
```

### QuickApplyModal (Step 1)

```typescript
{
  vorname: z.string().min(2).max(50),
  nachname: z.string().min(2).max(50),
  telefon: z.string().min(1).max(30),
  berufsgruppe: z.string().min(1),
}
```

### QuickApplyModal (Step 2)

```typescript
{
  email: z.string().email(),
}
```

## SLUG_TO_QUAL Mapping

Vollständiges Mapping in `src/components/pages/JobDetailPage.tsx`.
Alle Slugs → exakte HubSpot-Dropdown-Werte.
Bei unbekanntem Slug: Fallback auf `job.category`.
