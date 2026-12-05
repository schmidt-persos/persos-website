import { LOHN, einordnung, sternVariante, EINORDNUNG_FACHKRAFT_STERN, type Lohngruppe, type Lohnzeile } from "@/data/lohnbausteine";
import { euroKurz } from "@/data/gehaelter";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";

// Die Lohnzeile der Hierarchie (Owner 16.10.2026, Seite Pflegefachkraft; seit 19.10.2026 fuer jede Seite mit Hoechstsatz):
// EIN Satz, nur der Betrag fett, Einordnung direkt dahinter. Text 19.10.2026: bei Fachkraeften steht das Sternchen am
// Begriff — „Bis zu 30 € pro Stunde (rechnerischer Bruttovergleichswert*)“; Helfer (echter Lohn) an der Zahl —
// „Bis zu 20,20 €* brutto pro Stunde“.

/** Die Einordnung einer Zahl; bei Fachkraeften mit dem Sternchen am Begriff „Bruttovergleichswert“. */
export function Einordnung({ z, sternClassName }: { z: Lohnzeile; sternClassName?: string }) {
  if (z.qualifikationArt !== "gesamt") return <>{einordnung(z)}</>;
  const [vor, nach] = EINORDNUNG_FACHKRAFT_STERN.split("*");
  return (
    <>
      {vor}
      <PayAsterisk variante="vergleichswert-pfk" className={sternClassName} />
      {nach}
    </>
  );
}

/** Sternchen direkt an der Zahl — nur Helfer mit Sternchen (echter Lohn); Fachkraefte tragen es am Begriff. */
export const zahlStern = (z: Lohnzeile) => (z.qualifikationArt === "zulage" ? sternVariante(z) : null);

export default function LohnZeile({
  gruppe,
  className,
  betragClassName,
  sternClassName,
}: {
  gruppe: Lohngruppe;
  className?: string;
  betragClassName?: string;
  sternClassName?: string;
}) {
  const z = LOHN[gruppe];
  if (!z) return null;
  const v = zahlStern(z);
  return (
    <p className={className} data-lb-zeile={gruppe}>
      Bis zu <strong className={betragClassName ?? "font-bold"}>{euroKurz(z.hoechstwert)}</strong>
      {v && <PayAsterisk variante={v} className={sternClassName} />} <Einordnung z={z} sternClassName={sternClassName} />
    </p>
  );
}
