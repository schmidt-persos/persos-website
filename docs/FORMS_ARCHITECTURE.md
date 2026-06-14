# Formular-Architektur

## Übersicht alle aktiven Submit-Handler

| Datei | HubSpot Form | Berufsgruppe | Verwendet auf |
|---|---|---|---|
| `src/components/karriere/KarriereBewerbung.tsx` | Form C | Select (zentral) | `/pflegekraefte`, alle Job-Seiten, Ads-Seiten |
| `src/components/ui/QuickApplyModal.tsx` | Form C | Select (zentral) | Hero-Button überall |
| `src/components/pages/KontaktPage.tsx` (Fachkraft) | Form C | Select (zentral) | `/kontakt` |
| `src/components/pages/KontaktPage.tsx` (Einrichtung) | Form D | kein Feld | `/kontakt` |
| `src/components/kliniken/KlinikenAnfrageForm.tsx` | Form D | position | Kliniken-Seiten |
| `src/components/kliniken/LeistungAnfrageForm.tsx` | Form D | position | Leistungs-Seiten |
| `src/components/recruiting/RecruitingApplyModal.tsx` | Form C | profession | Recruiting-Seiten |
| `src/components/quiz/QuizPflegekraft.tsx` | Form A | answers.beruf | `/quiz` |
| `src/components/quiz/QuizEinrichtung.tsx` | Form B | position | `/quiz/einrichtung` |

**Hinweis:** `JobSidebarForm.tsx` existiert noch im Repo ist aber nicht mehr aktiv.
Job-Seiten nutzen jetzt `KarriereBewerbung` mit `defaultBerufsgruppe`.

## Zentrale Berufsgruppen-Liste

**Datei:** `src/lib/berufsgruppen.ts`

Alle Formulare importieren von dort. Änderungen nur in dieser Datei nötig.
Die Werte müssen exakt mit den HubSpot-Dropdown-Optionen übereinstimmen.

## Properties pro Submit

### Form C (Fachkraft) — KarriereBewerbung + QuickApplyModal

```js
fields: [
  { name: "firstname", value: data.vorname },
  { name: "lastname", value: data.nachname },
  { name: "phone", value: data.telefon },
  { name: "email", value: data.email },
  { name: "berufsgruppe", value: data.berufsgruppe },
  { name: "hs_google_click_id", value: tracking.gclid },
]
context: {
  pageUri: window.location.href,
  pageName: window.location.href,
}
```

### Form D (Einrichtung) — KlinikenAnfrageForm

```js
fields: [
  { name: "firstname", value: data.name },
  { name: "phone", value: data.telefon },
  { name: "email", value: data.email },
  { name: "berufsgruppe", value: data.position },
  { name: "message", value: data.nachricht },
  { name: "hs_google_click_id", value: tracking.gclid },
]
```

## Redirect-Flow nach Submit

```
User füllt Formular aus
→ React Hook Form validiert
→ HubSpot API Call
→ window.dataLayer.push({ event: "form_submit_success" })
→ window.location.href = "/bewerbung_gesendet"
→ GTM Trigger feuert (Page URL enthält /bewerbung_gesendet)
→ Google Ads Conversion-Tag feuert
```

## GCLID-Tracking

- `useTrackingParams()` Hook liest `gclid` aus URL-Params beim Seitenaufruf
- Gespeichert in `sessionStorage`
- Bei jedem Submit als `hs_google_click_id` mitgesendet
- HubSpot verknüpft automatisch mit Google Ads

## Berufsgruppe auf Job-Seiten

Job-Seiten verwenden `KarriereBewerbung` mit `defaultBerufsgruppe` Prop.
Das Mapping liegt in `src/components/pages/JobDetailPage.tsx` (SLUG_TO_QUAL).

Jeder Slug wird auf einen der 8 exakten HubSpot-Dropdown-Werte gemappt:

```js
"fgkp-its" → "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)"
"job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp" → "Pflegefachkraft (3-jährig)"
"buchhaltung-sachbearbeitung" → "Interne Karriere bei Persos (Disposition / Buchhaltung / Sachbearbeitung)"
// etc.
```

## Pflichtfelder

Alle Formulare:
- Vorname: Pflicht
- Telefon: Pflicht (min. 1 Zeichen)
- E-Mail: Pflicht + Format-Validierung
- Berufsgruppe: Pflicht (Select, kein leerer Wert)

Nur KarriereBewerbung zusätzlich:
- Nachname: Pflicht
- Arbeitsmodell: Pflicht (Radio: Zeitarbeit / Festanstellung)
- Datenschutz: Pflicht (Checkbox)

## Danke-Seite

`src/pages/bewerbung_gesendet.astro`
- noIndex: true
- Nicht in Sitemap
- Personalisiert via `DankePage.tsx` — liest sessionStorage aus Quiz-Flow
