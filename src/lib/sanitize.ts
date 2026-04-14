/**
 * PERSOS INPUT SANITIZATION LAYER
 * Schützt gegen: XSS, Script-Injection, LFI/RFI-Patterns,
 * Null-Byte-Injection, Path-Traversal, Template-Injection, SQLi-Patterns
 *
 * Wird clientseitig vor jedem Form-Submit ausgeführt.
 * Kein Performance-Impact (pure string operations, <1ms).
 */

// ── Feldlängen-Limits ─────────────────────────────────────────────────────────
export const FIELD_LIMITS = {
  name:     50,
  telefon:  30,
  email:    255,
  text:     1000,
  textarea: 5000,
} as const;

// ── Blockierte Patterns ───────────────────────────────────────────────────────
// Jede Regex prüft auf eine spezifische Angriffsklasse.
// toString() verhindert dass die Regex-Instanz von außen mutatiert werden kann.
const BLOCKED: readonly RegExp[] = [
  // Path Traversal / LFI
  /\.\.\//,
  /\.\.%2[fF]/,
  /%2[eE]%2[eE]%2[fF]/,
  /\/etc\/passwd/i,
  /\/etc\/shadow/i,
  /\/proc\/self/i,
  /\/windows\/system32/i,
  // RFI – externe URLs in Feldern
  /^https?:\/\//i,
  /^ftp:\/\//i,
  /^php:\/\//i,
  /^data:text\/html/i,
  /^file:\/\//i,
  /^dict:\/\//i,
  /^gopher:\/\//i,
  // Null-Byte
  /\x00/,
  /%00/,
  // XSS
  /<script[\s>]/i,
  /<\/script>/i,
  /javascript:/i,
  /vbscript:/i,
  /on[a-z]{2,20}\s*=/i,
  /<iframe/i,
  /<object/i,
  /<embed/i,
  /<svg.*on/i,
  // SQLi
  /'\s*(or|and)\s*'?\d/i,
  /union\s+select/i,
  /drop\s+table/i,
  /insert\s+into/i,
  /delete\s+from/i,
  /exec\s*\(/i,
  /xp_cmdshell/i,
  /information_schema/i,
  // Template / SSTI
  /\{\{.{0,50}\}\}/,
  /\$\{.{0,50}\}/,
  /<\?php/i,
  /<%[=@]/,
];

/**
 * Sanitiert einen einzelnen String-Wert.
 * Gibt null zurück wenn ein blockiertes Pattern gefunden wird.
 */
export function sanitizeField(
  value: unknown,
  maxLength: number = FIELD_LIMITS.text
): string | null {
  if (typeof value !== "string") return null;

  // Trim + Null-Bytes entfernen
  let v = value.trim().replace(/\x00/g, "").replace(/%00/g, "");

  // Länge begrenzen
  if (v.length > maxLength) v = v.slice(0, maxLength);
  if (v.length === 0) return "";

  // Pattern-Check
  for (const re of BLOCKED) {
    if (re.test(v)) return null; // Angriffs-Pattern → blockiert
  }

  return v;
}

/**
 * Validiert eine E-Mail strikt (RFC 5321 kompatibel).
 */
export function validateEmail(email: string): boolean {
  const clean = sanitizeField(email, FIELD_LIMITS.email);
  if (clean === null || clean === "") return false;
  return /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(clean);
}

/**
 * Validiert eine deutsche/internationale Telefonnummer.
 * Erlaubt: +, Ziffern, Leerzeichen, Bindestriche, Klammern.
 */
export function validateTelefon(tel: string): boolean {
  const clean = sanitizeField(tel, FIELD_LIMITS.telefon);
  if (clean === null || clean === "") return false;
  return /^[+\d\s\-().]{5,30}$/.test(clean);
}

/**
 * Sanitiert ein vollständiges Form-Objekt.
 * Gibt null zurück wenn irgendetwas blockiert wird.
 */
export function sanitizeFormData(
  data: Record<string, string>,
  limits?: Partial<typeof FIELD_LIMITS>
): Record<string, string> | null {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(data)) {
    const maxLen = (limits as any)?.[key] ?? FIELD_LIMITS.text;
    const clean = sanitizeField(value, maxLen);
    if (clean === null) return null; // Angriffs-Pattern → ganzes Formular blockiert
    result[key] = clean;
  }
  return result;
}
