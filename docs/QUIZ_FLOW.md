# Quiz-Flow

## Übersicht

Zwei Quizze:
- **Quiz Pflegekraft** — `/quiz` — Form A
- **Quiz Einrichtung** — `/quiz/einrichtung` — Form B

Ziel: Qualifizierte Leads mit vorher bekannter Qualifikation.
Nach dem Submit: Personalisierte Danke-Seite basierend auf Antworten.

## Quiz Pflegekraft (`/quiz`)

### HubSpot Form
- **ID:** `18fdbec0-c6b6-49b8-9ba4-2ce0c3de6506`
- **Name:** Form A — Quiz Pflegekraft

### Fragen-Flow

```
Schritt 1: Was bist Du?
→ Berufsgruppe auswählen (aus BERUFSGRUPPEN-Liste)

Schritt 2: Wo arbeitest Du aktuell?
→ Klinik / Pflegeheim / Ambulant / Nicht in Pflege

Schritt 3: Was ist Dir am wichtigsten?
→ Gehalt / Dienstplan / Sicherheit / Entwicklung

Schritt 4: Wann möchtest Du wechseln?
→ Sofort / In 3 Monaten / Schaue mich um

Schritt 5: Deine Kontaktdaten
→ Vorname, Telefon, E-Mail
→ Berufsgruppe aus Antwort Schritt 1 vorbelegt
```

### Submit

```js
fields: [
  { name: "firstname", value: answers.vorname },
  { name: "phone", value: answers.telefon },
  { name: "email", value: answers.email },
  { name: "berufsgruppe", value: answers.beruf },
  { name: "hs_google_click_id", value: tracking.gclid },
]
```

### sessionStorage nach Submit

```js
{
  persos_quiz_type: "pflegekraft",
  persos_quiz_answers: {
    beruf: "Pflegefachkraft (3-jährig)",
    arbeitsort: "Klinik",
    prioritaet: "Gehalt",
    zeitraum: "Sofort"
  }
}
```

## Quiz Einrichtung (`/quiz/einrichtung`)

### HubSpot Form
- **ID:** `089ecfce-67be-4ecd-9008-287cb4c5ac28`
- **Name:** Form B — Quiz Einrichtung

### Fragen-Flow

```
Schritt 1: Welche Position suchen Sie?
→ Pflegefachkraft / Pflegehilfskraft / Fachpflegekraft / etc.

Schritt 2: Wann benötigen Sie die Kraft?
→ Sofort / In 1-2 Wochen / In 1 Monat

Schritt 3: Ihre Kontaktdaten
→ Name, Einrichtung, Telefon, E-Mail
```

### Submit

```js
fields: [
  { name: "firstname", value: answers.name },
  { name: "phone", value: answers.telefon },
  { name: "email", value: answers.email },
  { name: "berufsgruppe", value: answers.position },
  { name: "hs_google_click_id", value: tracking.gclid },
]
```

## Danke-Seite Personalisierung

`src/components/pages/DankePage.tsx`

Liest sessionStorage beim Laden:

```js
const quizType = sessionStorage.getItem('persos_quiz_type')
const answers = JSON.parse(sessionStorage.getItem('persos_quiz_answers'))
```

**Pflegekraft-Flow:**
- Zeigt personalisierte Nachricht basierend auf Beruf und Priorität
- "Als GKP mit Fokus auf Gehalt: Du verdienst bei uns..."

**Einrichtungs-Flow:**
- Bestätigung mit Position und Zeitraum
- "Wir suchen für Sie eine/n Pflegefachkraft — wir melden uns innerhalb von 24h"

**Fallback (kein Quiz):**
- Standard-Danke-Text ohne Personalisierung

## DataLayer Events (Quiz)

```js
// Bei Quiz-Submit
window.dataLayer.push({
  event: "form_submit_success",
  form_type: "quiz_pflegekraft" // oder "quiz_einrichtung"
})
```

## Technische Details

- Quiz-Seiten nutzen `QuizLayout.astro` (nicht BaseLayout)
- noIndex: true
- Nicht in Sitemap
- robots.txt: `Disallow: /quiz/`
- Multi-Step mit React State — kein sessionStorage bis zum Submit
- Validierung per Schritt: erst weiter wenn aktueller Schritt valide
