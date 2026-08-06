import { createContext, useContext, useState, useEffect, useCallback, lazy, Suspense, ReactNode } from "react";

// Bewusst lazy: PersosModal zieht framer-motion (~42 KB gz) nach. Der Provider
// läuft per client:load auf JEDER Seite, das Modal sieht beim Laden aber niemand.
// Statisch importiert lag die komplette Animationsbibliothek im kritischen Pfad.
const PersosModal = lazy(() => import("@/components/ui/PersosModal"));

interface PayDisclaimerContextType {
  open: () => void;
}

const PayDisclaimerContext = createContext<PayDisclaimerContextType | null>(null);

export const usePayDisclaimer = () => {
  const ctx = useContext(PayDisclaimerContext);
  if (!ctx) throw new Error("usePayDisclaimer must be used within PayDisclaimerProvider");
  return ctx;
};

const DISCLAIMER_TEXT =
  "Berechnet im Rahmen unseres Gesamtvergütungsmodells. Dieses setzt sich aus einem Grundlohn, außertariflichen Vergütungsbestandteilen sowie zusätzlichen steuerfreien Bausteinen zusammen. Hinzu kommen – je nach Einsatz und persönlicher Situation – Zuschüsse zum ÖPNV, GVP-konformes Urlaubs- und Weihnachtsgeld sowie Schichtzulagen für Nacht-, Sonn- und Feiertagsarbeit. Die Angaben beziehen sich auf eine Tätigkeit im regulären, sozialversicherungspflichtigen Beschäftigungsverhältnis. Die Höhe der Gesamtvergütung richtet sich insbesondere nach Qualifikation, Einsatzbereich und einschlägiger Berufserfahrung, sodass sich je nach individuellem Profil unterschiedliche Einstiegsniveaus ergeben können.";

export const PayDisclaimerProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  // Getrennt von isOpen: steuert nur, OB der Lazy-Chunk geladen wird. Bleibt nach
  // dem ersten Öffnen true, damit AnimatePresence die Exit-Animation spielen kann.
  const [isMounted, setIsMounted] = useState(false);

  const open = useCallback(() => {
    setIsMounted(true);
    setIsOpen(true);
  }, []);

  // Lausche auf Custom Events von Islands außerhalb des Provider-Baums
  useEffect(() => {
    const handler = () => open();
    window.addEventListener("persos:pay-disclaimer", handler);
    return () => window.removeEventListener("persos:pay-disclaimer", handler);
  }, [open]);

  return (
    <PayDisclaimerContext.Provider value={{ open }}>
      {children}
      {isMounted && (
        <Suspense fallback={null}>
          <PersosModal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Hinweis zur Gesamtvergütung"
            subtitle="Transparenz ist uns wichtig"
            accentColor="brand"
            size="md"
          >
            <p className="text-[15px] text-slate-600 leading-relaxed">
              {DISCLAIMER_TEXT}
            </p>
          </PersosModal>
        </Suspense>
      )}
    </PayDisclaimerContext.Provider>
  );
};

export const PayAsterisk = () => {
  // Immer Custom Event – SSR-sicher, funktioniert in jedem Island-Kontext
  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("persos:pay-disclaimer"));
    }
  };

  return (
    <button
      onClick={handleClick}
      className="inline text-[11px] font-medium text-slate-400 hover:text-slate-500 cursor-pointer align-super leading-none"
      aria-label="Hinweis zur Vergütung"
      type="button"
      style={{ background: "none", border: "none", padding: 0, margin: 0, position: "relative", zIndex: 10 }}
    >
      *
    </button>
  );
};

export default PayDisclaimerProvider;
