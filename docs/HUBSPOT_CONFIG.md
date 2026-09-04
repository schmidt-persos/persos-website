# HubSpot-Konfiguration

## Account

- **Portal-ID:** `26928242`
- **Account-Name:** Persos Personal Services GmbH
- **Region:** EU

## Die 4 Formulare

| Name | ID | Verwendet für |
|---|---|---|
| Form A — Quiz Pflegekraft | `18fdbec0-c6b6-49b8-9ba4-2ce0c3de6506` | `/quiz` |
| Form B — Quiz Einrichtung | `089ecfce-67be-4ecd-9008-287cb4c5ac28` | `/quiz/einrichtung` |
| Form C — Fachkraft Bewerbung | `d071da07-8431-47a8-a70a-176478604cd4` | Alle Fachkraft-Formulare |
| Form D — Einrichtung Anfrage | `fad830ff-ff58-476b-a8e1-d1ea87babf3d` | Kliniken-Formulare |

## API-Endpoint

```
POST https://api.hsforms.com/submissions/v3/integration/submit/26928242/{FORM_ID}
```

## Properties die wir senden

| Feldname (Code) | HubSpot Property | Typ |
|---|---|---|
| `firstname` | Vorname | Standard |
| `lastname` | Nachname | Standard |
| `phone` | Telefon | Standard |
| `email` | E-Mail | Standard |
| `berufsgruppe` | Berufsgruppe | Custom Dropdown |
| `message` | Nachricht | Standard |
| `hs_google_click_id` | GCLID | Standard |

## Berufsgruppen-Dropdown (exakte Werte)

Diese 8 Werte müssen **exakt** in der HubSpot-Property `berufsgruppe` als Dropdown-Optionen hinterlegt sein:

```
Pflegefachkraft (3-jährig)
Altenpflegefachkraft
Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)
Funktionsfachkraft (ATA / OTA)
Qualifizierte Pflegehilfskraft (APH / KPH / PFA u.a.)
Pflegehilfskraft mit Basiskurs
Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)
Interne Karriere bei Persos (Disposition / Buchhaltung / Sachbearbeitung)
```

**Zentrale Quelle im Code:** `src/lib/berufsgruppen.ts`

## Bekannte Domains (müssen eingetragen sein)

In HubSpot unter Einstellungen → Tracking & Analyse → Tracking-Code:
- `persos-personal.de`
- `www.persos-personal.de`

Ohne diese Einträge werden Submissions als Spam markiert.

## E-Mail-Benachrichtigungen

Alle 4 Formulare sollten an folgende Adressen benachrichtigen:
- `kontakt@persos-personal.de`
- `haas@persos-personal.de`

## Context-Felder (immer mitgesendet)

```js
context: {
  pageUri: window.location.href,  // Volle URL der Herkunftsseite
  pageName: window.location.href, // Identisch — zeigt in E-Mail woher Lead kam
}
```

## Wichtige Hinweise

- HubSpot akzeptiert bei API-Submissions nur Felder die im Formular definiert sind ODER Standard-Properties
- `berufsgruppe` muss als Custom Property angelegt sein
- Wenn `berufsgruppe` auf Dropdown gestellt ist, werden Werte die nicht in der Liste stehen abgelehnt — ohne Fehlermeldung, die ganze Submission fällt weg
- Submissions von unbekannten Domains werden als Spam gefiltert


---

## Was die Website sendet — gemessen, nicht behauptet

Jeder Sende-Weg wird vor einem Deploy einzeln im Browser durchgeklickt und der
ausgehende Aufruf mitgeschnitten:

```
npm run verify:formulare     # jeder Weg einzeln, Aufrufe werden abgefangen
npm run landkarte            # docs/FUNNEL-LANDKARTE.html aus den Messwerten
npm run vorflug              # alles zusammen, mit Tabelle
```

Dabei erreicht **nichts** das HubSpot- oder Google-Konto: die Aufrufe werden auf
Netzwerkebene abgefangen und durch eine erfundene Antwort ersetzt.

### Zwei Eigenschaften der HubSpot-Schnittstelle, die man kennen muss

**1. Eine Ablehnung wirft nicht.** `fetch()` erfüllt seine Zusage auch bei einem
HTTP 400. Ein Formular, das nur `try { await fetch(...) } catch {}` hat, hält
deshalb jede Ablehnung für einen Erfolg — es zeigt die Danke-Seite und meldet
Google Ads eine Conversion, während nichts ankommt.

Deshalb prüft **jeder** der zehn Sende-Wege den Antwortstatus. Bei einer
Ablehnung greift `meldeSendefehler()` aus `src/lib/hubspot.ts`: keine
Danke-Seite, keine Conversion, ein `form_error` im dataLayer und eine sichtbare
Meldung mit Telefonnummer. Das ist im Prüflauf erzwungen und bestätigt.

**2. Ein Auswahlfeld nimmt nur seine eigenen Werte.** `berufsgruppe` akzeptiert
ausschließlich die Einträge aus `src/lib/berufsgruppen.ts`. Das Quiz arbeitet
intern mit Kürzeln und übersetzt sie über `BERUF_ZU_HUBSPOT`; für Berufe ohne
passenden Eintrag bleibt das Feld bewusst leer, statt einen falschen Wert zu
erfinden.

Unabhängig davon schreibt `berufsgruppeNote()` die Berufsgruppe **und** alle
Quiz-Antworten zusätzlich als lesbaren Text in `message`. Damit steht die
Information im Kontakt, egal wie die Eigenschaften in HubSpot konfiguriert sind.

### Riegel im Build

`npm run gate:typen` bricht ab, sobald ein Bezeichner gelesen wird, den es nicht
gibt (`TS2304`). Zur Laufzeit wäre das ein `ReferenceError` — steht er in einem
`try` mit leerem `catch`, fällt er nach außen gar nicht auf.
