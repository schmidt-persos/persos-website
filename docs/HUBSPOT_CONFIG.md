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

**Die Werte stehen hier bewusst NICHT.** Sie standen hier, in der alten Schreibweise mit
Schrägstrichen, während der Code längst Kommata führte — genau die Sorte Abweichung, die
eine Angabe lautlos kostet, weil HubSpot einen unpassenden Auswahlwert still verwirft und
trotzdem `200` antwortet.

**Die eine Wahrheit ist `src/lib/berufsgruppen.ts`.** Sie ist an den Typ `Berufsgruppe`
gebunden: ein Wert, den die Auswahlliste nicht kennt, bricht den Typecheck, statt erst im
CRM als fehlende Angabe aufzufallen.

**Geprüft wird zeichengenau gegen das Portal:**

```
npm run gate:hubspot
```

Das Gate liest die Optionsliste bei jedem Lauf frisch über die HubSpot-API und wird rot,
sobald Code und Portal auseinanderlaufen. Eine zweite, von Hand gepflegte Liste in dieser
Datei kann das nur wieder kaputtmachen.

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

- HubSpot akzeptiert bei API-Submissions nur Felder, die **im Formular definiert** sind.
  Einen Sonderweg für Standard-Properties gibt es **nicht** — `firstname` und `message`
  werden genauso verworfen wie ein eigenes Feld, wenn sie im Formular fehlen.
- `berufsgruppe` muss als Custom Property angelegt sein
- **Gemessen am 05.09.2026, entgegen der früheren Annahme:** Diese Formulare prüfen Feldnamen
  **nicht**. Ein frei erfundener Feldname liefert `HTTP 200 {"inlineMessage":""}` — die Sendung
  wird angenommen, das Feld **still verworfen**. Dasselbe gilt für einen Auswahlwert, der nicht
  exakt passt. **Es geht nie die ganze Bewerbung verloren, aber jede Abweichung kostet lautlos
  eine Angabe.** Genau deshalb gibt es `npm run gate:hubspot`.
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


---

## Was die Formulare wirklich kennen (ausgelesen, nicht angenommen)

Stand 05.09.2026, `GET /marketing/v3/forms`. **Diese Tabelle nie von Hand pflegen** —
`npm run gate:hubspot` liest sie bei jedem Lauf neu und wird rot bei Abweichung.

| Formular | Definierte Felder |
|---|---|
| **A — Quiz Pflegekraft** | firstname\*, lastname\*, email\*, phone\*, quiz_schmerz, **quiz_beruf**, quiz_fgkp, quiz_gkkp, quiz_erfahrung, quiz_status |
| **B — Quiz Einrichtung** | firstname\*, lastname\*, **name**, **jobtitle**, phone\*, email\*, **quiz_einrichtungstyp**, **quiz_bedarf**, quiz_schicht, **quiz_start** |
| **C — Bewerbung** | firstname\*, lastname\*, phone\*, email\*, **berufsgruppe\*** (radio, 8 Optionen), message |
| **D — Einrichtung** | firstname\*, lastname\*, **name**, **jobtitle**, phone\*, email\*, message |

`*` = Pflichtfeld. Beachte: **`company` gibt es nicht** — das Feld heißt `name`. Und Form A
kennt **kein** `message`; die Antworten haben dort eigene Felder.

### Offene Lücke, nur im Portal zu schließen

`hs_google_click_id` ist in **keinem** der vier Formulare definiert. Solange das so ist,
erfährt Google Ads nie, welche Anzeige eine Bewerbung gebracht hat — der Wert wird still
verworfen.

> Marketing → Formulare → Formular bearbeiten → Feld hinzufügen →
> `hs_google_click_id` → als **verstecktes Feld** → speichern. Für alle vier.

### Der Zugang

Private App **„Funnel-Pruefstand"**, Bereich **nur `forms`** — kein Zugriff auf Kontakte,
Deals oder sonstige Daten (Gegentest: `GET /crm/v3/objects/contacts` → **403**). Token liegt
lokal in `.env` (gitignored) und als Repository-Secret `HUBSPOT_TOKEN` für den Wächter.
