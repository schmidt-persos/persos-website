/**
 * HONEYPOT ANTI-BOT FIELD
 * Unsichtbares Feld das kein echter Nutzer ausfüllt.
 * Positionierung: absolute off-screen (nicht display:none – das erkennen Bots).
 * Wenn ausgefüllt: Form-Submit wird blockiert.
 */
export const HoneypotField = ({ value, onChange }: {
  value: string;
  onChange: (v: string) => void;
}) => (
  <div
    aria-hidden="true"
    style={{
      position: "absolute",
      left: "-9999px",
      top: "-9999px",
      width: "1px",
      height: "1px",
      overflow: "hidden",
      opacity: 0,
      pointerEvents: "none",
    }}
    tabIndex={-1}
  >
    <label htmlFor="website_url">Website (nicht ausfüllen)</label>
    <input
      id="website_url"
      name="website_url"
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      autoComplete="off"
      tabIndex={-1}
    />
  </div>
);

/**
 * Prüft ob das Honeypot-Feld ausgefüllt wurde (= Bot).
 * Gibt true zurück wenn Bot erkannt, false wenn echter Nutzer.
 */
export function isBot(honeypotValue: string): boolean {
  return honeypotValue.trim().length > 0;
}
