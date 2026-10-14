import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const QUESTIONS = [
  "Was hält dich gerade zurück?",
  "Was steht dir wirklich zu?",
  "Finden wir es gemeinsam heraus.",
];

const BerlinQuizTeaser = () => {
  const [qi, setQi] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setQi(p => (p + 1) % QUESTIONS.length);
        setVisible(true);
      }, 500);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "hsl(217,45%,9%)" }}>
      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] rounded-full bg-orange-500/8 blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <AnimatedSection>
          {/* Animated question */}
          <div className="mb-3 h-[52px] flex items-center justify-center">
            <p
              className="font-heading font-extrabold text-[26px] md:text-[38px] text-white/50 tracking-[-0.02em] transition-all duration-500"
              style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(-8px)" }}
            >
              {QUESTIONS[qi]}
            </p>
          </div>

          {/* Main headline */}
          <h2 className="font-heading font-extrabold text-[32px] md:text-[52px] lg:text-[64px] text-white leading-[1.05] tracking-[-0.03em] mb-6">
            Finden wir es raus.
            <br />
            <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">2 Minuten.</span>
          </h2>

          <p className="text-white/50 text-[16px] md:text-[18px] font-body max-w-lg mx-auto mb-10 leading-relaxed">
            Kostenlos. Unverbindlich. Auf deinen Beruf und deine Erfahrung zugeschnitten.
            Kein Lebenslauf, keine E-Mail-Schikane.
          </p>

          {/* Social proof */}
          <div className="inline-flex items-center gap-2.5 bg-white/8 border border-white/12 rounded-full px-5 py-2.5 mb-8">
            <div className="flex -space-x-1.5">
              {["🧑‍⚕️","👩‍⚕️","🩺","👨‍⚕️"].map((e,i) => (
                <span key={i} className="w-7 h-7 rounded-full bg-white/10 border-2 border-[hsl(217,45%,9%)] flex items-center justify-center text-sm">{e}</span>
              ))}
            </div>
            <span className="text-white/55 text-[13px] font-heading">
              <strong className="text-white/85">247+</strong> Berliner Pflegekräfte haben das Quiz diese Woche gemacht
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/quiz/"
              className="inline-flex items-center justify-center gap-2.5 h-[58px] px-10 rounded-2xl font-heading font-bold text-[16px] text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 transition-all duration-300 shadow-[0_8px_32px_rgba(249,115,22,0.35)]">
              <span>✨</span> Dein Vorteilsprofil berechnen <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/pflegekraefte/#bewerbung"
              className="inline-flex items-center justify-center gap-2 h-[58px] px-8 rounded-2xl font-heading font-semibold text-[15px] text-white/70 border border-white/15 hover:border-white/30 hover:text-white/90 transition-all duration-200">
              Direkt bewerben
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default BerlinQuizTeaser;
