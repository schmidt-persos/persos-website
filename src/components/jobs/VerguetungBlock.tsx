import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";
import { ChevronDown } from "lucide-react";
import { verguetungBySlug } from "@/data/verguetung";

const FUSSNOTE_ID = "verguetung-fussnote";

// Springt zum bestehenden Bewerbungsformular der Seite (Sidebar-Formular,
// id "stelle-bewerbung" in JobDetailPage) — gleicher Mechanismus wie die
// Bewerben-Knöpfe auf anderen Seiten: getElementById(...).scrollIntoView.
const scrollZumFormular = () => {
  document.getElementById("stelle-bewerbung")?.scrollIntoView({ behavior: "smooth" });
};

const VerguetungBlock = ({ slug }: { slug: string }) => {
  const v = verguetungBySlug[slug];
  if (!v) return null;

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="persos-gradient-border">
            <div className="persos-gradient-border-overlay" />
            <div className="persos-gradient-border-inner p-6 md:p-10 text-center">
              <SectionLabel>Deine Vergütung</SectionLabel>
              <p className="font-heading font-bold text-4xl md:text-6xl leading-tight text-slate-900">
                {v.zahl}
                <a
                  href={`#${FUSSNOTE_ID}`}
                  className="align-super text-[0.4em] font-medium text-slate-500 hover:text-slate-700 no-underline ml-0.5"
                  aria-label="Hinweis zum Vergleichswert"
                >
                  *
                </a>
              </p>
              <p className="mt-2 font-heading font-semibold text-slate-700 text-[15px] md:text-lg">{v.unterzeile}</p>
              <p className="mt-1 text-slate-500">{v.zielgruppe}</p>
              <p className="mt-5 text-[15px] md:text-base text-slate-600 leading-relaxed">
                {v.argumente.join(" · ")}
              </p>
              <div className="mt-6 flex justify-center">
                <GradientButton variant="accent" onClick={scrollZumFormular}>
                  {v.buttonText}
                </GradientButton>
              </div>

              <details className="group mt-8 text-left border-t border-slate-200 pt-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span>{v.aufklapperTitel}</span>
                  <ChevronDown className="w-5 h-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="mt-4 space-y-4 text-[15px] text-slate-600 leading-relaxed">
                  {v.erklaerung.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  <p>{v.rechnungEinleitung}</p>
                  <dl className="rounded-xl bg-slate-50 p-4 space-y-2">
                    {v.rechnung.map((r, i) => (
                      <div
                        key={i}
                        className={`flex items-start justify-between gap-4 ${i === v.rechnung.length - 1 ? "border-t border-slate-200 pt-2 font-heading font-bold text-slate-900" : ""}`}
                      >
                        <dt>{r.label}</dt>
                        <dd className="shrink-0 tabular-nums">{r.wert}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-[13px] text-slate-500">{v.wichtig}</p>
                </div>
              </details>

              <p id={FUSSNOTE_ID} className="mt-6 text-left text-[12px] md:text-[13px] text-slate-500 leading-relaxed scroll-mt-24">
                {v.fussnote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerguetungBlock;
