/**
 * SUBMIT THROTTLE GUARD
 * Verhindert automatisiertes Spam-Submitting durch Rate-Limiting.
 * Speichert Timestamps in sessionStorage (kein Cookie, kein Server nötig).
 *
 * Limit: 1 Submit pro formId alle 30 Sekunden.
 */

const THROTTLE_MS = 30_000; // 30 Sekunden

export function canSubmit(formId: string): boolean {
  if (typeof window === "undefined") return true;
  try {
    const key = `persos_submit_${formId}`;
    const last = sessionStorage.getItem(key);
    if (!last) return true;
    return Date.now() - parseInt(last, 10) > THROTTLE_MS;
  } catch {
    return true; // sessionStorage nicht verfügbar → nicht blocken
  }
}

export function recordSubmit(formId: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(`persos_submit_${formId}`, String(Date.now()));
  } catch {
    // silent
  }
}

/**
 * Gibt verbleibende Wartezeit in Sekunden zurück (0 wenn erlaubt).
 */
export function getWaitSeconds(formId: string): number {
  if (typeof window === "undefined") return 0;
  try {
    const key = `persos_submit_${formId}`;
    const last = sessionStorage.getItem(key);
    if (!last) return 0;
    const elapsed = Date.now() - parseInt(last, 10);
    const remaining = THROTTLE_MS - elapsed;
    return remaining > 0 ? Math.ceil(remaining / 1000) : 0;
  } catch {
    return 0;
  }
}
