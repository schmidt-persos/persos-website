import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Clock, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { trackEvent } from "@/lib/analytics";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import QuickApplyModal from "@/components/ui/QuickApplyModal";
import { GoogleLogoSVG } from "@/components/icons/HeroIcons";

const googleReviews = [
  { name: "Angela R.", rating: 5, date: "vor 3 Wochen", text: "Sehr professionelle Agentur! Ich wurde von Anfang an super betreut und habe schnell einen tollen Einsatzort gefunden. Immer erreichbar und wirklich hilfsbereit.", avatar: "A", avatarColor: "sky" as const },
  { name: "Markus H.", rating: 5, date: "vor einem Monat", text: "Top Arbeitgeber! Faire Bezahlung, flexible Einsatzplanung und ein Team das wirklich zuhört. Ich würde Persos jederzeit weiterempfehlen.", avatar: "M", avatarColor: "orange" as const },
  { name: "Sandra K.", rating: 5, date: "vor 2 Wochen", text: "Endlich ein Arbeitgeber der seine Versprechen hält. Die Zuschläge kommen pünktlich, die Kommunikation ist einwandfrei und ich fühle mich wertgeschätzt.", avatar: "S", avatarColor: "sky" as const },
  { name: "Thomas B.", rating: 5, date: "vor 2 Monaten", text: "Ich arbeite seit über einem Jahr über Persos und bin rundum zufrieden. Sehr gute Bezahlung und immer einen Ansprechpartner der sich kümmert.", avatar: "T", avatarColor: "orange" as const },
  { name: "Julia W.", rating: 5, date: "vor 5 Wochen", text: "Super nettes Team, faire Konditionen und tolle Einsatzmöglichkeiten. Ich konnte endlich meine Wunscharbeitszeiten realisieren. Absolut empfehlenswert!", avatar: "J", avatarColor: "sky" as const },
  { name: "Kevin L.", rating: 5, date: "vor 6 Wochen", text: "Persos hat mich bei meinem Berufseinstieg toll begleitet. Alle Fragen wurden schnell beantwortet und der erste Einsatz war bereits nach wenigen Tagen da.", avatar: "K", avatarColor: "orange" as const },
  { name: "Nicole F.", rating: 5, date: "vor 3 Monaten", text: "Sehr zufrieden! Die Gehaltszahlungen sind immer pünktlich und das Team ist sehr zuverlässig. Ich fühle mich hier deutlich besser aufgestellt als vorher.", avatar: "N", avatarColor: "sky" as const },
  { name: "Patrick G.", rating: 5, date: "vor einem Monat", text: "Ein echter Mehrwert! Flexible Einsätze, gute Bezahlung und ein Team das immer ein offenes Ohr hat. Ich empfehle Persos uneingeschränkt weiter.", avatar: "P", avatarColor: "orange" as const },
];

const heartGridClasses = [
  "lg:col-start-2 lg:col-span-2",
  "lg:col-start-4 lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-start-2 lg:col-span-2",
  "lg:col-start-4 lg:col-span-2",
  "lg:col-start-3 lg:col-span-2",
];

const GoogleReviewCard = ({ review, isLast }: { review: typeof googleReviews[0]; isLast?: boolean }) => (
  <div
    className="flex flex-col h-full p-5 group"
    style={{ background: "linear-gradient(145deg, #FFFFFF 0%, hsl(213,60%,98%) 100%)", border: "1.5px solid rgba(110,155,210,0.25)", borderRadius: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08)", transition: "all 0.25s ease" }}
    onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 16px 40px rgba(0,0,0,0.22), 0 4px 12px rgba(0,0,0,0.14)"; el.style.borderColor = "rgba(110,155,210,0.5)"; }}
    onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08)"; el.style.borderColor = "rgba(110,155,210,0.25)"; }}
  >
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <GoogleLogoSVG size={16} />
        <span className="font-heading font-bold text-[14px]" style={{ color: "hsl(215,25%,22%)" }}>{review.name}</span>
      </div>
      <span className="text-[11px]" style={{ color: "hsl(215,25%,55%)" }}>{review.date}</span>
    </div>
    <div className="flex gap-0.5 mb-3">
      {[1,2,3,4,5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}
    </div>
    <p className="text-[13.5px] italic leading-[1.7] flex-1 mb-4" style={{ color: "hsl(215,25%,28%)" }}>„{review.text}"</p>
    <div className="mb-3" style={{ height: 1, background: "rgba(0,0,0,0.08)" }} />
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-heading font-bold text-[12px] shrink-0"
          style={{ background: review.avatarColor === "sky" ? "linear-gradient(135deg, hsl(198,93%,60%), hsl(217,91%,60%))" : "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))" }}>
          {review.avatar}
        </div>
        <span className="text-[12px] font-semibold" style={{ color: "hsl(215,25%,35%)" }}>{review.name}</span>
      </div>
      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))", color: "white" }}>✓ Google</span>
    </div>
    {isLast && (
      <div className="flex justify-center mt-4 -mb-1">
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ animation: "float-subtle 2s ease-in-out infinite", willChange: "transform" }} style={{ background: "linear-gradient(135deg, hsl(198,93%,60%), hsl(217,91%,60%))" }}>
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none"><path d="M9 4v10M5 10l4 4 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
    )}
  </div>
);

const TestimonialsSection = () => {
  const [mobileIndex, setMobileIndex] = useState(0);
  const [quickApplyOpen, setQuickApplyOpen] = useState(false);

  return (
    <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: "var(--gradient-brand)" }}>
      <div className="absolute top-[-80px] left-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(198,93%,60%,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(27,96%,61%,0.10) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-[3px] h-5 rounded-full" style={{ background: "rgba(255,255,255,0.6)" }} />
            <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em]" style={{ color: "rgba(255,255,255,0.85)" }}>Was andere sagen</span>
            <div className="w-[3px] h-5 rounded-full" style={{ background: "rgba(255,255,255,0.6)" }} />
          </div>
          <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-white mb-3">
            Echte Bewertungen.{" "}
            <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Echte Menschen.</span>
          </h2>
          <p className="text-[15px] mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>Alle Bewertungen stammen direkt von Google Maps Berlin.</p>
          <div className="inline-flex items-center gap-2 sm:gap-3 rounded-2xl px-4 sm:px-5 py-3 flex-wrap justify-center"
            style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(16px)", boxShadow: "0 4px 24px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.15)" }}>
            <GoogleLogoSVG size={24} />
            <span className="font-heading font-extrabold text-[20px] text-white">4,9</span>
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <div className="hidden sm:block w-px h-5" style={{ background: "rgba(255,255,255,0.3)" }} />
            <span className="text-[13px] font-heading font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>37 Bewertungen</span>
          </div>
        </AnimatedSection>

        {/* Desktop: Heart-Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-6 gap-3 lg:gap-4">
          {googleReviews.map((review, i) => (
            <AnimatedSection key={review.name} delay={i * 60} className={heartGridClasses[i]}>
              <GoogleReviewCard review={review} isLast={i === googleReviews.length - 1} />
            </AnimatedSection>
          ))}
        </div>

        {/* Mobile: Karussell */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div key={mobileIndex} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.28, ease: "easeOut" }}>
              <GoogleReviewCard review={googleReviews[mobileIndex]} />
            </motion.div>
          </AnimatePresence>
          <div className="flex items-center mt-6">
            <button onClick={() => setMobileIndex(i => (i - 1 + googleReviews.length) % googleReviews.length)} aria-label="Vorherige Bewertung"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 shrink-0"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(8px)" }}>
              <ChevronLeft className="w-5 h-5 text-white" />
              <span className="text-[12px] font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>Vorherige</span>
            </button>
            <div className="flex-1 flex items-center justify-center gap-1.5">
              {googleReviews.map((_, i) => (
                <button key={i} onClick={() => setMobileIndex(i)} aria-label={`Bewertung ${i+1} anzeigen`} className="rounded-full transition-all duration-200"
                  style={{ width: i === mobileIndex ? 18 : 7, height: 7, background: i === mobileIndex ? "white" : "rgba(255,255,255,0.3)" }} />
              ))}
            </div>
            <button onClick={() => setMobileIndex(i => (i + 1) % googleReviews.length)} aria-label="Nächste Bewertung"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 shrink-0"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(8px)" }}>
              <span className="text-[12px] font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>Nächste</span>
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <AnimatedSection className="text-center mt-12">
          <GradientButton variant="accent" onClick={() => { trackEvent("cta_click", { label: "jetzt_bewerben", category: "homepage" }); setQuickApplyOpen(true); }}>
            <Clock className="w-4 h-4" />
            Jetzt in 30 Sekunden bewerben <ArrowRight className="w-4 h-4" />
          </GradientButton>
        </AnimatedSection>
      </div>

      <QuickApplyModal isOpen={quickApplyOpen} onClose={() => setQuickApplyOpen(false)} />
    </section>
  );
};

export default TestimonialsSection;
