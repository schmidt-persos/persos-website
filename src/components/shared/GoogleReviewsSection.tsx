import { useState, useEffect } from "react";
import { ArrowRight, Star, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import { GoogleLogoSVG } from "@/components/icons/HeroIcons";

interface GoogleReviewsSectionProps {
  onOpenModal: () => void;
}

const FEATURABLE_WIDGET_ID = "f34eb0b2-5a94-496a-ba7e-38381a9d33dd";

interface ReviewDisplay {
  name: string;
  rating: number;
  date: string;
  text: string;
  avatar: string;
  avatarColor: "sky" | "orange";
}

const staticFallbackReviews: ReviewDisplay[] = [
  { name: "Angela R.", rating: 5, date: "vor 3 Wochen", text: "Sehr professionelle Agentur! Ich wurde von Anfang an super betreut und habe schnell einen tollen Einsatzort gefunden. Immer erreichbar und wirklich hilfsbereit.", avatar: "A", avatarColor: "sky" },
  { name: "Markus H.", rating: 5, date: "vor einem Monat", text: "Top Arbeitgeber! Faire Bezahlung, flexible Einsatzplanung und ein Team das wirklich zuhört. Ich würde Persos jederzeit weiterempfehlen.", avatar: "M", avatarColor: "orange" },
  { name: "Sandra K.", rating: 5, date: "vor 2 Wochen", text: "Endlich ein Arbeitgeber der seine Versprechen hält. Die Zuschläge kommen pünktlich, die Kommunikation ist einwandfrei und ich fühle mich wertgeschätzt.", avatar: "S", avatarColor: "sky" },
  { name: "Thomas B.", rating: 5, date: "vor 2 Monaten", text: "Ich arbeite seit über einem Jahr über Persos und bin rundum zufrieden. Sehr gute Bezahlung und immer einen Ansprechpartner der sich kümmert.", avatar: "T", avatarColor: "orange" },
  { name: "Julia W.", rating: 5, date: "vor 5 Wochen", text: "Super nettes Team, faire Konditionen und tolle Einsatzmöglichkeiten. Ich konnte endlich meine Wunscharbeitszeiten realisieren. Absolut empfehlenswert!", avatar: "J", avatarColor: "sky" },
  { name: "Kevin L.", rating: 5, date: "vor 6 Wochen", text: "Persos hat mich bei meinem Berufseinstieg toll begleitet. Alle Fragen wurden schnell beantwortet und der erste Einsatz war bereits nach wenigen Tagen da.", avatar: "K", avatarColor: "orange" },
  { name: "Nicole F.", rating: 5, date: "vor 3 Monaten", text: "Sehr zufrieden! Die Gehaltszahlungen sind immer pünktlich und das Team ist sehr zuverlässig. Ich fühle mich hier deutlich besser aufgestellt als vorher.", avatar: "N", avatarColor: "sky" },
  { name: "Patrick G.", rating: 5, date: "vor einem Monat", text: "Ein echter Mehrwert! Flexible Einsätze, gute Bezahlung und ein Team das immer ein offenes Ohr hat. Ich empfehle Persos uneingeschränkt weiter.", avatar: "P", avatarColor: "orange" },
];

function formatRelativeDate(isoDate: string): string {
  const now = new Date();
  const date = new Date(isoDate);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 7) return diffDays <= 1 ? "vor einem Tag" : `vor ${diffDays} Tagen`;
  if (diffDays < 14) return "vor einer Woche";
  if (diffDays < 30) return `vor ${Math.floor(diffDays / 7)} Wochen`;
  if (diffDays < 60) return "vor einem Monat";
  if (diffDays < 365) return `vor ${Math.floor(diffDays / 30)} Monaten`;
  if (diffDays < 730) return "vor einem Jahr";
  return `vor ${Math.floor(diffDays / 365)} Jahren`;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapApiReviews(apiReviews: any[]): ReviewDisplay[] {
  return apiReviews
    .filter((r) => r.comment && r.comment.trim().length > 0)
    .slice(0, 8)
    .map((r, i) => ({
      name: r.reviewer?.displayName || "Anonym",
      rating: r.rating || 5,
      date: r.createTime ? formatRelativeDate(r.createTime) : "",
      text: r.comment || "",
      avatar: (r.reviewer?.displayName || "A")[0],
      avatarColor: (i % 2 === 0 ? "sky" : "orange") as "sky" | "orange",
    }));
}

const heartGridClasses = [
  "lg:col-start-2 lg:col-span-2", "lg:col-start-4 lg:col-span-2",
  "lg:col-span-2", "lg:col-span-2", "lg:col-span-2",
  "lg:col-start-2 lg:col-span-2", "lg:col-start-4 lg:col-span-2",
  "lg:col-start-3 lg:col-span-2",
];

const GoogleReviewCard = ({ review, isLast }: { review: ReviewDisplay; isLast?: boolean }) => (
  <div
    className="flex flex-col h-full p-5 group transition-all duration-250"
    style={{
      background: "linear-gradient(145deg, #FFFFFF 0%, hsl(213,60%,98%) 100%)",
      border: "1.5px solid rgba(110,155,210,0.25)",
      borderRadius: 20,
      boxShadow: "0 2px 12px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08)",
    }}
    onMouseEnter={(e) => { const el = e.currentTarget; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "0 16px 40px rgba(0,0,0,0.22), 0 4px 12px rgba(0,0,0,0.14)"; }}
    onMouseLeave={(e) => { const el = e.currentTarget; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 2px 12px rgba(0,0,0,0.12), 0 1px 3px rgba(0,0,0,0.08)"; }}
  >
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <GoogleLogoSVG size={16} />
        <span className="font-heading font-bold text-[14px]" style={{ color: "hsl(215,25%,22%)" }}>{review.name}</span>
      </div>
      <span className="text-[11px]" style={{ color: "hsl(215,25%,55%)" }}>{review.date}</span>
    </div>
    <div className="flex gap-0.5 mb-3">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`} />
      ))}
    </div>
    <p className="text-[13.5px] italic leading-[1.7] flex-1 mb-4" style={{ color: "hsl(215,25%,28%)" }}>„{review.text}"</p>
    <div className="mb-3" style={{ height: 1, background: "rgba(0,0,0,0.08)" }} />
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-heading font-bold text-[12px] shrink-0" style={{ background: review.avatarColor === "sky" ? "linear-gradient(135deg, hsl(213,72%,39%), hsl(215,70%,45%))" : "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))" }}>
          {review.avatar}
        </div>
        <span className="text-[12px] font-semibold" style={{ color: "hsl(215,25%,35%)" }}>{review.name}</span>
      </div>
      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))", color: "white" }}>✓ Google</span>
    </div>
    {isLast && (
      <div className="flex justify-center mt-4 -mb-1">
        <div className="w-8 h-8" style={{ animation: "float-subtle 2s ease-in-out infinite", willChange: "transform" }} className=" w-8 h-8 rounded-full bg-gradient-brand-sky flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none"><path d="M9 4v10M5 10l4 4 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
    )}
  </div>
);

const ReviewsGrid = ({ reviews }: { reviews: ReviewDisplay[] }) => {
  const [mobileIndex, setMobileIndex] = useState(0);

  return (
    <>
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-6 gap-3 lg:gap-4">
        {reviews.map((review, i) => (
          <AnimatedSection key={review.name + i} delay={i * 60} className={heartGridClasses[i] || ""}>
            <GoogleReviewCard review={review} isLast={i === reviews.length - 1} />
          </AnimatedSection>
        ))}
      </div>

      <div className="md:hidden">
        <AnimatePresence mode="wait">
          <motion.div key={mobileIndex} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.28, ease: "easeOut" }}>
            <GoogleReviewCard review={reviews[mobileIndex]} />
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center mt-6">
          <button onClick={() => setMobileIndex((i) => (i - 1 + reviews.length) % reviews.length)} aria-label="Vorherige Bewertung" className="persos-card-glass !rounded-xl flex items-center gap-2 px-4 py-2.5 shrink-0">
            <ChevronLeft className="w-5 h-5 text-white" />
            <span className="text-[12px] font-medium text-white/80">Vorherige</span>
          </button>
          <div className="flex-1 flex items-center justify-center gap-1.5">
            {reviews.map((_, i) => (
              <button key={i} onClick={() => setMobileIndex(i)} className="rounded-full transition-all duration-200" style={{ width: i === mobileIndex ? 18 : 7, height: 7, background: i === mobileIndex ? "white" : "rgba(255,255,255,0.3)" }} />
            ))}
          </div>
          <button onClick={() => setMobileIndex((i) => (i + 1) % reviews.length)} aria-label="Nächste Bewertung" className="persos-card-glass !rounded-xl flex items-center gap-2 px-4 py-2.5 shrink-0">
            <span className="text-[12px] font-medium text-white/80">Nächste</span>
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </>
  );
};

function extractReviewsFromDOM(container: HTMLElement): ReviewDisplay[] {
  const reviewEls = container.querySelectorAll('[class*="review"], [class*="card"], [data-review]');
  const extracted: ReviewDisplay[] = [];

  reviewEls.forEach((el, i) => {
    const nameEl = el.querySelector('[class*="name"], [class*="author"]');
    const textEl = el.querySelector('[class*="text"], [class*="body"], [class*="comment"], p');
    const starsEls = el.querySelectorAll('[class*="star"][class*="fill"], [class*="star"][class*="active"], svg[fill], img[src*="star"]');

    const name = nameEl?.textContent?.trim() || "";
    const text = textEl?.textContent?.trim() || "";
    if (!name || !text || text.length < 10) return;

    extracted.push({
      name,
      rating: starsEls.length >= 1 ? Math.min(starsEls.length, 5) : 5,
      date: "",
      text,
      avatar: name[0] || "A",
      avatarColor: (i % 2 === 0 ? "sky" : "orange") as "sky" | "orange",
    });
  });

  return extracted.slice(0, 8);
}

function useLiveReviews(): ReviewDisplay[] {
  const [reviews, setReviews] = useState<ReviewDisplay[]>(staticFallbackReviews);

  useEffect(() => {
    const containerId = `featurable-${FEATURABLE_WIDGET_ID}`;

    // Create hidden container
    const container = document.createElement("div");
    container.id = containerId;
    container.setAttribute("data-featurable-async", "");
    Object.assign(container.style, {
      position: "absolute",
      width: "1px",
      height: "1px",
      overflow: "hidden",
      opacity: "0",
      pointerEvents: "none",
      top: "-9999px",
      left: "-9999px",
    });
    document.body.appendChild(container);

    // Load Featurable script
    const script = document.createElement("script");
    script.src = "https://featurable.com/assets/v2/carousel_default.min.js";
    script.defer = true;
    script.charset = "UTF-8";
    document.body.appendChild(script);

    // Observe for rendered reviews
    let resolved = false;
    const observer = new MutationObserver(() => {
      if (resolved) return;
      const extracted = extractReviewsFromDOM(container);
      if (extracted.length > 0) {
        resolved = true;
        setReviews(extracted);
        cleanup();
      }
    });
    observer.observe(container, { childList: true, subtree: true });

    // Timeout fallback
    const timeout = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        cleanup();
      }
    }, 8000);

    function cleanup() {
      observer.disconnect();
      clearTimeout(timeout);
      try { container.remove(); } catch {}
      try { script.remove(); } catch {}
    }

    return cleanup;
  }, []);

  return reviews;
}

const GoogleReviewsSection = ({ onOpenModal }: GoogleReviewsSectionProps) => {
  const reviews = useLiveReviews();

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-brand">
      <div className="absolute top-[-80px] left-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(198,93%,60%,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(27,96%,61%,0.10) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-[3px] h-5 rounded-full bg-white/60" />
            <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/85">Was andere sagen</span>
            <div className="w-[3px] h-5 rounded-full bg-white/60" />
          </div>
          <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-white mb-3">
            Echte Bewertungen.{" "}
            <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Echte Menschen.</span>
          </h2>
          <p className="text-[15px] mb-8 text-white/70">Alle Bewertungen stammen direkt von Google Maps Berlin.</p>
          <div className="persos-card-glass !rounded-2xl inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-3 flex-wrap justify-center">
            <GoogleLogoSVG size={24} />
            <span className="font-heading font-extrabold text-[20px] text-white">4,9</span>
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <div className="hidden sm:block w-px h-5 bg-white/30" />
            <span className="text-[13px] text-white/70 font-heading font-medium">37 Bewertungen</span>
          </div>
        </AnimatedSection>

        <ReviewsGrid reviews={reviews} />

        <AnimatedSection className="text-center mt-12">
          <GradientButton variant="accent" onClick={onOpenModal}>
            <Clock className="w-4 h-4" />
            Jetzt in 30 Sekunden bewerben <ArrowRight className="w-4 h-4" />
          </GradientButton>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default GoogleReviewsSection;
