# Bugs & Fixes — Vollständige Dokumentation

Alle kritischen Probleme die wir identifiziert und gelöst haben.
Dieses Dokument ist das wertvollste für die Zukunft.

---

## BUG-01: vercel.json vs public/_headers

**Problem:** Wir haben CSP-Fixes in `public/_headers` gemacht — sie haben nie gewirkt.
Vercel bevorzugt `vercel.json` gegenüber `public/_headers`. Alle Headers in `vercel.json` überschreiben `public/_headers` komplett.

**Symptom:** GTM-iframe blockiert, Conversion-Pixel blockiert, kein Tracking.

**Fix:** Alle CSP-Änderungen immer in `vercel.json` machen. `public/_headers` ist irrelevant.

**Datei:** `vercel.json` → `headers` Array → `Content-Security-Policy`

---

## BUG-02: frame-src: 'none' blockiert GTM

**Problem:** Alte `vercel.json` hatte `frame-src: 'none'` — das blockiert den GTM-Noscript-iframe vollständig.

**Symptom:** GTM lädt aber Tags feuern nicht zuverlässig. Kein Conversion-Tracking.

**Fix:**
```
frame-src: https://www.googletagmanager.com https://bid.g.doubleclick.net
```

---

## BUG-03: Consent Mode v2 Default fehlte

**Problem:** Kein `gtag('consent', 'default', {...})` vor GTM-Script. Google behandelt alle User als hätten sie abgelehnt.

**Symptom:** Conversions werden nicht gezählt auch wenn User dem Cookie-Banner zustimmt.

**Fix:** In `BaseLayout.astro` und `QuizLayout.astro` direkt vor GTM-Script:
```js
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500,
});
```

---

## BUG-04: jobtitle statt berufsgruppe gesendet

**Problem:** Wir haben `name: "jobtitle"` gesendet. Das Formular in HubSpot hat die Custom Property `berufsgruppe`. HubSpot hat das Feld still verworfen.

**Symptom:** Berufsgruppe kommt nie in HubSpot an, keine Fehlermeldung.

**Fix:** In allen 9 Submit-Handlern `name: "jobtitle"` → `name: "berufsgruppe"`.

---

## BUG-05: Slug-Mapping kurze Werte matchen nicht HubSpot-Dropdown

**Problem:** Job-Seiten haben kurze Werte gesendet (`GKP`, `OTA`, `FGKP ITS`). Diese existieren nicht als Dropdown-Optionen in HubSpot.

**Symptom:** Wenn HubSpot-Property auf Dropdown umgestellt wird, werden alle Submissions von Job-Seiten abgelehnt.

**Fix:** `SLUG_TO_QUAL` Mapping in `JobDetailPage.tsx` auf exakte HubSpot-Dropdown-Werte umgestellt:
```js
"fgkp-its" → "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)"
```

---

## BUG-06: Zwei Vercel-Accounts deployen dasselbe Repo

**Problem:** Zwei verschiedene Vercel-Accounts hatten `athleticbmx-bot/persos-1` verbunden. Vercel erkannte Domain-Konflikt.

**Symptom:** HTTP 403 auf `persos-personal.de`.

**Fix:** Im falschen Account das Repo disconnecten (Settings → Git → Disconnect), dann im richtigen Account neu verbinden und Test-Push machen um Webhook neu zu registrieren.

---

## BUG-07: gclid außerhalb des fields-Arrays

**Problem:** GCLID stand auf falscher JSON-Ebene außerhalb von `fields`.

**Symptom:** HubSpot hat alle Submissions verworfen ohne Fehlermeldung.

**Fix:** `hs_google_click_id` korrekt innerhalb des `fields`-Arrays platzieren.

---

## BUG-08: pageName war Label statt URL

**Problem:** `pageName: "Karriere Bewerbung"` — in der HubSpot-E-Mail stand nur der Label, nicht die Herkunfts-URL.

**Symptom:** Man konnte in E-Mail-Benachrichtigungen nicht sehen von welcher Seite der Lead kam.

**Fix:**
```js
pageName: typeof window !== "undefined" ? window.location.href : ""
```

---

## BUG-09: Umlaute in Astro-Props verloren

**Problem:** `adsKeywordPlural="Pflegefachkräfte"` in Astro-Datei korrekt — aber beim Rendern kam `Pflegefachkrafte` ohne `ä` an.

**Ursache:** `keywordPlural` fehlte im React-Destructuring der Komponente.

**Symptom:** FAQ-Headline zeigte `Was Pflegefachkrafte wirklich wissen wollen`.

**Fix:** `keywordPlural` in Interface und Destructuring von `AdsLandingSection` explizit eingetragen.

---

## BUG-10: Domains nicht in GTM konfiguriert

**Problem:** GTM erkannte zusätzliche Domains (`www.persos-personal.de` und `persos-personal.de`). Container Quality: Urgent.

**Symptom:** GCLID-Cookie-Attribution bricht — Conversions werden gezählt aber keinem Klick zugeordnet.

**Fix:** In GTM beide Domains konfigurieren (Configure your domains im Diagnostics-Panel). Muss von GTM-Admin `timo.fegeler@gmail.com` erledigt werden.

---

## BUG-11: QuickApplyModal Step-2-Felder im DOM-Problem

**Problem:** `trigger(["vorname","nachname","telefon","email","berufsgruppe"])` in Step 1 — Step-2-Felder waren noch nicht im DOM → Weiter-Button blockierte still.

**Fix:** In Step 1 nur Step-1-Felder in `trigger()` aufrufen.

---

## BUG-12: KarriereBewerbung auf Ads-Seiten ohne defaultBerufsgruppe

**Problem:** `<KarriereBewerbung />` ohne `defaultBerufsgruppe` auf Ads-Seiten → leerer Berufsgruppe-Wert → HubSpot lehnte Submission ab wenn Dropdown-Pflichtfeld.

**Fix:**
```jsx
<KarriereBewerbung defaultBerufsgruppe="Pflegefachkraft (3-jährig)" />
```

---

## BUG-13: Telefon optional in KontaktPage

**Problem:** KontaktPage hatte `telefon: z.string().optional()` — Leads kamen ohne Telefonnummer.

**Fix:**
```js
telefon: z.string().trim().min(1, "Telefonnummer ist erforderlich").max(30)
```

---

## BUG-14: HubSpot-Dropdown-Mismatch nach Property-Umstellung

**Problem:** HubSpot-Property `berufsgruppe` auf Dropdown umgestellt — alle Submissions mit Werten die nicht exakt in der Liste stehen werden still abgelehnt.

**Symptom:** Submissions kommen gar nicht mehr an, kein Fehler sichtbar.

**Fix:** Exakte Werte in `src/lib/berufsgruppen.ts` müssen 1:1 mit HubSpot-Dropdown-Optionen übereinstimmen. Zeichen für Zeichen inklusive Umlaute, Klammern, Schrägstriche.

---

## BUG-15: JobSidebarForm vs KarriereBewerbung auf Job-Seiten

**Problem:** Job-Seiten hatten eigenes `JobSidebarForm` mit weniger Feldern. Nachname und Arbeitsmodell kamen nie an.

**Fix:** `JobSidebarForm` durch `KarriereBewerbung` ersetzt. `defaultBerufsgruppe` aus Slug-Mapping übergeben.

---

## BUG-16: Berufsgruppen-Liste nicht zentral — Inkonsistenz

**Problem:** `KarriereBewerbung` und `QuickApplyModal` hatten je eigene Berufsgruppen-Listen die sich unterschieden.

**Fix:** Zentrale Datei `src/lib/berufsgruppen.ts` — beide importieren von dort.
