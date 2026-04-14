import { useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft } from "lucide-react";

import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";

// ─── Reusable CTA Block ────────────────────────────────────────────────────────

const InlineCTA = ({ onOpenModal }: {onOpenModal: () => void;}) =>
<section className="pt-4 pb-8 md:pt-5 md:pb-10 bg-white">
    <div className="container mx-auto px-4 text-center">
      <GradientButton
      variant="accent"
      className="w-full sm:w-auto min-h-[52px]"
      onClick={onOpenModal}>
      
        Jetzt in 30 Sekunden bewerben <ArrowRight className="w-4 h-4" />
      </GradientButton>
      <p className="text-[13px] text-slate-400 italic mt-2">
        Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.
      </p>
    </div>
  </section>;


// ─── Section 2: Detail Benefits (2×2 Grid) ────────────────────────────────────

// ─── Section 4: Detail Benefits (2×2 Grid) ────────────────────────────────────

const detailBenefits = [
{
  emoji: "💰",
  title: "Überdurchschnittliche Bezahlung",
  desc: "Deutlich über Tarif - inklusive steuerfreier Zuschläge für Nacht-, Sonn- und Feiertagsdienste."
},
{
  emoji: "📅",
  title: "Wunschdienstplan mit verlässlicher Planung",
  desc: "Wir planen gemeinsam mit dir, damit Arbeit und Freizeit planbar bleiben."
},
{
  emoji: "⏱",
  title: "Jede Minute wird bezahlt",
  desc: "Transparente Bezahlung ohne unbezahlte Übergaben."
},
{
  emoji: "🤝",
  title: "Persönliche, wertschätzende Betreuung",
  desc: "Wir kümmern uns persönlich um deine Einsätze."
}];


const DetailBenefits = ({ onOpenModal }: {onOpenModal: () => void;}) =>
<section id="benefits" className="pt-3 pb-10 md:py-16 bg-white">
    <div className="container mx-auto px-4 max-w-3xl">
      <AnimatedSection>
        <h2 className="font-heading font-bold text-[24px] md:text-[32px] tracking-[-0.02em] text-slate-900 mb-8">
          Darum wechseln viele Pflegekräfte zu Persos
        </h2>
      </AnimatedSection>

      <div className="space-y-5">
        {detailBenefits.map((b, i) =>
      <AnimatedSection key={i} delay={i * 80}>
            <div className="flex items-start gap-3">
              <span className="text-2xl shrink-0 mt-0.5">{b.emoji}</span>
              <div>
                <h4 className="font-heading font-bold text-[15px] md:text-[17px] text-slate-900 leading-tight">
                  {b.title}
                </h4>
                <p className="text-[13px] md:text-[14px] text-slate-500 leading-relaxed mt-0.5">
                  {b.desc}
                </p>
              </div>
            </div>
          </AnimatedSection>
      )}
      </div>

      <AnimatedSection delay={350}>
        <p className="font-heading font-bold text-[16px] md:text-[18px] text-slate-900 mt-8">
          Bei uns bist du keine Nummer, sondern Teil eines festen Teams.
        </p>
      </AnimatedSection>

      <div className="mt-8 text-center">
        <GradientButton
        variant="accent"
        className="w-full sm:w-auto min-h-[52px]"
        onClick={onOpenModal}>
        
          Jetzt in 30 Sekunden bewerben <ArrowRight className="w-4 h-4" />
        </GradientButton>
        <p className="text-[13px] text-slate-400 italic mt-2">
          Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.
        </p>
      </div>
    </div>
  </section>;


// ─── Section 5: Qualifikationskarten (Mobile only) ─────────────────────────────

const QUAL_GROUPS = [
  {
    id: "ota",
    emoji: "🔬",
    label: "Du bist OTA",
    sublabel: "OP-Pflege & Funktionsdienst",
    accent: "sky" as const,
    jobs: [
      { slug: "job-als-ota-op-schwester", short: "OTA / OP-Schwester/-pfleger" },
      { slug: "fgkp-op-pflege",           short: "FGKP OP-Pflege" },
    ],
  },
  {
    id: "hilfskraefte",
    emoji: "🧑‍⚕️",
    label: "1–2 Jahre Pflegeausbildung",
    sublabel: "APH, KPH oder PFA",
    accent: "orange" as const,
    jobs: [
      { slug: "job-als-pflegefachassistent-in",               short: "Pflegefachassistent/in (PFA)" },
      { slug: "job-als-alten-und-krankenpflegehelfer-in-aph-kph", short: "APH / Krankenpflegehelfer/in" },
      { slug: "job-als-stationsassistent-in-stat",            short: "Stationsassistent/in" },
      { slug: "job-als-einzelbetreuer-in-sitzwache",          short: "Einzelbetreuer/in – Sitzwache" },
      { slug: "job-als-pflegehelfer-in-ph",                   short: "Pflegehilfe (mit/ohne Basiskurs)" },
    ],
  },
  {
    id: "spezialisten",
    emoji: "🎓",
    label: "Du bist Spezialist",
    sublabel: "ITS, A&I oder Fachweiterbildung",
    accent: "sky" as const,
    jobs: [
      { slug: "fgkp-its",                   short: "FGKP ITS – Intensivstation" },
      { slug: "fgkp-imc",                   short: "FGKP IMC – Intermediate Care" },
      { slug: "fgkp-notfallpflege",         short: "FGKP Notfallpflege / ZNA" },
      { slug: "fgkp-onkologie",             short: "FGKP Onkologie" },
      { slug: "fgkp-psychiatrie",           short: "FGKP Psychiatrie" },
      { slug: "fgkp-geriatrie",             short: "FGKP Geriatrie" },
      { slug: "fgkp-stroke-unit",           short: "FGKP Stroke Unit" },
    ],
  },
];

const QualifikationsKarten = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = QUAL_GROUPS.find(g => g.id === activeId) ?? null;

  const accentText = (a: "sky" | "orange") =>
    a === "sky" ? "text-sky-600" : "text-orange-500";
  const accentBorder = (a: "sky" | "orange") =>
    a === "sky" ? "border-sky-200 hover:border-sky-400" : "border-orange-200 hover:border-orange-400";
  const accentBg = (a: "sky" | "orange") =>
    a === "sky" ? "bg-sky-50 hover:bg-sky-100" : "bg-orange-50 hover:bg-orange-100";
  const accentNum = (a: "sky" | "orange") =>
    a === "sky" ? "text-sky-400" : "text-orange-400";

  return (
  <section className="py-10 md:py-16 bg-white lg:hidden">
    <div className="container mx-auto px-4 max-w-2xl">

      {/* Header */}
      <AnimatedSection>
        <div className="flex items-center gap-3 mb-6">
          {active && (
            <button
              onClick={() => setActiveId(null)}
              className="flex items-center gap-1 text-slate-400 hover:text-slate-600 transition-colors text-[13px] font-heading"
            >
              <ChevronLeft className="w-4 h-4" /> Zurück
            </button>
          )}
          <h3 className="font-heading font-bold text-[20px] md:text-[24px] text-slate-900">
            {active ? active.label : "Nicht ganz sicher?"}
          </h3>
        </div>
      </AnimatedSection>

      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>

          {/* VIEW A – Kategorien */}
          {!active && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              {QUAL_GROUPS.map((g, i) => (
                <motion.button
                  key={g.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.22 }}
                  onClick={() => setActiveId(g.id)}
                  className="w-full text-left group"
                >
                  <div className="persos-gradient-border w-full">
                    <div className="persos-gradient-border-overlay" />
                    <div className="persos-gradient-border-inner p-4 md:p-5 flex items-center gap-4 transition-colors duration-200">
                      <span className="text-2xl shrink-0">{g.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-heading font-bold text-[15px] text-slate-900 leading-tight">{g.label}</p>
                        <p className="text-[12px] text-slate-400 mt-0.5">{g.sublabel}</p>
                      </div>
                      <div className={`shrink-0 text-[12px] font-heading font-bold px-2.5 py-1 rounded-full transition-all ${accentText(g.accent)} opacity-0 group-hover:opacity-100`}>
                        {g.jobs.length} Jobs →
                      </div>
                      <ArrowRight className={`w-4 h-4 shrink-0 ${accentText(g.accent)} group-hover:translate-x-0.5 transition-transform`} />
                    </div>
                  </div>
                </motion.button>
              ))}
              <p className="text-slate-400 text-[11px] text-center pt-1 font-body">
                Wähle deine Qualifikation für alle passenden Stellen
              </p>
            </motion.div>
          )}

          {/* VIEW B – Job-Liste */}
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-slate-400 text-[13px] mb-4 font-body">{active.sublabel}</p>
              <div className="space-y-2">
                {active.jobs.map((job, i) => (
                  <motion.a
                    key={job.slug}
                    href={`/jobs/${job.slug}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                    className={`group flex items-center gap-3 rounded-2xl px-4 py-3.5 border transition-all duration-200 ${accentBorder(active.accent)} ${accentBg(active.accent)}`}
                  >
                    <span className={`text-[12px] font-heading font-bold shrink-0 w-6 ${accentNum(active.accent)}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="flex-1 font-heading font-semibold text-[14px] text-slate-800 leading-snug group-hover:text-slate-900 transition-colors">
                      {job.short}
                    </p>
                    <ArrowRight className={`w-4 h-4 shrink-0 ${accentText(active.accent)} opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200`} />
                  </motion.a>
                ))}
              </div>

              {/* Direkt bewerben CTA */}
              <a
                href="/pflegekraefte#bewerbung"
                className="mt-5 flex items-center justify-center gap-2 w-full h-[52px] rounded-2xl font-heading font-bold text-[15px] text-white transition-all duration-200 shadow-[0_4px_20px_-4px_rgba(27,95,173,0.35)]"
                style={{ background: "linear-gradient(135deg, hsl(213,72%,39%), hsl(27,96%,61%))" }}
              >
                Direkt bewerben <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  </section>
  );
};


// ─── Section 7: Weitere Vorteile (2×3 mobile, 3×2 desktop) ────────────────────

const weitereVorteile = [
{
  emoji: "🎁",
  title: "Weihnachts- und Urlaubsgeld",
  desc: "GVP-konform und planbar. Zweimal im Jahr Sonderzahlungen."
},
{
  emoji: "🌙",
  title: "Nacht-, Sonn- und Feiertagszuschläge",
  desc: "Zuschläge nach GVP, steuer- und sozialabgabenfrei im gesetzlich zulässigen Rahmen."
},
{
  emoji: "🌴",
  title: "Bis zu 35 Urlaubstage",
  desc: "Mehr Zeit für dich und deine Familie. Je nach Qualifikation sind bis zu 35 Urlaubstage möglich."
},
{
  emoji: "💰",
  title: "Steuerfreie Lohnbausteine",
  desc: "Zum Beispiel Kitazuschuss und weitere Zusatzleistungen."
},
{
  emoji: "🛡",
  title: "Betriebliche Altersvorsorge",
  desc: "Möglich im Rahmen einer Entgeltumwandlung."
},
{
  emoji: "🤝",
  title: "Team und Wertschätzung",
  desc: "Offene Zusammenarbeit und ehrlicher Umgang."
}];


const WeitereVorteileSection = ({ onOpenModal }: {onOpenModal: () => void;}) =>
<section className="py-10 md:py-16 bg-slate-50">
    <div className="container mx-auto px-4 max-w-4xl">
      <h3 className="font-heading font-bold text-[22px] md:text-[28px] tracking-[-0.02em] text-slate-900 mb-8">
        Weitere Vorteile bei Persos
      </h3>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {weitereVorteile.map((v, i) =>
          <div key={i} className="h-full bg-white rounded-[20px] flex flex-col overflow-hidden"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.04)" }}>
            {/* Gradient top bar – clearly visible on mobile */}
            <div style={{ height: 4, background: "linear-gradient(90deg, hsl(213,72%,39%), hsl(27,96%,61%))", flexShrink: 0 }} />
            <div className="p-4 md:p-5 flex flex-col flex-1">
              <span className="text-2xl mb-3">{v.emoji}</span>
              <h4 className="font-heading font-bold text-[13px] md:text-[15px] text-slate-900 mb-2 leading-tight">
                {v.title}
              </h4>
              <p className="text-[11px] md:text-[13px] text-slate-500 leading-relaxed">
                {v.desc}
              </p>
            </div>
          </div>
      )}
      </div>

      <div className="mt-6 md:mt-8 text-center">
        <GradientButton
        variant="accent"
        className="w-full sm:w-auto min-h-[52px]"
        onClick={onOpenModal}>
        
          Jetzt in 30 Sekunden bewerben <ArrowRight className="w-4 h-4" />
        </GradientButton>
        <p className="text-[13px] text-slate-400 italic mt-2">
          Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.
        </p>
      </div>
    </div>
  </section>;


// ─── Main Exports ──────────────────────────────────────────────────────────────

export {
  InlineCTA,
  DetailBenefits,
  QualifikationsKarten,
  WeitereVorteileSection };


// ─── Quiz Teaser Section ─────────────────────────────────────────────────────
const QuizTeaserSection = () => (
  <section className="py-14 md:py-20 bg-white">
    <div className="container mx-auto px-4">
      <div className="max-w-2xl mx-auto">
        <div className="relative rounded-[24px] overflow-hidden p-8 md:p-10 text-center"
          style={{ background: "hsl(217,45%,9%)", boxShadow: "0 24px 60px rgba(0,0,0,0.15)" }}>
          {/* Ambient glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-orange-500/10 blur-[80px] pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-blue-600/10 blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 text-white/70 text-xs font-heading font-semibold uppercase tracking-widest mb-5">
              <span>💡</span> Noch unsicher?
            </div>
            <h2 className="font-heading font-extrabold text-[22px] md:text-[30px] text-white leading-tight mb-3">
              Berechne in 2 Minuten,{" "}
              <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
                was dir als Pflegekraft wirklich zusteht
              </span>
            </h2>
            <p className="text-white/55 text-[14px] font-body mb-7 max-w-md mx-auto leading-relaxed">
              Unser Vorteils-Quiz zeigt dir auf Basis deines Berufs und deiner Erfahrung, was dir bei Persos wirklich zusteht. Kostenlos. Unverbindlich.
            </p>
            <a href="/quiz"
              className="inline-flex items-center justify-center gap-2 h-[52px] px-8 rounded-xl font-heading font-bold text-[15px] text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 transition-all duration-300 shadow-[0_4px_20px_rgba(249,115,22,0.3)]">
              <span>✨</span> In 2 Minuten zum passenden Job
            </a>
            <div className="flex items-center justify-center gap-5 mt-5">
              {["🔒 Vertraulich", "⚡ Kostenlos", "📊 Individuell"].map(t => (
                <span key={t} className="text-white/30 text-[11px] font-heading">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const BenefitsShowcase = ({ onOpenModal }: {onOpenModal: () => void;}) =>
<>
    <DetailBenefits onOpenModal={onOpenModal} />
    <QualifikationsKarten />
    <WeitereVorteileSection onOpenModal={onOpenModal} />
    <QuizTeaserSection />
  </>;


export default BenefitsShowcase;