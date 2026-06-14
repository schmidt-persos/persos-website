# Google Ads Landing Pages

## Übersicht

Alle 5 Seiten sind `noIndex` und nicht in der Sitemap.
Sie verwenden `FuerFachkraeftePage` mit zusätzlichen Ads-Sektionen.

## Die 5 Seiten

| Slug | Keyword | adsKeywordShort | stat | statLabel |
|---|---|---|---|---|
| `/pflege-jobs-berlin` | Pflege Jobs Berlin | Pflegefachkraft | 200+ | Berliner Einrichtungen |
| `/zeitarbeit-pflege-berlin` | Zeitarbeit Pflege Berlin | Pflegekraft Zeitarbeit | 48h | Bis zum Einsatzstart |
| `/pflegeleasing-berlin` | Pflegeleasing Berlin | Pflegeleasing | 60% | Über Tariflohn möglich |
| `/krankenschwester-berlin` | Krankenschwester Berlin | Krankenschwester | 4,9 | Google Bewertung |
| `/krankenpfleger-berlin` | Krankenpfleger Berlin | Krankenpfleger | 48h | Bis zum Einsatzstart |

## Seitenaufbau (Reihenfolge)

1. **Hero** — headline + subheadline + badge (aus Props)
2. **BenefitsShowcase** — Standard
3. **LaraSection** — Standard
4. **BerufsgruppenTabs** — Job-Listings
5. **AdsLandingSection** — Wir suchen dich + Stat + Trust Cards + CTA Button
6. **FAQ** — revolutioniert (dunkles Panel, Kategorie-Filter)
7. **ProcessSection** — 3 Schritte zum Traumjob
8. **KarriereBewerbung** — mit `defaultBerufsgruppe="Pflegefachkraft (3-jährig)"`
9. **Final CTA** — Standard

## Props-Struktur (Astro-Seite)

```astro
<FuerFachkraeftePage
  client:load
  headline="Pflege Jobs in Berlin"
  subheadline="Für Pflegefachkräfte mit außertariflicher Bezahlung..."
  badge="Pflege Jobs Berlin"
  hideFaq={true}
  showAdsSections={true}
  adsKeywordShort="Pflegefachkraft"
  adsKeywordPlural="Pflegefachkräfte"
  adsStat="200+"
  adsStatLabel="Berliner Einrichtungen"
  adsSubheadline="..."
  adsTrustCards={[...]}
  adsFaqs={[...]}
/>
```

## Komponenten

- **AdsLandingSection:** `src/components/ads/AdsLandingSection.tsx`
- **FuerFachkraeftePage:** `src/components/pages/FuerFachkraeftePage.tsx`
- Ads-Seiten: `src/pages/[slug].astro`

## FAQ-Kategorien

Jede Ads-Seite hat 3 FAQs mit Kategorien:
- **Gehalt** — außertarifliche Vergütung, TV GVP Grundlohn
- **Dienstplan** — Wunschdienstplan, Wahl
- **Einstieg** — Geschwindigkeit, Bewerbungsprozess

Google Review eingebettet nach FAQ-Item 3 (nur bei "Alle"-Filter).

## SEO-Abschnitt

Jede Seite hat einen SEO-Text-Block am Ende (noindex aber für Crawling und AEO):
- Keyword-spezifisch
- Keine Versprechungen
- Verweis auf Berliner Markt-Situation

## KarriereBewerbung auf Ads-Seiten

`defaultBerufsgruppe` wird aus `adsKeywordShort` gemappt:
- Krankenschwester / Krankenpfleger / Pflegefachkraft → `Pflegefachkraft (3-jährig)`
- Pflegeleasing / Pflegekraft Zeitarbeit → `Pflegefachkraft (3-jährig)`

User sieht Feld vorbelegt, kann es aber ändern.
