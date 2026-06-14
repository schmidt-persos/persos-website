# Google Ads Strategie

## Account-Daten

- **Conversion-ID:** `AW-10840367167`
- **Conversion-Label:** `8_3MCKbPjJEDEL_Ai7Eo`
- **Conversion-Name:** Lead-Formular senden
- **Google Ads Account:** Persos MCC

## Kampagnen-Struktur

### Landing Pages pro Keyword-Gruppe

| Keyword-Gruppe | Landing Page | Ziel |
|---|---|---|
| Pflege Jobs Berlin | `/pflege-jobs-berlin` | Breite Pflegekräfte-Zielgruppe |
| Zeitarbeit Pflege Berlin | `/zeitarbeit-pflege-berlin` | Zeitarbeit-Interessierte |
| Pflegeleasing Berlin | `/pflegeleasing-berlin` | Pflegeleasing-Suchende |
| Krankenschwester Berlin | `/krankenschwester-berlin` | GKP weiblich |
| Krankenpfleger Berlin | `/krankenpfleger-berlin` | GKP männlich |

### Conversion-Ziel

Jeder Aufruf von `/bewerbung_gesendet` nach einem Formular-Submit zählt als Conversion.

## Conversion-Tracking Setup

### Was in Google Ads konfiguriert sein muss

1. Conversion-Aktion "Lead-Formular senden" angelegt
2. Conversion-ID und Label korrekt
3. Conversion-Fenster: 30 Tage (empfohlen)
4. Zählmethode: Eine pro Klick (nicht pro Impression)
5. Attribution: Datengetrieben oder Letzter Klick

### Was in GTM konfiguriert sein muss

- Tag: Google Ads Conversion-Tracking
- Trigger: Page URL enthält `/bewerbung_gesendet`
- Conversion-Verknüpfungs-Tag auf allen Seiten
- Beide Domains in GTM konfiguriert

## GCLID-Flow

```
User klickt Google Ads Anzeige
→ URL: persos-personal.de/pflege-jobs-berlin?gclid=ABC123
→ useTrackingParams() speichert gclid in sessionStorage
→ User füllt Formular aus
→ Submit: hs_google_click_id = "ABC123" an HubSpot
→ HubSpot verknüpft Lead mit Google Ads
→ Redirect: /bewerbung_gesendet
→ GTM Conversion-Tag feuert
→ Google Ads erhält Conversion-Signal
```

## Landing Page Best Practices (umgesetzt)

### Hero-Bereich
- Keyword in H1 (z.B. "Pflege Jobs in Berlin")
- Klarer CTA: "Jetzt in 30 Sekunden bewerben"
- Trust-Signale direkt sichtbar (Google-Bewertung, Einrichtungen, Schichten)

### Trust-Cards
- Außertarifliche Vergütung
- Wunschdienstplan
- Persönliche Betreuung

### FAQ (SEO + Conversion)
- Keyword-relevante Fragen
- Kategorie-Filter (Gehalt / Dienstplan / Einstieg)
- Google Review eingebettet

### Formular
- `KarriereBewerbung` mit vorausgefüllter Berufsgruppe
- Kein Lebenslauf, kein Anschreiben
- "Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben."

## Quality Score Optimierung

### Message Match
Jede Landing Page matcht exakt das Keyword:
- Keyword "Krankenschwester Berlin" → H1 "Krankenschwester / Pflegefachkraft in Berlin"
- Keyword "Pflegeleasing Berlin" → H1 "Pflegeleasing in Berlin"

### noIndex auf allen 5 Seiten
Ads-Seiten sind noIndex — kein SEO-Kannibalisierungsrisiko.

## Was noch aussteht

- Remarketing-Kampagne für Seitenbesucher ohne Conversion
- Zielgruppen-Ausschluss: Bestehende HubSpot-Kontakte
- Anzeigen-Erweiterungen: Sitelinks zu Job-Kategorien
