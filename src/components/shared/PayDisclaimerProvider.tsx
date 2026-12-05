import { STERN_TITEL, STERN_ABSAETZE, STERN_ERGAENZUNG, EINKOMMEN_ABSAETZE } from "@/data/pflegefachkraft-stern";
import { LOHN, helferAbsaetze } from "@/data/lohnbausteine";
import { createContext, useContext, useState, useEffect, useCallback, lazy, Suspense, type ReactNode } from "react";

// Bewusst lazy: PersosModal zieht framer-motion (~42 KB gz) nach. Der Provider
// läuft per client:load auf JEDER Seite, das Modal sieht beim Laden aber niemand.
// Statisch importiert lag die komplette Animationsbibliothek im kritischen Pfad.
const PersosModal = lazy(() => import("@/components/ui/PersosModal"));

/** "gesamt" = bisheriger Hinweis (60 % ueber Tariflohn). Den alten Text „vergleichswert“ (08.10.2026) gibt es seit dem
 *  26.10.2026 nicht mehr (Owner: ein Text ueberall); ein altes data-pay-stern="vergleichswert" oeffnet den Fachkraft-Hinweis. */
export type PayDisclaimerVariante = "gesamt" | "vergleichswert-pfk" | "lohn-helfer";
const VARIANTEN: PayDisclaimerVariante[] = ["gesamt", "vergleichswert-pfk", "lohn-helfer"];
const alsVariante = (v: unknown): PayDisclaimerVariante =>
  v === "vergleichswert" ? "vergleichswert-pfk" : VARIANTEN.includes(v as PayDisclaimerVariante) ? (v as PayDisclaimerVariante) : "gesamt";

interface PayDisclaimerContextType {
  open: (variante?: PayDisclaimerVariante) => void;
}

const PayDisclaimerContext = createContext<PayDisclaimerContextType | null>(null);

export const usePayDisclaimer = () => {
  const ctx = useContext(PayDisclaimerContext);
  if (!ctx) throw new Error("usePayDisclaimer must be used within PayDisclaimerProvider");
  return ctx;
};

const DISCLAIMER_TEXT =
  "Berechnet im Rahmen unseres Gesamtvergütungsmodells. Dieses setzt sich aus einem Grundlohn, außertariflichen Vergütungsbestandteilen sowie zusätzlichen steuerfreien Bausteinen zusammen. Hinzu kommen – je nach Einsatz und persönlicher Situation – Zuschüsse zum ÖPNV, GVP-konformes Urlaubs- und Weihnachtsgeld sowie Schichtzulagen für Nacht-, Sonn- und Feiertagsarbeit. Die Angaben beziehen sich auf eine Tätigkeit im regulären, sozialversicherungspflichtigen Beschäftigungsverhältnis. Die Höhe der Gesamtvergütung richtet sich insbesondere nach Qualifikation, Einsatzbereich und einschlägiger Berufserfahrung, sodass sich je nach individuellem Profil unterschiedliche Einstiegsniveaus ergeben können.";

type Absatz = { art: "text" | "beispiel" | "ueberschrift" | "wichtig"; text: string };
const HINWEISE: Record<PayDisclaimerVariante, { titel: string; absaetze: Absatz[] }> = {
  gesamt: { titel: "Hinweis zur Gesamtvergütung", absaetze: [{ art: "text", text: DISCLAIMER_TEXT }] },
  // Text 19.10.2026 (Formulierungsvorschlag Benjamin Haass), Fassung 26.10.2026 mit beiden Zusatz-Abschnitten: fuer jede
  // Fachkraft-Zahl, Sternchen am Begriff „Bruttovergleichswert“.
  "vergleichswert-pfk": { titel: STERN_TITEL, absaetze: [...STERN_ABSAETZE, ...STERN_ERGAENZUNG] },
  // Helfer 20,20 € = echter Lohn aus Tarif + Zulage, kein Netto-Vorteil (Owner 19.10.2026: „Echter Lohn, Text stimmt“).
  "lohn-helfer": { titel: "Hinweis zur Vergütung", absaetze: [...helferAbsaetze(LOHN.aph), ...EINKOMMEN_ABSAETZE] },
};

export const PayDisclaimerProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  // Getrennt von isOpen: steuert nur, OB der Lazy-Chunk geladen wird. Bleibt nach
  // dem ersten Öffnen true, damit AnimatePresence die Exit-Animation spielen kann.
  const [isMounted, setIsMounted] = useState(false);
  const [variante, setVariante] = useState<PayDisclaimerVariante>("gesamt");

  const open = useCallback((v: PayDisclaimerVariante = "gesamt") => {
    setVariante(v);
    setIsMounted(true);
    setIsOpen(true);
  }, []);

  // Lausche auf Custom Events von Islands außerhalb des Provider-Baums
  useEffect(() => {
    const handler = (e: Event) => {
      const v = (e as CustomEvent<{ variante?: PayDisclaimerVariante }>).detail?.variante;
      open(alsVariante(v));
    };
    window.addEventListener("persos:pay-disclaimer", handler);
    // Sternchen ohne eigene Insel (z. B. im Ratgeber-Text): <button data-pay-stern="vergleichswert-pfk">*</button>
    const klick = (e: MouseEvent) => {
      const stern = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-pay-stern]");
      if (!stern) return;
      e.preventDefault();
      open(alsVariante(stern.dataset.payStern));
    };
    document.addEventListener("click", klick);
    return () => {
      window.removeEventListener("persos:pay-disclaimer", handler);
      document.removeEventListener("click", klick);
    };
  }, [open]);

  return (
    <PayDisclaimerContext.Provider value={{ open }}>
      {children}
      {isMounted && (
        <Suspense fallback={null}>
          <PersosModal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title={HINWEISE[variante].titel}
            subtitle="Transparenz ist uns wichtig"
            accentColor="brand"
            size="md"
          >
            {HINWEISE[variante].absaetze.map((a, i) =>
              a.art === "ueberschrift" ? (
                <p key={i} className="mt-5 text-[15px] font-semibold text-slate-900 leading-snug">{a.text}</p>
              ) : (
                <p key={i} className={`text-[15px] text-slate-600 leading-relaxed${i ? " mt-3" : ""}${a.art === "beispiel" ? " italic" : ""}`}>
                  {a.art === "wichtig" && <strong className="text-slate-900">Wichtig: </strong>}
                  {a.text}
                </p>
              ),
            )}
          </PersosModal>
        </Suspense>
      )}
    </PayDisclaimerContext.Provider>
  );
};

/** Das EINE Sternchen der Website: Klick oeffnet das Hinweis-Fenster an Ort und Stelle.
 *  Nie als Sprung-Link zu einer Fussnote am Seitenende (Owner 14.10.2026). */
export const PayAsterisk = ({ variante, className }: { variante?: PayDisclaimerVariante; className?: string } = {}) => {
  // Kein eigener onClick: den Klick faengt der Provider (client:load auf jeder Seite) ueber
  // data-pay-stern ab. So oeffnet das Sternchen auch, solange seine Insel noch nicht hydriert ist
  // (gemessen 14.10.: Klick auf noch nicht geladene Insel = nichts passiert).
  return (
    <button
      data-pay-stern={variante ?? "gesamt"}
      className={className ?? "inline text-[11px] font-medium text-slate-500 hover:text-slate-700 cursor-pointer align-super leading-none"}
      aria-label={variante === "vergleichswert-pfk" ? "Hinweis zum rechnerischen Bruttovergleichswert" : "Hinweis zur Vergütung"}
      type="button"
      style={{ background: "none", border: "none", padding: 0, margin: 0, position: "relative", zIndex: 10 }}
    >
      *
    </button>
  );
};

/** Text mit „*“ aus Daten (Quiz-Profile, FAQ): jedes „*“ wird ein Sternchen mit Hinweis-Fenster.
 *  Direkt nach „Bruttovergleichswert“ oeffnet es den Fachkraft-Hinweis (Text 19.10.2026: Sternchen am Begriff), direkt nach
 *  einem Euro-Betrag `variante`, sonst den Hinweis zur Gesamtverguetung (Owner 19.10.2026: kein Sternchen ohne Fenster). */
export const MitSternen = ({ text, variante = "vergleichswert-pfk" }: { text: string; variante?: PayDisclaimerVariante }) => {
  const teile = text.split("*");
  return (
    <>
      {teile.map((t, i) => (
        <span key={i}>
          {t}
          {i < teile.length - 1 && <PayAsterisk variante={/Bruttovergleichswert$/.test(t) ? "vergleichswert-pfk" : /€\s*$/.test(t) ? variante : "gesamt"} />}
        </span>
      ))}
    </>
  );
};

export default PayDisclaimerProvider;
