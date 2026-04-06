import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import PersosModal from "@/components/ui/PersosModal";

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
  const open = useCallback(() => setIsOpen(true), []);

  // Lausche auf Custom Events von Islands außerhalb des Provider-Baums
  useState(() => {
    if (typeof window === "undefined") return;
    const handler = () => setIsOpen(true);
    window.addEventListener("persos:pay-disclaimer", handler);
    return () => window.removeEventListener("persos:pay-disclaimer", handler);
  });

  return (
    <PayDisclaimerContext.Provider value={{ open }}>
      {children}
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
    </PayDisclaimerContext.Provider>
  );
};

export const PayAsterisk = () => {
  const handleClick = () => {
    // Versuche zuerst Context (wenn innerhalb Provider-Baum)
    try {
      const ctx = useContext(PayDisclaimerContext);
      if (ctx) { ctx.open(); return; }
    } catch {}
    // Fallback: Custom Event für Islands außerhalb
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
      style={{ background: "none", border: "none", padding: 0, margin: 0 }}
    >
      *
    </button>
  );
};

export default PayDisclaimerProvider;
