import { useId } from "react";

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

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const qualCards = [
{
  emoji: "🔬",
  title: "Du bist OTA",
  desc: "Operationstechnischer Assistent oder OP-Pflege",
  action: "link" as const,
  href: "/jobs/job-als-ota-op-schwester"
},
{
  emoji: "🧑‍⚕️",
  title: "Du hast 1–2 Jahre Pflegeausbildung",
  desc: "Zum Beispiel APH, KPH oder PFA",
  action: "scroll" as const,
  scrollTarget: "hilfskraefte"
},
{
  emoji: "🎓",
  title: "Du bist Spezialist",
  desc: "Zum Beispiel ITS, AI oder Fachweiterbildung",
  action: "scroll" as const,
  scrollTarget: "fachkraefte-wb"
}];


const QualifikationsKarten = () =>
<section className="py-10 md:py-16 bg-white lg:hidden">
    <div className="container mx-auto px-4 max-w-2xl">
      <AnimatedSection>
        <h3 className="font-heading font-bold text-[20px] md:text-[24px] text-slate-900 mb-6">
          Nicht ganz sicher?
        </h3>
      </AnimatedSection>

      <div className="space-y-3">
        {qualCards.map((card, i) => {
        const inner =
        <AnimatedSection key={i} delay={i * 80}>
              <div className="persos-gradient-border w-full">
                <div className="persos-gradient-border-overlay" />
                <div className="persos-gradient-border-inner p-4 md:p-5 flex items-start gap-4 cursor-pointer group">
                  <span className="text-2xl shrink-0 mt-0.5">{card.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-bold text-[15px] text-slate-900 leading-tight">
                      {card.title}
                    </p>
                    <p className="text-[13px] text-slate-500 mt-0.5">{card.desc}</p>
                    <span className="inline-flex items-center gap-1.5 mt-2 text-[13px] font-heading font-semibold text-sky-600 group-hover:gap-2.5 transition-all">
                      ➡ passende Stellen ansehen <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>;


        if (card.action === "link") {
          return <a key={card.title} href={card.href!}>{inner}</a>;
        }
        return (
          <button key={card.title} onClick={() => scrollToSection(card.scrollTarget!)} className="w-full text-left">
              {inner}
            </button>);

      })}
      </div>
    </div>
  </section>;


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
      <AnimatedSection className="mb-8">
        <h3 className="font-heading font-bold text-[22px] md:text-[28px] tracking-[-0.02em] text-slate-900">
          Weitere Vorteile bei Persos
        </h3>
      </AnimatedSection>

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
              <span>✨</span> Quiz starten – 2 Minuten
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