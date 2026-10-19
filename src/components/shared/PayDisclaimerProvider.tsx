import { STERN_TITEL, STERN_ABSAETZE } from "@/data/pflegefachkraft-stern";
import { LOHN, helferText } from "@/data/lohnbausteine";
import { createContext, useContext, useState, useEffect, useCallback, lazy, Suspense, type ReactNode } from "react";

// Bewusst lazy: PersosModal zieht framer-motion (~42 KB gz) nach. Der Provider
// läuft per client:load auf JEDER Seite, das Modal sieht beim Laden aber niemand.
// Statisch importiert lag die komplette Animationsbibliothek im kritischen Pfad.
const PersosModal = lazy(() => import("@/components/ui/PersosModal"));

/** "gesamt" = bisheriger Hinweis (60 % ueber Tariflohn). "vergleichswert" = Owner-Text zum
 *  rechnerischen Bruttovergleichswert (Seite Pflegefachkraft Berlin, Owner 08.10.2026). */
export type PayDisclaimerVariante = "gesamt" | "vergleichswert" | "vergleichswert-pfk" | "lohn-helfer";
const VARIANTEN: PayDisclaimerVariante[] = ["gesamt", "vergleichswert", "vergleichswert-pfk", "lohn-helfer"];
const alsVariante = (v: unknown): PayDisclaimerVariante => (VARIANTEN.includes(v as PayDisclaimerVariante) ? (v as PayDisclaimerVariante) : "gesamt");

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

// Owner-Text (OTA-Fussnote, allgemeiner Teil), Wort fuer Wort. Gedankenstriche des
// Originals durch Kommas ersetzt (PERSOS_STANDARD 6.1).
const VERGLEICHSWERT_TEXT =
  "Der rechnerische Bruttovergleichswert berücksichtigt neben der regulären Bruttovergütung zusätzliche steuerfreie bzw. steuerbegünstigte Vergütungsbestandteile und dient der besseren Vergleichbarkeit der Gesamtvergütung. Er stellt keinen tatsächlich ausgezahlten Bruttostundenlohn dar. In dem ausgewiesenen Vergleichswert sind Zuschläge für Nacht-, Sonn- und Feiertagsarbeit sowie das Urlaubs- und Weihnachtsgeld gemäß GVP noch nicht berücksichtigt. Diese zusätzlichen Vergütungsbestandteile können, abhängig von Einsatz, Arbeitszeit und individuellen Voraussetzungen, zusätzlich hinzukommen.";

type Absatz = { art: "text" | "beispiel"; text: string };
const HINWEISE: Record<PayDisclaimerVariante, { titel: string; absaetze: Absatz[] }> = {
  gesamt: { titel: "Hinweis zur Gesamtvergütung", absaetze: [{ art: "text", text: DISCLAIMER_TEXT }] },
  vergleichswert: { titel: "Hinweis zum Bruttovergleichswert", absaetze: [{ art: "text", text: VERGLEICHSWERT_TEXT }] },
  // Text 19.10.2026 (Formulierungsvorschlag Benjamin Haass): fuer jede Fachkraft-Zahl, Sternchen am Begriff „Bruttovergleichswert“.
  "vergleichswert-pfk": { titel: STERN_TITEL, absaetze: STERN_ABSAETZE },
  // Helfer 20,20 € = echter Lohn aus Tarif + Zulage, kein Netto-Vorteil (Owner 19.10.2026: „Echter Lohn, Text stimmt“).
  "lohn-helfer": { titel: "Hinweis zur Vergütung", absaetze: [{ art: "text", text: helferText(LOHN.aph) }] },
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
    // Sternchen ohne eigene Insel (z. B. im Ratgeber-Text): <button data-pay-stern="vergleichswert">*</button>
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
            {HINWEISE[variante].absaetze.map((a, i) => (
              <p key={i} className={`text-[15px] text-slate-600 leading-relaxed${i ? " mt-3" : ""}${a.art === "beispiel" ? " italic" : ""}`}>
                {a.text}
              </p>
            ))}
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
      aria-label={variante === "vergleichswert" || variante === "vergleichswert-pfk" ? "Hinweis zum rechnerischen Bruttovergleichswert" : "Hinweis zur Vergütung"}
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
