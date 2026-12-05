import { ArrowUpRight, Info } from "lucide-react";

// Owner 28.10.2026 (Foto „Bildschirmfoto 2026-10-28 um 13.56.49“): direkt unter „(rechnerischer Bruttovergleichswert*)“ im Kopf
// steht „ⓘ * Info zum Bruttovergleichswert ↗“. Der Klick springt zur Verguetung und klappt „Mehr zur Vergütung“ auf
// (#lohnbausteine; das Oeffnen macht das Skript des Aufklappers bzw. pflegefachkraft-seite.ts). Nur bei Fachkraft-Werten.

/** Link unter der Lohnzeile. `hell`: auf hellem Grund (dunkle Schrift), sonst auf dunklem Kopf. */
export default function InfoVergleichswert({ hell = false, className = "" }: { hell?: boolean; className?: string }) {
  return (
    <a
      href="#lohnbausteine"
      className={`inline-flex min-h-[44px] items-center gap-2 font-heading text-[15px] font-semibold underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:text-[16px] ${
        hell ? "text-sky-700 focus-visible:outline-sky-700" : "text-sky-300 focus-visible:outline-sky-300"
      } ${className}`}
    >
      <Info aria-hidden="true" className="h-[18px] w-[18px] flex-none" />
      <span>* Info zum Bruttovergleichswert</span>
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 flex-none" />
    </a>
  );
}
