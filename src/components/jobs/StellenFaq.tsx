import { ChevronDown } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { stellenFaq } from "@/data/stellenFaq";
import { MitSternen } from "@/components/shared/PayDisclaimerProvider";

// Native <details>: Antworten stehen im HTML, funktionieren ohne JavaScript.
const StellenFaq = ({ job }: { job: { title: string } }) => {
  const eintraege = stellenFaq(job);
  return (
    <section className="py-16 md:py-24 bg-slate-50/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <SectionLabel>Häufige Fragen</SectionLabel>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-slate-900 mb-8">Häufige Fragen zur Stelle</h2>
          <div className="space-y-3">
            {eintraege.map((e, i) => (
              // Rahmen aussen, EINE Innenflaeche fuer Frage + Antwort — sonst entsteht
              // aufgeklappt eine Naht mit Kerbe zwischen den beiden (Aufnahme 02.10.).
              <div key={i} className="persos-gradient-border">
                <details className="group persos-gradient-border-inner !p-0">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-heading font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                    <span>{e.frage}</span>
                    <ChevronDown className="w-5 h-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="px-5 pb-5 -mt-1">
                    {/* Sichtbar mit Sternchen hinter „außertarifliche Bezahlung“ (Owner 19.10.); das FAQ-Schema bleibt ohne. */}
                    <p className="text-slate-600 leading-relaxed"><MitSternen text={e.antwort.replace("außertarifliche Bezahlung", "außertarifliche Bezahlung*")} /></p>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StellenFaq;
