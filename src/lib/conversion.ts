/**
 * Kontext fuer den Conversion-Push.
 *
 * Bisher pushten alle 8 Formulare und beide Quizze dasselbe kontextlose
 * `{ event: "form_submit_success" }` und leiteten auf /bewerbung_gesendet.
 * Damit war nicht auswertbar, VON WELCHER Landingpage, aus WELCHEM Formular und
 * fuer WELCHE Berufsgruppe eine Conversion kam.
 *
 * ── Do-not-break-Invariante ──────────────────────────────────────────────────
 * Der GTM-Trigger "Google Ads Conversion-Tracking (Quiz)" haengt am Custom Event
 * `form_submit_success` mit `form_type` *enthaelt* `quiz`. Deshalb:
 *   - Es bleibt bei GENAU EINEM Push pro Absenden (zwei wuerden doppelt zaehlen).
 *   - `event` wird nicht umbenannt.
 *   - `form_type` wird durchgereicht und zuletzt gespreadet, kann also von
 *     nichts ueberschrieben werden.
 *   - Nicht-Quiz-Formulare setzen niemals ein form_type, das "quiz" enthaelt.
 *
 * Kein `value`: Was eine Bewerbung wert ist, haengt an der Marge je Vermittlung
 * und ist eine Geschaeftsentscheidung, keine aus dem Code ableitbare Zahl. Die
 * Berufsgruppe wird mitgeschickt, die Bewertung passiert im Ads-Konto.
 */

export interface ConversionContext {
  /** Stabiler Bezeichner des Formulars, z. B. "karriere_bewerbung". */
  form_id: string;
  berufsgruppe?: string;
  job_slug?: string;
  /** Zusatzfelder, die unveraendert durchgereicht werden (z. B. form_type). */
  extra?: Record<string, unknown>;
}

const STORAGE_KEY = "persos_conversion_context";

/**
 * Ersetzt den bisherigen nackten dataLayer-Push. Legt denselben Kontext
 * zusaetzlich in sessionStorage ab, damit ihn die Danke-Seite VOR dem
 * GTM-Snippet erneut in den dataLayer schreiben kann — dort feuert der
 * Ads-Conversion-Tag.
 */
export function pushFormSubmitSuccess(ctx: ConversionContext): void {
  if (typeof window === "undefined") return;

  const payload: Record<string, unknown> = {
    event: "form_submit_success",
    form_id: ctx.form_id,
    lp_path: window.location.pathname,
    ...(ctx.berufsgruppe ? { berufsgruppe: ctx.berufsgruppe } : {}),
    ...(ctx.job_slug ? { job_slug: ctx.job_slug } : {}),
    // Zuletzt: darf von nichts ueberschrieben werden (Quiz-Trigger!).
    ...(ctx.extra ?? {}),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  try {
    const { event: _event, ...forThankYou } = payload;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(forThankYou));
  } catch {
    // sessionStorage kann fehlen (Private Mode) — Tracking darf nie blockieren.
  }
}

/** Liest den Kontext auf der Danke-Seite aus und raeumt ihn danach ab. */
export function readAndClearConversionContext(): Record<string, unknown> | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(STORAGE_KEY);
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export { STORAGE_KEY as CONVERSION_CONTEXT_KEY };
