import { LOHN, einordnung, sternVariante, type Lohngruppe } from "@/data/lohnbausteine";
import { euroKurz } from "@/data/gehaelter";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";

// Die Lohnzeile der Hierarchie (Owner 16.10.2026, Seite Pflegefachkraft; seit 19.10.2026 fuer jede Seite mit Hoechstsatz):
// EIN Satz, nur der Betrag fett, Sternchen direkt am Betrag, Einordnung direkt dahinter —
// „Bis zu 30 €* pro Stunde (rechnerischer Bruttovergleichswert)“ bzw. bei Helfern „Bis zu 20,20 €* brutto pro Stunde“.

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
  const v = sternVariante(z);
  return (
    <p className={className} data-lb-zeile={gruppe}>
      Bis zu <strong className={betragClassName ?? "font-bold"}>{euroKurz(z.hoechstwert)}</strong>
      {v && <PayAsterisk variante={v} className={sternClassName} />} {einordnung(z)}
    </p>
  );
}
