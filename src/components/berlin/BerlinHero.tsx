import { useEffect, useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import { imgSrc } from "@/lib/imageHelper";
import { reviewStats } from "@/data/reviewStats";
import berlinSkylineImg from "@/assets/berlin-skyline.webp";
import { trackEvent } from "@/lib/analytics";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const dur = 2200;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      setVal(Math.round(ease * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [target]);
  return <>{val.toLocaleString("de-DE")}{suffix}</>;
}

const STATS = [
  { label: "Berliner Einrichtungen", value: 200, suffix: "+" },
  { label: "besetzte Schichten", value: 120000, suffix: "+" },
  { label: "Jahre in Berlin", value: 8, suffix: "" },
  { label: "Google-Bewertung", value: reviewStats.rating, suffix: "★" },
];

const BerlinHero = () => (
  <section className="relative min-h-[100svh] flex items-center overflow-hidden">
    {/* BG Image */}
    <div className="absolute inset-0">
      <img
        src={imgSrc(berlinSkylineImg)}
        alt="Berlin Skyline"
        className="w-full h-full object-cover"
        fetchPriority="high"
        loading="eager"
        style={{ objectPosition: "center 60%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(217,45%,7%)] via-[hsl(217,45%,9%)]/90 to-[hsl(217,45%,9%)]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(217,45%,7%)] via-transparent to-transparent" />
    </div>

    {/* Ambient glows */}
    <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-600/8 blur-[150px] pointer-events-none" />
    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-orange-500/6 blur-[120px] pointer-events-none" />

    {/* Content */}
    <div className="relative z-10 container mx-auto px-4 pt-28 pb-20">
      <div className="max-w-3xl">
        <AnimatedSection>
          {/* Overline */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-white/75 text-xs font-heading font-semibold uppercase tracking-widest">
              Pflege-Zeitarbeit Berlin · Seit 2017
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-[36px] md:text-[56px] lg:text-[68px] leading-[1.08] tracking-[-0.03em] text-white mb-6">
            Berlin hat{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-transparent">80 Kliniken.</span>
            </span>
            <br />
            Du brauchst nur{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-orange-300 to-orange-200 bg-clip-text text-transparent">einen Arbeitgeber.</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 8" fill="none" preserveAspectRatio="none">
                <path d="M0 6 Q75 1 150 4 Q225 7 300 2" stroke="url(#ul)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <defs><linearGradient id="ul" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#fb923c"/><stop offset="100%" stopColor="#f97316" stopOpacity="0.4"/></linearGradient></defs>
              </svg>
            </span>
          </h1>

          <p className="text-white/65 text-[17px] md:text-[19px] font-body max-w-2xl leading-relaxed mb-8">
            Außertarifliche Bezahlung. Wunschdienstplan. Kein ungeplantes Einspringen.
            <br />
            <span className="text-white/85 font-heading font-semibold">Persos Personal</span> – dein Arbeitgeber, 200+ Berliner Einrichtungen, eine Anlaufstelle.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <a href="/pflegekraefte/#bewerbung" onClick={() => trackEvent("cta_click", { label: "berlin_hero_primary" })}>
              <GradientButton variant="accent" className="w-full sm:w-auto !h-[54px] !text-[15px]">
                Jetzt bewerben – 30 Sek. <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </a>
            <a href="/quiz/" onClick={() => trackEvent("cta_click", { label: "berlin_hero_quiz" })}
              className="inline-flex items-center justify-center gap-2 h-[54px] px-7 rounded-xl font-heading font-semibold text-[15px] text-white border border-white/25 hover:bg-white/10 hover:border-white/40 transition-all duration-200">
              <span>💡</span> Vorteile berechnen
            </a>
          </div>

          <div className="flex items-center gap-2 text-white/50 text-[13px] font-body">
            <span>✓</span><span>Unverbindlich</span>
            <span className="mx-1 opacity-30">·</span>
            <span>✓</span><span>Ohne Lebenslauf</span>
            <span className="mx-1 opacity-30">·</span>
            <span>✓</span><span>Antwort in 24h</span>
          </div>
        </AnimatedSection>

        {/* Stats row */}
        <AnimatedSection delay={300} className="mt-12 pt-10 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s, i) => (
              <div key={s.label}>
                <div className="font-heading font-extrabold text-[28px] md:text-[36px] text-white leading-none mb-1">
                  {i === 3
                    ? <>{s.value}{s.suffix}</>
                    : <><AnimatedNumber target={s.value} suffix={s.suffix} /></>
                  }
                </div>
                <div className="text-white/45 text-[12px] font-heading uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>

    {/* Bottom fade */}
    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
  </section>
);

export default BerlinHero;
