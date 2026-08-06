# Handoff — PageSpeed, SEO, Tracking, Barrierefreiheit

**Stand:** 2026-08-06 · **Deployed und verifiziert** — `main` auf `7a56e98`, alle Checks von `verify-production.mjs` gegen Produktion grün.

## Ergebnis nach dem Deploy

Je 5 Lighthouse-Läufe gegen die Live-Seite, Mobile, Median:

| | vorher | nachher | |
|---|---|---|---|
| Performance | 95 | **98** | +3 |
| LCP | 2,7 s | **2,0 s** | −0,7 s |
| TBT | 70 ms | **90 ms** | +20 ms |
| CLS | 0 | **0** | — |
| A11y / Best Practices / SEO | 100 / 100 / 100 | 100 / 100 / 100 | — |

Die 20 ms mehr Blocking Time sind plausibel die Folge des Consent-Fix (Abschnitt 2.1): die Google-Tags laufen jetzt mit erteilter Zustimmung und arbeiten tatsächlich, statt im abgelehnten Modus abzukürzen. Der Preis für korrekte Messung, mit 90 ms weit unter der 200-ms-Schwelle.

Der erste Nachher-Lauf zeigte 92 / LCP 3,2 s — kalter CDN-Cache direkt nach dem Deploy. Die vier folgenden lagen konstant bei 98.

**Rückfallebene:** `main` stand vor dem Merge auf `6b64e846af18c496b9d9bce9415a0385e3f31f12`.

## Welle 8 — Der bezahlte Funnel, vollständig nachgewiesen

Deployed als `02ae9f8`. Rückfallebene davor: `9f37ca9`.

### Der Defekt: unsere eigene CSP blockierte ein Ads-Tag

Auf **jeder** Seite, auch auf allen fünf Anzeigen-Landingpages:

```
[csp] Script  googleads.g.doubleclick.net/pagead/viewthroughconversion/10840367167/
              ?…&en=gtag.config&hn=www.googleadservices.com
```

`googleads.g.doubleclick.net` stand in `vercel.json` unter `img-src` und `connect-src`, aber nicht unter `script-src`. Folgen: der Konsolenfehler ließ `errors-in-console` durchfallen — **das waren die fehlenden vier Punkte bei Best Practices** — und das View-Through-Tag konnte seinen Cookie nicht setzen. Behoben, nach dem Deploy: null CSP-Blocks, leere Konsole, Best Practices 100.

### Was nachweislich funktioniert

Ende-zu-Ende gegen Produktion durchgespielt, mit abgefangenem HubSpot-Request — **kein echter Lead, keine echte Conversion entstanden**:

```
Anzeigenklick ?gclid=…&utm_*
  → sessionStorage: persos_gclid + alle vier persos_utm_*
  → Formular über die gerenderte Oberfläche abgesendet
  → HubSpot-Nutzlast: firstname, lastname, phone, email, berufsgruppe,
                      message, hs_google_click_id = <gclid>
                      context.pageUri trägt die volle URL inkl. UTMs
  → Weiterleitung auf /bewerbung_gesendet
  → Ads-Conversion: gclid dabei, gcs=G111, zwei Transportwege = EIN Ereignis
  → dataLayer-Kontext: form_id, lp_path, berufsgruppe
```

**Keine Conversion geht verloren, wenn Nutzer ablehnen:**

| Consent-Zustand | Conversion | `gcs` | GCLID dabei |
|---|---|---|---|
| Banner ignoriert | **ja** | G100 | **ja** |
| „Nur notwendige" | **ja** | G100 | **ja** |
| „Alle akzeptieren" | **ja**, 2 Wege | G111 | **ja** |

Bei abgelehnter Zustimmung sendet Consent Mode v2 cookielose Pings (`npa=1`), die Google modelliert.

**Der 504 auf `gtm.js`** war ein Ausfall bei Google. Der Container lädt wieder vollständig (`GTM-M9DJNV4`, `AW-10840367167`, `G-6MFS8PWBLZ`), dataLayer: `gtm.js → consent:default → consent:update → gtm.dom → gtm.load`. Ein `onerror`-Wiederholversuch wurde erwogen und **verworfen** — er fasst die sensibelste Zeile im Projekt an, der Auslöser war ein seltener Fremdausfall.

### Was ausdrücklich NICHT geprüft ist

- **Der Quiz-Funnel wurde nicht komplett durchgespielt.** Nur die Trigger-Invariante (`form_type` enthält `quiz`) ist getestet, nicht der mehrstufige Ablauf mit echter Absendung.
- **Ob HubSpot und Google die Anfragen annehmen.** Alle Tests fangen die ausgehenden Requests ab. Geprüft ist die Client-Seite: das Richtige wird gesendet, genau einmal, mit den richtigen Daten. Ein Blick in den HubSpot-Posteingang bleibt offen.
- **Die UTM-Parameter gehen nicht als eigene HubSpot-Felder mit** — nur die GCLID. Sie stecken im `context.pageUri`. Für den Offline-Conversion-Import reicht die GCLID; für Kampagnen-Auswertung direkt in HubSpot wären eigene Felder besser. Kein Defekt, aber eine Lücke.

## Welle 6 — Anfrageketten, toter Code, Bildübermittlung

Deployed als `cff1092`. Rückfallebene davor: `562b8e6`.

| | Welle 1–5 | Welle 6 |
|---|---|---|
| Performance (Median aus 5) | 98 | **99** |
| LCP | 2,0 s | **1,9 s** |
| Speed Index | — | **1,6 s** |
| TBT | 90 ms | 90 ms |
| Eigene Requests, Startseite | 41 | **36** |

| Audit | vorher | nachher |
|---|---|---|
| `image-delivery` | 0,5 — 7 KiB | **1 — erledigt** |
| `render-blocking` | 0,5 — **zwei** Dateien | 0,5 — **eine** Datei |
| `unused-javascript` | 0,5 — 208 KiB | 0,5 — 208 KiB *(unverändert: zu 100 % Google)* |
| `network-dependency-tree` | 0 | 0 |

**Was gebaut wurde**

1. **Toter Toaster entfernt.** Der `<Toaster />` lief per `client:idle` auf allen 63 Seiten, ohne dass irgendwo `toast()` oder `useToast()` aufgerufen wurde — er rendert eine leere Liste. Die beiden Chunks aus dem PageSpeed-Abhängigkeitsbaum (`toaster.B8E8…`, `index.hO61…`) gehörten beide dazu. Gewinn je Seite: 4 Requests, ~16 KB JS, 4,2 KB CSS (der Tailwind-Purge nimmt die Toast-Klassen mit).
2. **Logo als Palette-WebP:** 8.062 → **2.274 B** (−72 %). Kein `srcset` — siehe Anti-Carryover.
3. **Startseiten-CSS inline:** −111 B komprimiert **und** ein Render-blockierender Request weniger.

### Wo der Score wirklich hängt — PSI-Bericht `m5ttjcw8sx`, 06.08. 16:19 UTC

Mobil **92**, Desktop **97**. Vollständig ausgelesen, beide Formfaktoren.

| Metrik | Gewicht | Mobile | Desktop |
|---|---|---|---|
| First Contentful Paint | 10 % | 1,1 s — 0,99 | 0,3 s — 1,00 |
| Speed Index | 10 % | 1,7 s — **1,00** | 0,6 s — **1,00** |
| Largest Contentful Paint | 25 % | 1,2 s — **1,00** | 0,4 s — **1,00** |
| **Total Blocking Time** | **30 %** | **330 ms — 0,75** | **150 ms — 0,90** |
| Cumulative Layout Shift | 25 % | 0 — **1,00** | 0,001 — **1,00** |

**Vier von fünf Metriken stehen auf 1,00.** Verlorene Punkte: mobil 7,6 (davon 7,5 aus TBT), Desktop 3,0 (vollständig aus TBT). Barrierefreiheit, Best Practices und SEO jeweils 100.

Langlaufende Aufgaben, mobil, mit dem blockierenden Anteil über der 50-ms-Schwelle:

| Aufgabe | Dauer | blockierend |
|---|---|---|
| `gtag/js?id=G-6MFS8PWBLZ` | 191 ms | 141 ms |
| `gtm.js?id=GTM-M9DJNV4` | 156 ms | 106 ms |
| `gtag/js?id=AW-10840367167` | 131 ms | 81 ms |
| `gtm.js` (zweiter Block) | 98 ms | 48 ms |
| `www.persos-personal.de` | 70 ms | 20 ms |
| `www.persos-personal.de` | 66 ms | 16 ms |
| `gtm.js` (dritter Block) | 55 ms | 5 ms |
| | **Google 381 ms** | **eigen 36 ms** |

Seitenbilanz mobil: 822 KiB in 50 Requests. Eigen 42 Requests / 327 KiB, fremd **8 Requests / 495 KiB** — die drei Google-Loader allein 469 KiB (180 + 148 + 141).

**Gegenprobe, die das endgültig festnagelt:** fünf Lighthouse-Läufe gegen den echten Build mit blockierten Google-Domains ergaben **TBT = 0 ms in 5 von 5 Läufen**. Ohne Google erzeugt der eigene Code keine messbare Blockierzeit. Der einzige verbleibende Hebel steht in [ADS_HANDOFF.md](ADS_HANDOFF.md) Abschnitt 2.5 und ist eine Container-Entscheidung, keine Code-Änderung: fällt der AW-Loader weg, verschwinden 141 KiB und eine 131-ms-Aufgabe, also rund 81 ms TBT. Desktop käme damit auf 100.

**Was gemessen und verworfen wurde**

`experimentalMinChunkSize` (Rollup) sollte die Anfrageketten kürzen. Ergebnis: −5 bis −16 Requests je Seite, aber die Bytes lagen im Rauschen (±2–5 KiB) und die Danke-Seite wurde 12 KiB schwerer. Das Audit `network-dependency-tree` blieb in **beiden** Builds auf 0, die Kettentiefe bei 2 (nur 36 → 31 Knoten). Für rund ein Prozent Seitengewicht ein experimentelles Flag einzubauen, das ein Rollup-Update über 63 Seiten still umbauen kann, ist der falsche Handel. **Nicht erneut versuchen, ohne vorher zu messen.**

Vier Wellen Optimierung, gebaut und gemessen gegen den echten Build. Am **GTM-Container und am Google-Ads-Konto wurde nichts geändert** — das war die harte Vorgabe. Der komplette Konto-Teil liegt als Einladung in [ADS_HANDOFF.md](ADS_HANDOFF.md).

---

## 1. Boot-Manifest — Lesereihenfolge

1. **Dieses Dokument** vollständig.
2. `git log --oneline origin/main..HEAD` — die 5 Commits, jede Message trägt Messwerte und Begründung.
3. [ADS_HANDOFF.md](ADS_HANDOFF.md) — was am Ads-/GTM-Konto möglich wäre, mit Messwerten.
4. [scripts/verify-tracking.mjs](../scripts/verify-tracking.mjs) — automatischer Regressionstest des Conversion-Pfads.
5. [PAGESPEED-100-PLAN.md](PAGESPEED-100-PLAN.md) — Vorgänger-Dokument. **Enthält einen Fehler**, siehe Abschnitt 5.
6. [SEO_WAR_ROOM.md](SEO_WAR_ROOM.md) — Wettbewerbsanalyse vom 17.06., weiterhin gültig, nicht neu erheben.

---

## 2. Was gebaut und verifiziert ist

Fünf Commits, jeder einzeln zurückrollbar:

| Commit | Inhalt |
|---|---|
| `b25ded0` | **Welle 1** — Hero-Doppel-Download, ungenutzte Preloads, tote Chunks |
| `e8e432c` | **Welle 1b** — responsive Bildvarianten für React-Islands, Ads-Hero-Slideshow |
| `12b951c` | **Welle 2** — www kanonisch, Titel/Descriptions, JobPosting repariert |
| `7591096` | **Welle 3** — Tracking aktiviert, ohne GTM-/Ads-Eingriff |
| `4747370` | **Welle 4** — Kontrast, Überschriften-Reihenfolge, Radien-Skala |
| `9415cc8` | **Welle 5** — Consent-Klick erreichte Google nie (siehe Abschnitt 2.1) |

**Gemessene Ergebnisse** (Lighthouse 13.4.1, lokal gegen den echten Build):

| | vorher (live) | nachher |
|---|---|---|
| Startseite | 974 KB / 68 Req | **778 KB / 60 Req** |
| Hero-Bild Mobile | 2 × ~70 KB | **1 × 22,8 KB** |
| Ads-LP | 1.647 KB / 92 Req | **992 KB / 89 Req** |
| Ads-LP Bilder | 786 KB / 15 | **154 KB / 9** |
| `image-delivery` Ads-LP | 296 KiB | **19 KiB** |
| Titel/Descriptions über Google-Limit | 15 Seiten | **0 von 63** |
| Startseite `<h1>` | 2 | **1** |
| Accessibility Ads-LP | 90 | **100** |

Sichtprüfung: [_screens/welle-1/](_screens/welle-1/), [_screens/welle-1b/](_screens/welle-1b/), [_screens/welle-4/](_screens/welle-4/) — 18 Screenshots über 6 Seitentypen.

### 2.1 Der schwerwiegendste Fund: die Zustimmung erreichte Google nie

Aufgefallen beim Verifizieren gegen die **Live-Seite**, nicht beim Bauen. `CookieConsent.tsx` fragte `if (window.gtag)` ab, bevor es das Consent-Update schickte — und `window.gtag` existiert auf der Seite nicht (derselbe Grund wie bei Befund 3 unten). Die Bedingung war still falsch.

Gemessen am `gcs`-Parameter, Googles eigener Rückmeldung zum Consent-Status (`G100` = abgelehnt, `G111` = erteilt):

| Situation | Consent-Kommandos | `gcs` |
|---|---|---|
| Wiederkehrer, Zustimmung liegt in `localStorage` | `default → update` | **G111** |
| **Erstbesucher klickt „Alle akzeptieren"** | **nur `default`** | **kein Signal** |
| nächster Seitenaufruf danach | `default → update` | **G111** |

Der Seitenaufruf, in dem zugestimmt wird, lief also komplett im abgelehnten Modus weiter. Bei einem Anzeigenklick ist das genau die Landingpage mit `?gclid=` — dort wurde deshalb kein `_gcl_aw`-Cookie gesetzt, das die GCLID an die spätere Conversion bindet. Auf der Danke-Seite steht keine GCLID mehr in der URL, die Zuordnung zum bezahlten Klick lief über Modellierung statt über die echte Klick-ID.

**Nicht betroffen:** der Offline-Pfad. Die GCLID liegt unabhängig davon als `hs_google_click_id` in HubSpot — der Conversion-Import aus [ADS_HANDOFF.md](ADS_HANDOFF.md) Abschnitt 2.2 hätte auch vorher funktioniert.

Behoben über denselben dataLayer-Shim, mit dem Welle 3 die Events verschickt. Lokal gegen den echten Build verifiziert: `gcs` springt im **selben** Seitenaufruf auf G111.

### Drei Befunde, die erst beim Bauen auftauchten

1. **`/hero-mobile.webp` wurde mit `fetchpriority="high"` auf allen 63 Seiten vorgeladen**, gerendert aber nur auf der Startseite. 70 KB Hochprioritäts-Ballast pro bezahltem Klick.
2. **Der Ads-Hero ist eine 5-Bild-Slideshow, alle `inset-0` übereinander.** `loading="lazy"` greift dort nicht — es luden ~340 KB für ein sichtbares Bild.
3. **`window.gtag` existiert nicht.** Astro hoistet das Consent-Script in ein ES-Modul, dort ist `function gtag()` modul-lokal. [analytics.ts](../src/lib/analytics.ts) bringt deshalb einen eigenen Shim mit, der das Arguments-Objekt direkt in den `dataLayer` pusht. **Relevant fürs GTM-Setup:** ein Custom-HTML-Tag mit `window.gtag(...)` läuft ins Leere.

---

## 3. Zum Thema „der Score ist auf 80 gefallen"

**Der Score ist nicht schlechter geworden. Er wurde zweimal unterschiedlich gemessen.** Nachweis am 06.08., gegen dieselbe URL:

| Prüfung | Ergebnis |
|---|---|
| `last-modified` der Live-Startseite | **`Mon, 03 Aug 2026 15:59:12 GMT`** |
| `etag` / `content-length`, 6 Requests | konstant `3b093da0…` / `112481` |
| Git | 5 Commits unpushed, kein Remote-Branch enthält HEAD |
| Canonical live | `https://persos-personal.de/` (apex = alter Stand) |
| `/og-persos.png` live | **404** — die neue Datei war noch nicht deployed |
| Google-Skripte | unverändert — kein GTM-Container-Update |
| Serverantwort, 6 Messungen | TTFB 76–90 ms, alle `x-vercel-cache: HIT` |
| 5 Lighthouse-Läufe gegen live | 97–99, Spanne 2 Punkte |

Live lief zum Messzeitpunkt der Stand vom 3. August. Diese Arbeit kann die Ursache nicht gewesen sein. Es bleibt Varianz in Googles Testumgebung.

> **Merksatz:** Eine einzelne PSI-Zahl ist keine Messung, sondern eine Stichprobe. Median aus 5 Läufen bilden und jedes Mal einen **neuen** Test starten — ein `pagespeed.web.dev/analysis/<id>`-Link ist ein gespeicherter Report, kein frischer Lauf.

---

## 4. Deploy-Ablauf

### Warum Produktion und **nicht** Preview *(mit dem Owner entschieden)*

Der GTM-Trigger lautet „Page URL enthält `persos-personal.de/bewerbung_gesendet`":

| URL | Trigger greift |
|---|---|
| `www.persos-personal.de/bewerbung_gesendet` | **ja** |
| `persos-1-git-….vercel.app/bewerbung_gesendet` | **nein** |

Preview wäre doppelt schlechter: die Conversion ließe sich dort **prinzipiell nicht** testen, GTM würde aber trotzdem GA4-Pings von einer Fremd-Domain senden. Produktion erzeugt keinen fremden Hostnamen in GA4 und ist die einzige Umgebung, in der der Conversion-Pfad echt prüfbar ist.

### Was der Diff am Conversion-Pfad anfasst (geprüft)

| Bereich | Befund |
|---|---|
| GTM-Loader, Container-ID, Consent-Default | **unverändert** — einzige Ergänzung: `<link rel="preconnect">` |
| Redirect-Ziel `/bewerbung_gesendet` | **unverändert** in allen 10 Formularen |
| Ausgelieferter Host | **unverändert** — `astro site` betrifft nur Canonical/Sitemap/Schema |
| Quiz-Push | `event` und `form_type` erhalten, nur Zusatzfelder ergänzt |
| www-Umstellung vs. Trigger | `www.persos-personal.de/…` **enthält** `persos-personal.de/…` |

### Schritte

**1 — Baseline messen, bevor irgendetwas passiert.** *(am 06.08. erledigt)* Fünf Lighthouse-Läufe gegen die Live-Seite, Mobile:

| Perf | A11y | Best Practices | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|
| **95** (Median, Spanne 94–95) | 100 | 100 | 100 | **2,7 s** | **70 ms** | **0** |

Rückfallebene: `main` stand vor dem Merge auf `6b64e846af18c496b9d9bce9415a0385e3f31f12`.

**2 — PR statt Direkt-Push.** Branch pushen, PR gegen `main`. Vorher die aktuelle Produktions-Deployment-ID in Vercel notieren — das ist die Rückfallebene.

**3 — Merge, Deploy abwarten**, bis die Deployment-ID wechselt. Vercel deployt automatisch bei Push auf `main` ([DEPLOYMENT.md](DEPLOYMENT.md)), Build ca. 2–3 Minuten.

**4 — Conversion-Pfad verifizieren, VOR jeder Score-Messung:**

1. `https://www.persos-personal.de/pflege-jobs-berlin?gclid=TESTLAUF123`, Cookie-Banner **akzeptieren**
2. Bewerbungsformular mit Testdaten absenden
3. **HubSpot-Eingang** prüfen, inkl. `hs_google_click_id = TESTLAUF123`
4. Redirect auf `/bewerbung_gesendet` erfolgt
5. **Tag Assistant:** Ads-Conversion `AW-10840367167 / 8_3MCKbPjJEDEL_Ai7Eo` feuert **genau einmal**
6. dataLayer der Danke-Seite: `form_id`, `lp_path`, `berufsgruppe` vorhanden — **kein zweites** `form_submit_success`
7. Quiz absenden → Quiz-Conversion feuert weiter über `form_type` enthält `quiz`
8. GA4 DebugView: `cta_click` und `form_start` kommen an

> **Weicht Punkt 3, 5 oder 7 ab: sofort Rollback. Kein Nachbessern unter Zeitdruck.**

**5 — Erst danach Score messen.** Wieder 5 Läufe je Formfaktor, Median gegen Baseline.

### Rollback

Vercel → Deployments → vorheriges Produktions-Deployment → „Promote to Production". Sofort wirksam, ohne Git-Operation.
Feingranular: `git revert <commit>`. Die Wellen sind bewusst getrennt — Welle 3 (Tracking) ist isoliert zurücknehmbar, ohne Welle 1 zu verlieren. Siehe auch [ROLLBACK.md](ROLLBACK.md).

---

## 5. Anti-Carryover — was nicht wiederbelebt werden darf

- **[PAGESPEED-100-PLAN.md](PAGESPEED-100-PLAN.md) nicht als Ausgangspunkt nehmen.** Dort steht, Radix Select komme aus Header/Hero — **falsch**, es kam aus `FloatingCTA` (unbedingt gerendertes `lazy()`-Modal). Bereits behoben.
- **Kein Logo-`srcset`.** Wurde gemessen und zurückgenommen: die Variante lud *zusätzlich* zum Original, netto +3,8 KB statt −4,5 KB, weil Footer, ClinicsTeaser, LaraSection und die Modals dasselbe Logo ohne `srcset` verwenden. Begründung steht als Kommentar in [BaseLayout.astro](../src/layouts/BaseLayout.astro).
- **Die „Orange-Dublette" ist keine.** `hsl(27,96%,61%)` und `hsl(25,95%,53%)` sind die Tokens `--orange-400`/`--orange-500` und bilden den Marken-Gradienten. Nicht „vereinheitlichen".
- **`global.css` nicht weiter entschlacken.** 29 tote Regeln entfernt → CSS-Bundle sank um 162 Bytes. Tailwind purgte diese `@layer components`-Regeln ohnehin. Kein Hebel.
- **Marken-Tokens `--sky-500` / `--orange-500` nicht abdunkeln.** Für Text auf hellem Grund existieren `--sky-700` / `--orange-700`. Die Basis-Tokens tragen weiße Schrift auf farbiger Fläche.
- **Keine Preview-Deploys zur Verifikation** (Begründung in Abschnitt 4).
- **Keine breiten Such-und-Ersetzen-Läufe über Farbklassen.** Ein solcher Sweep hat 27 `hover:`-Zustände miterwischt und musste zurückgenommen werden. Immer nur die von Lighthouse konkret benannten Stellen.
- **Kein `experimentalMinChunkSize`.** Gemessen und verworfen, Begründung in Abschnitt „Welle 6".
- **Das Logo nicht für „schlecht kodiert" halten.** Ein Neukodieren mit q80 ergibt exakt dieselbe Größe. Der Gewinn kam allein über den Formatwechsel auf eine Farbpalette.
- **Das inline gelegte CSS nicht als TBT-Ursache verdächtigen.** Vermutet, geprüft, widerlegt: A/B über je fünf Lighthouse-Läufe mit blockierten Google-Domains ergab **TBT 0 ms in beiden Varianten**. Style & Layout 186 gegen 175 ms, Dokument-Bootup 348 gegen 343 ms — innerhalb des Rauschens. Das Inlining bleibt.
- **Lokale TBT-Messungen nur auf ruhiger Maschine.** Zwei *identische* Builds lieferten unter Last (load average 22) TBT-Werte zwischen 66 und 1237 ms. Vor einer A/B-Messung `uptime` prüfen und warten, bis der 1-Minuten-Wert unter etwa 6 liegt, sonst misst man die eigene Systemlast. Ebenso: verwaiste Headless-Chrome-Prozesse aus früheren Läufen einsammeln — aber **nicht** den Browser des Nutzers abschießen, der läuft mit Profil unter `~/Library`.
- **`git stash push <datei>` legt nichts an, wenn die Datei unverändert ist** — der spätere `pop` schlägt fehl und die vermeintliche Variante B ist in Wahrheit Variante A. Eine A/B-Messung ist erst gültig, wenn der Unterschied im Build nachgewiesen ist (hier: Anzahl der `<style>`-Blöcke und der CSS-Links im ausgelieferten HTML).
- **Nicht im Sekundentakt gegen die Live-Domain messen.** Ein Polling-Loop mit 15-Sekunden-Takt plus parallele Lighthouse-Läufe haben Vercels Bot-Schutz ausgelöst: die Domain lieferte für den messenden Client rund zehn Minuten lang HTTP 403 mit „Vercel Security Checkpoint". Echte Besucher waren nicht betroffen, es löste sich von selbst. Für Live-Messungen mindestens 45 Sekunden Abstand zwischen den Läufen.
- **Lokale Lighthouse-Zahlen sind keine PSI-Werte.** `astro preview` hat kein HTTP/2, keine Kompression und ist Single-Thread — Perf-Scores schwankten dort je nach Systemlast zwischen 63 und 98 auf derselben Seite. Übertragbar sind nur Byte-Zahlen und Audit-Listen.

---

## 6. Offene Owner-Entscheidungen

| # | Punkt | Status |
|---|---|---|
| B2 | **Zugang zu Tag Assistant und HubSpot.** Weitgehend entschärft: `scripts/verify-production.mjs` prüft den kompletten Client-seitigen Conversion-Pfad gegen die Live-Umgebung, indem es die ausgehenden Google-/HubSpot-Requests abfängt und abbricht. Übrig bleibt nur der Blick in den HubSpot-Posteingang. | weitgehend erledigt |
| B3 | **apex-Redirect 307 → 308.** Sitzt in der Vercel-Domain-Konfiguration, nicht in `vercel.json`. Für eine Domain-Kanonisierung gehört dort ein permanenter Redirect. | unabhängig |
| B4 | **Google-Search-Console-Export** (Queries + Pages + Länder, 12 Monate). Ohne diese Daten ist „welche Keywords greifen" nicht seriös beantwortbar — und wird auch nicht geraten. | blockiert SEO-Analyse |
| B5 | **Final URLs der Ads-Kampagnen** — zeigen sie auf apex statt www? Dann frisst jeder bezahlte Klick 135 ms Redirect (gemessen: apex TTFB 211 ms mit 307 vs. www 76 ms). Reiner Lesevorgang in der Ads-UI. | offen |

*B1 („deployt Vercel automatisch bei Push auf `main`?") ist geklärt: ja, siehe [DEPLOYMENT.md](DEPLOYMENT.md).*

---

## 7. Bekannte Lücken und Tech-Schuld

- **`/berlin/pflege-zeitarbeit`: rund 40 Kontraststellen.** Eigene Baustelle, bewusst nicht am Ende einer langen Sitzung angefasst. Die Job-Seite hat eine Reststelle.
- **Blog-Datumsangaben stehen auf April 2025.** Umdatieren ohne inhaltliche Überarbeitung wäre Geschichtsfälschung — Owner-Entscheidung.
- **`unsplashImage` in `jobsData.ts`** ist ein toter Fallback (alle 33 Jobs haben lokale Bilder). ~3 KB pro Job-Seite im Payload.
- **Kein Hostname-Guard am GTM-Loader.** Würde künftige Preview-/Localhost-Pings verhindern, fasst aber genau die Zeile an, die unangetastet bleiben sollte. Erst nach erfolgreichem Deploy besprechen.
- **`unused-javascript` bleibt bei ~207 KiB** — davon ~200 KiB GTM/gtag, nicht ohne Container-Eingriff reduzierbar. Siehe [ADS_HANDOFF.md](ADS_HANDOFF.md) Abschnitt 2.5.

---

## 8. Wiederverwendbare Werkzeuge

| Datei | Zweck |
|---|---|
| [scripts/verify-tracking.mjs](../scripts/verify-tracking.mjs) | Regressionstest des Conversion-Pfads über das Chrome-DevTools-Protokoll, ohne Zusatz-Dependency. Läuft gegen `astro preview`. Nach **jeder** Änderung an `analytics.ts`, `conversion.ts`, `BaseLayout` oder `bewerbung_gesendet.astro` laufen lassen. |
| [scripts/verify-ads-funnel.mjs](../scripts/verify-ads-funnel.mjs) | Ende-zu-Ende-Test des **bezahlten** Funnels gegen eine Live-Umgebung. Füllt das Formular über die gerenderte Oberfläche aus und schickt es ab — das deckt `verify-production.mjs` nicht ab. Prüft `hs_google_click_id` in der HubSpot-Nutzlast, die Weiterleitung, die Conversion mit GCLID und `gcs`, alle drei Consent-Zustände und alle fünf Landingpages. Nach außen geht nichts. **Zwei Fallen sind im Skript dokumentiert:** die Datenschutz-Checkbox ist eine Radix-Komponente (ein Klick auf das versteckte `input[type=checkbox]` ändert den Zustand **nicht**, die Validierung schlägt dann still fehl), und `Fetch.getRequestPostData` liefert bei `fetch()`-Bodies `null` — die Nutzlast ist nur über eine Überschreibung von `window.fetch` lesbar, abgelegt in `sessionStorage`, weil `onSubmit` danach weiterleitet. |
| [scripts/verify-production.mjs](../scripts/verify-production.mjs) | Derselbe Pfad, aber gegen eine **Live**-Umgebung — ohne Tag Assistant und ohne HubSpot-Zugang. Die ausgehenden Requests an Google und HubSpot werden per CDP abgefangen und abgebrochen: sichtbar wird, dass das Ads-Tag feuert, mit welchem Label und wie oft, aber nach draußen geht nichts. Kein Testlead, keine Testconversion. Prüft zusätzlich `gcs` (Consent-Status). **Grenze:** geprüft wird die Client-Seite, nicht ob Google und HubSpot die Anfrage anschließend annehmen. |
| [src/lib/imageVariants.ts](../src/lib/imageVariants.ts) + [ImageVariants.tsx](../src/components/shared/ImageVariants.tsx) | Bildvarianten für React-Islands. `getImage()` in der `.astro`-Seite, Map als ein Prop in den Island-Baum, `ResponsiveImg` hängt `srcset`/`sizes` an. Ohne Provider verhält es sich wie ein normales `<img>` — kein Aufrufer bricht. |
| [src/lib/seo.ts](../src/lib/seo.ts) | `jobSeoTitle()` verdichtet Berufsbezeichnungen auf die Suchform, garantiert ≤ 60 Zeichen. `clamp()` schneidet an der Wortgrenze. |
| [src/lib/conversion.ts](../src/lib/conversion.ts) | `pushFormSubmitSuccess()` — genau ein dataLayer-Push pro Absenden, `form_type` wird zuletzt gespreadet und kann von nichts überschrieben werden. |

**PSI-Berichte ohne API-Key vollständig auslesen.** Die PSI-Weboberfläche liefert den kompletten Lighthouse-Bericht als eingebetteten JSON-String mit aus — kein Rendern, kein Schlüssel nötig. Die API ist dafür unbrauchbar (`429`, Tageskontingent des öffentlichen Projekts erschöpft).

```js
// 1. HTML des Berichts holen (~1,5 MB)
//    curl -s "https://pagespeed.web.dev/analysis/<slug>/<id>?form_factor=mobile" -o psi.html
const html = fs.readFileSync('psi.html', 'utf8');
// 2. Der einzige AF_initDataCallback-Block (key: 'ds:0') enthaelt alles.
//    Google nutzt JS-Literale, kein striktes JSON — deshalb eval statt JSON.parse.
const data = eval('(' + html.match(/AF_initDataCallback\((\{.*?\})\);<\/script>/s)[1] + ')').data;
// 3. Rekursiv den String suchen, der den Bericht traegt. Es sind ZWEI Treffer:
//    Mobile und Desktop, unterscheidbar an configSettings.formFactor.
const found = [];
(function walk(n) {
  if (typeof n === 'string') { if (n.includes('"total-blocking-time"') && n.includes('categories')) found.push(n); return; }
  if (n && typeof n === 'object') for (const k in n) walk(n[k]);
})(data);
const reports = found.map((s) => JSON.parse(s));   // vollstaendige lighthouseResult-Objekte
```

Danach steht alles zur Verfügung: `categories`, jedes `audits[...]` mit `score` und `details`, `bootup-time` (CPU je Skript), `long-tasks`, `mainthread-work-breakdown`, `network-requests`, `resource-summary`.

**Verifikations-Kommandos:**

```bash
npm run build
npx astro preview --port 4399 &
node scripts/verify-tracking.mjs

npx lighthouse "https://www.persos-personal.de/" \
  --only-categories=performance,accessibility,best-practices,seo \
  --form-factor=mobile --screenEmulation.mobile \
  --output=json --output-path=./lh.json --quiet
```

---

## 9. Werkzeug-Stand

| | |
|---|---|
| Node-Tooling | Lighthouse 13.4.1 (via `npx`), sharp 0.33.5, Vercel CLI 52.0.0 |
| Chrome | headless + CDP funktionieren, kein Puppeteer nötig |
| PSI-API | **unbrauchbar ohne API-Key** — antwortet `429 / quota_limit_value: 0`. Für echte PSI-Zahlen die Weboberfläche nutzen. |
| `pagespeed.web.dev`-Links | **vollständig auslesbar** — siehe Rezept unten. Eine frühere Fassung dieses Dokuments behauptete das Gegenteil; das war falsch. |

---

## 10. Prozess-Learnings

1. **Erst prüfen, ob überhaupt deployed ist.** Die halbe Diskussion um „der Score ist schlechter" löste sich mit einem Blick auf `last-modified`.
2. **Jede Optimierung nachmessen statt annehmen.** Zwei eigene Regressionen wurden nur durchs Nachmessen gefangen: das Logo-`srcset` und der zu breite Farb-Sweep.
3. **Beim Tracking gegen den echten Build testen, nicht gegen die Absicht.** Dass `window.gtag` nicht existiert, war im Quelltext nicht sichtbar — nur im CDP-Lauf.
4. **Vorbefunde gegenprüfen.** Zwei Aussagen aus der eigenen Analyse waren falsch (Orange-Dublette, Herkunft von Radix Select), zwei Maßnahmen brachten nichts (global.css, Logo-`srcset`). Das gehört ins Handoff, nicht unter den Teppich.
