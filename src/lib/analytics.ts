/**
 * Ereignis-Tracking Richtung GA4.
 *
 * Warum gtag() und nicht ein eigener dataLayer-Push:
 * BaseLayout definiert den gtag-Shim bereits global, GTM laedt anschliessend
 * gtag/js?id=G-6MFS8PWBLZ. Damit ist GA4 auf jeder Seite aktiv und verarbeitet
 * denselben dataLayer. Ein gtag('event', …) landet dadurch direkt in GA4 —
 * OHNE dass im GTM-Container ein einziger Trigger oder Tag angelegt werden muss.
 *
 * Sicherheitsnetz gegen versehentliche Ads-Conversions:
 *  - `send_to` begrenzt jedes Event ausdruecklich auf das GA4-Property. Das
 *    Ads-Konto AW-10840367167 wird nicht erreicht.
 *  - Kein Eventname heisst "conversion", keiner traegt ein Conversion-Label.
 *  - Der bestehende Conversion-Pfad (URL-Trigger auf /bewerbung_gesendet)
 *    bleibt unberuehrt.
 *
 * Consent Mode greift unveraendert: bei analytics_storage: 'denied' werden die
 * Events modelliert statt gespeichert. Feuert ein Event, bevor gtag/js geladen
 * ist, landet es ueber den Shim im dataLayer und wird nachtraeglich verarbeitet.
 *
 * Vorher war diese Funktion eine leere Huelle: 30 Aufrufstellen im Code, die in
 * Produktion nichts gesendet haben.
 */

const GA4_MEASUREMENT_ID = "G-6MFS8PWBLZ";

type EventName =
  | "cta_click"
  | "form_start"
  | "form_submit"
  | "form_error"
  | "job_view"
  | "phone_click"
  | "navigation"
  | "quiz_complete"
  | "modal_open"
  | "modal_close"
  // Ratgeber-Artikel (Konzept 28.09.2026, Dossier §8): Klick zum Bewerbungsweg mit Position,
  // Stundenlohn-Check (nur Ergebnis ueber/unter, nie der Betrag), Gespraechszettel.
  | "article_cta_click"
  | "rg_check"
  | "rg_zettel";

interface EventData {
  category?: string;
  label?: string;
  value?: string | number;
  [key: string]: unknown;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Eigener gtag-Shim statt window.gtag.
 *
 * Der Shim aus BaseLayout (`function gtag(){dataLayer.push(arguments)}`) steht
 * in einem Script, das Astro in ein Modul hoistet — dort ist die Funktion
 * modul-lokal, `window.gtag` existiert also NICHT. Ein Aufruf `window.gtag?.()`
 * waere still wirkungslos geblieben (per CDP gegen den echten Build geprueft).
 *
 * gtag.js liest die Kommandos aus dem dataLayer und erwartet dort ein echtes
 * Arguments-Objekt, kein Array — deshalb bewusst `function` statt Arrow.
 */
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/**
 * Zustimmung an Google weiterreichen (Consent Mode v2).
 *
 * Warum das hier steht und nicht in CookieConsent.tsx:
 * Dort stand `if (window.gtag) gtag('consent','update',…)` — und window.gtag
 * existiert nicht (siehe Kommentar am Shim oben). Die Bedingung war still
 * falsch, der Klick auf "Alle akzeptieren" erreichte Google also NIE. Erst der
 * naechste Seitenaufruf holte die Zustimmung ueber das Inline-Script in
 * BaseLayout nach, das localStorage liest.
 *
 * Messbare Folge auf der Live-Seite (per CDP am gcs-Parameter geprueft):
 * der Seitenaufruf, in dem zugestimmt wird, lief vollstaendig auf gcs=G100.
 * Bei einem Anzeigenklick ist das genau die Landingpage mit ?gclid= — dort
 * wurde deshalb kein _gcl_aw-Cookie gesetzt, das die GCLID an die spaetere
 * Conversion bindet. Auf der Danke-Seite steht keine GCLID mehr in der URL.
 *
 * Die vier Signale sind bewusst identisch mit dem Inline-Script in
 * BaseLayout.astro. Vorher granteten die beiden Stellen unterschiedlich viel
 * (dort vier Signale, hier zwei) — je nachdem ob Erst- oder Folgebesuch.
 */
export function grantConsent() {
  if (typeof window === "undefined") return;
  try {
    gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  } catch {
    // Zustimmung darf niemals die Seite kippen.
  }
}

export function trackEvent(name: EventName, data?: EventData) {
  if (import.meta.env.DEV) {
    console.log(`[Analytics] ${name}`, data);
  }
  if (typeof window === "undefined") return;

  try {
    gtag("event", name, {
      ...data,
      send_to: GA4_MEASUREMENT_ID,
    });
  } catch {
    // Tracking darf niemals die Seite kippen.
  }
}
