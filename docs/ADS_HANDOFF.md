# Übergabe an Google Ads / GTM

**Stand:** 2026-08-06 · **Kontext:** Am Code wurde alles gebaut, was ohne Konto-Zugriff möglich ist.
**Am GTM-Container und am Google-Ads-Konto wurde NICHTS geändert.** Kein Tag, kein Trigger, keine Einstellung.

Dieses Dokument ist eine Einladung, keine Aufgabenliste mit Frist. Die Daten liegen ab sofort bereit — wer sie nutzen will, kann jederzeit andocken.

---

## 1. Was sich am Code geändert hat (und warum nichts brechen kann)

### 1.1 `trackEvent()` war eine leere Hülle

`src/lib/analytics.ts` hat in Produktion **nichts** gesendet — 30 Aufrufstellen im Code, alle wirkungslos. Damit waren `cta_click`, `form_start`, `phone_click`, `job_view`, `modal_open`, `form_error` und `quiz_complete` komplett unsichtbar.

Jetzt geht jedes Event per gtag-Kommando in den dataLayer:

```
["event", "cta_click", { "label": "floating-bewerben", "send_to": "G-6MFS8PWBLZ" }]
```

**Warum das keine Ads-Conversion auslösen kann:**

| Schutz | Wirkung |
|---|---|
| `send_to: "G-6MFS8PWBLZ"` | Begrenzt jedes Event ausdrücklich auf das GA4-Property. `AW-10840367167` wird nicht erreicht. |
| Eventnamen | Keiner heißt `conversion`, keiner trägt ein Conversion-Label. |
| Conversion-Pfad | Der URL-Trigger auf `/bewerbung_gesendet` ist unberührt. |
| Consent Mode | Unverändert. Bei `analytics_storage: denied` werden Events modelliert, nicht gespeichert. |

> **Nebenbefund beim Testen:** `window.gtag` existiert auf der Seite gar nicht. Astro hoistet das Consent-Script in ein ES-Modul, dort ist `function gtag()` modul-lokal. Der Code bringt deshalb einen eigenen Shim mit, der das Arguments-Objekt direkt in den `dataLayer` pusht — genau wie das offizielle gtag-Snippet. Falls jemand in GTM oder in einem Custom-HTML-Tag `window.gtag(...)` aufruft: **das läuft ins Leere.**

**Ohne euer Zutun sind ab dem nächsten Deploy in GA4 sichtbar:** `cta_click`, `form_start`, `form_submit`, `form_error`, `phone_click`, `job_view`, `modal_open`, `modal_close`, `navigation`, `quiz_complete`.

### 1.2 Die Conversion hat jetzt Kontext

Bisher pushten alle 8 Formulare und beide Quizze dasselbe kontextlose `{ event: "form_submit_success" }`. Nicht auswertbar war: von welcher Landingpage, aus welchem Formular, für welche Berufsgruppe.

Jetzt trägt derselbe **eine** Push zusätzliche Schlüssel:

```json
{
  "event": "form_submit_success",
  "form_id": "karriere_bewerbung",
  "lp_path": "/pflege-jobs-berlin",
  "berufsgruppe": "Pflegefachkraft (3-jährig)",
  "job_slug": "fgkp-its"
}
```

Dieselben Werte werden per `sessionStorage` auf die Danke-Seite getragen und dort **vor `gtm.js`** erneut in den dataLayer geschrieben — sie stehen also bereit, wenn der Conversion-Tag feuert. Es wird dabei **kein Event** gepusht, nur Variablen. Doppelzählung ist ausgeschlossen (per Test verifiziert).

**Die vorhandenen `form_id`-Werte:**

`karriere_bewerbung` · `quick_apply_modal` · `job_sidebar_form` · `kliniken_anfrage` · `leistung_anfrage` · `recruiting_apply` · `kontakt_pflegekraft` · `kontakt_einrichtung` · `quiz_pflegekraft` · `quiz_einrichtung`

### 1.3 Do-not-break-Invariante (bitte beim nächsten Container-Umbau beachten)

Der Trigger **„Google Ads Conversion-Tracking (Quiz)"** hängt am Custom Event `form_submit_success` mit `form_type` *enthält* `quiz`. Deshalb gilt im Code:

- Es bleibt bei **genau einem** Push pro Absenden.
- `event` wird nicht umbenannt.
- `form_type` wird durchgereicht und zuletzt gesetzt, kann also von nichts überschrieben werden.
- Nicht-Quiz-Formulare setzen niemals ein `form_type`, das `quiz` enthält.

Regressionstest dafür: `node scripts/verify-tracking.mjs` (siehe Abschnitt 4).

---

## 2. Was ihr im Konto tun könnt — nach Wirkung sortiert

### 2.1 Enhanced Conversions for Leads *(größter Einzelhebel)*

Schließt Consent- und iOS-Lücken, indem gehashte E-Mail/Telefonnummer mitgesendet werden. Die Felder liegen beim Submit bereits vor.
→ Ads-UI: Conversion-Aktion → Enhanced Conversions aktivieren, Methode „Google Tag Manager".

### 2.2 Offline-Conversion-Import *(die eigentliche Geldmetrik)*

Aktuell optimiert Google auf **abgeschickte Formulare**. Interessant ist aber **besetzte Schichten**.
Die GCLID liegt bereits als `hs_google_click_id` in HubSpot. Damit lassen sich zwei zusätzliche Conversion-Aktionen zurückspielen:

| Conversion-Aktion | Quelle | Zweck |
|---|---|---|
| `Vorstellungsgespräch` | HubSpot-Stage | Qualitätssignal, kurze Latenz |
| `Einsatzstart` | HubSpot-Stage | Der tatsächliche Umsatzmoment |

Erst damit lernt Smart Bidding, welche Klicks wirklich etwas wert sind.

### 2.3 Getrennte Conversion-Aktionen statt einer Sammel-Conversion

Heute zählt jede der 10 Formularquellen gleich viel — eine B2B-Klinikanfrage genauso wie eine Sitzwachen-Bewerbung. Mit `form_id` und `berufsgruppe` im dataLayer lassen sich getrennte Aktionen bauen und primär/sekundär sauber trennen.

### 2.4 Conversion-Werte

Bewusst **kein `value`** im Code: Was eine Bewerbung wert ist, hängt an der Marge je Vermittlung. Das ist eine Geschäftsentscheidung, keine aus dem Code ableitbare Zahl. Die Berufsgruppe wird mitgeschickt — die Bewertung gehört ins Ads-Konto.

### 2.5 Drei gtag-Loader auf zwei reduzieren *(reine Performance)*

Gemessen laden aktuell **drei** Google-Tag-Loader, seriell:

| Datei | Größe | Zeitfenster |
|---|---|---|
| `gtm.js?id=GTM-M9DJNV4` | 155 KB | 176 → 405 ms |
| `gtag/js?id=AW-10840367167` | 147 KB | 428 → 571 ms |
| `gtag/js?id=G-6MFS8PWBLZ` | 185 KB | 435 → 573 ms |

Der AW-Loader existiert nur, weil neben dem GA4-Konfigurationstag ein **separates** „Google-Tag AW-10840367167" angelegt ist. Das AW-Ziel lässt sich stattdessen als sekundäres Ziel am GA4-Google-Tag konfigurieren.
→ Spart einen ~147-KB-Loader und rund 69 ms Scripting. **Keine Code-Änderung nötig, kein Conversion-Risiko.**

### 2.6 GA4-Custom-Dimensions *(euer GA4-Konto, nicht das Ads-Konto)*

Damit `lp_path`, `form_id`, `berufsgruppe` und `job_slug` in Berichten auswertbar werden, müssen sie in GA4 als benutzerdefinierte Dimensionen registriert werden. Gesendet werden sie ab sofort.

### 2.7 Anruf-Conversions prüfen

`www.gstatic.com/wcm/loader.js` und `call-tracking_9.js` laden — der Nummern-Swap ist also aktiv. Klicks auf `tel:`-Links waren bisher trotzdem unsichtbar, weil `trackEvent` nichts gesendet hat. Ab jetzt kommt `phone_click` in GA4 an. Bitte gegenprüfen, ob die Anruf-Conversion im Ads-Konto sauber zählt.

### 2.8 Remarketing-Zielgruppe „Formular gestartet, nicht abgeschickt"

Vorher nicht baubar, weil `form_start` nie gesendet wurde. Jetzt möglich.

---

## 3. Was ihr im Blick behalten solltet — außerhalb des Trackings

- **Final URLs der Kampagnen.** Zeigen sie auf `persos-personal.de` (ohne www)? Dann frisst jeder bezahlte Klick einen Redirect-Hop. Kanonisch ist ab jetzt `https://www.persos-personal.de`. Ausgeliefert wurde www schon vorher — für GTM und die GCLID-Attribution ändert sich nichts.
- **Der apex-Redirect ist ein 307 (temporär).** Für eine Domain-Kanonisierung gehört dort ein 308. Das ist ein Toggle im Vercel-Dashboard, kein Code.
- **Die 5 Ads-Landingpages sind messbar leichter geworden:** 1.647 KB → 991 KB, Bilder 786 KB → 154 KB. Das zahlt nicht auf den Quality Score ein (der PSI-Score ist kein QS-Input, der frühere „Mobile-Speed-Score" wurde 2019 abgeschafft) — aber auf die Absprungrate vor dem Formular.

---

## 4. Regressionstest vor jedem Deploy

```bash
npm run build
npx astro preview --port 4399 &
node scripts/verify-tracking.mjs
```

Prüft automatisch:

- `cta_click` landet im dataLayer, mit `send_to` auf GA4 begrenzt
- Conversion-Kontext erreicht die Danke-Seite **vor** `gtm.js`
- **kein** doppeltes `form_submit_success`
- Quiz-Invariante: `event` unverändert, `form_type` enthält weiterhin `quiz`

**Zusätzlich manuell nach jedem Deploy** (das kann kein Script abnehmen):

1. Test-Bewerbung über `/pflege-jobs-berlin` absenden
2. HubSpot-Eingang bestätigen
3. Im Tag-Assistant prüfen, dass die Ads-Conversion auf `/bewerbung_gesendet` feuert — **genau einmal**
4. Quiz absenden → Quiz-Conversion feuert weiterhin

Verschlechtert sich einer dieser vier Punkte, gehört der Tracking-Commit zurückgerollt. Er ist bewusst klein gehalten.
