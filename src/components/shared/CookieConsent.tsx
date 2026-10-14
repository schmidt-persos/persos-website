import { useState, useEffect } from "react";
import { grantConsent as pushConsentUpdate } from "@/lib/analytics";

const STORAGE_KEY = "persos_cookie_consent";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(STORAGE_KEY);
    if (!consent) setVisible(true);
    // Kein Consent-Update hier: liegt die Zustimmung schon vor, hat das
    // Inline-Script in BaseLayout sie bereits vor gtm.js gepusht. Ein zweiter
    // Push waere zwar idempotent, aber ueberfluessiges Rauschen im dataLayer.
    if (consent === "all") optInPosthog();
  }, []);

  const optInPosthog = () => {
    try {
      if ((window as any).posthog) {
        (window as any).posthog.opt_in_capturing();
      }
    } catch {}
  };

  const acceptAll = () => {
    localStorage.setItem(STORAGE_KEY, "all");
    // Geht ueber den dataLayer-Shim, nicht ueber window.gtag — das gibt es hier
    // nicht. Siehe Begruendung an grantConsent() in src/lib/analytics.ts.
    pushConsentUpdate();
    optInPosthog();
    setVisible(false);
  };

  const acceptNecessary = () => {
    localStorage.setItem(STORAGE_KEY, "necessary");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 md:p-0">
      <div className="bg-background border border-border shadow-lg md:max-w-2xl md:mx-auto md:rounded-t-2xl p-6">
        <p className="font-heading font-bold text-foreground text-base mb-1">
          🍪 Wir nutzen Cookies
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Für eine bessere Nutzererfahrung und anonyme Analyse verwenden wir Cookies. Du kannst jederzeit widerrufen.{" "}
          {/* Link → <a> – kein React Router */}
          <a href="/datenschutz/" className="text-primary underline underline-offset-2">
            Datenschutzerklärung
          </a>
        </p>
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
          <button
            onClick={acceptNecessary}
            className="rounded-xl border border-border bg-secondary text-secondary-foreground px-5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary/80"
          >
            Nur notwendige
          </button>
          <button
            onClick={acceptAll}
            className="rounded-xl bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-primary/90"
          >
            Alle akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
