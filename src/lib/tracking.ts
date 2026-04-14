const TRACKING_KEYS = ["gclid", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORAGE_PREFIX = "persos_";

export interface TrackingParams {
  gclid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
}

/**
 * Reads tracking params (gclid, utm_*) from the current URL and persists them
 * in sessionStorage. Only overwrites when the parameter is present in the URL,
 * so internal navigation never clears previously captured values.
 *
 * Call once at app startup — before React renders.
 */
export function captureTrackingParams(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    for (const key of TRACKING_KEYS) {
      const value = params.get(key);
      // Länge begrenzen + Script-Patterns blockieren (URL-Injection Schutz)
      if (value && value.length < 200 && !/[<>"'\x00]/.test(value)) {
        sessionStorage.setItem(`${STORAGE_PREFIX}${key}`, value);
      }
    }
  } catch {
    // sessionStorage may be unavailable (private browsing edge-cases)
  }
}

/**
 * Returns all previously captured tracking params.
 * Values that were never set come back as `undefined`.
 */
export function getTrackingParams(): TrackingParams {
  try {
    const result: TrackingParams = {};
    for (const key of TRACKING_KEYS) {
      const value = sessionStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (value) {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}
