import { useState } from "react";
import { MitSternen } from "@/components/shared/PayDisclaimerProvider";
import QuickApplyModal from "@/components/ui/QuickApplyModal";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import StickyCardStack from "@/components/ui/StickyCardStack";
import GradientText from "@/components/ui/GradientText";
import { imgSrc } from "@/lib/imageHelper";
import { featuredReviews } from "@/data/reviewStats";
import { initials } from "@/lib/reviews";
import stepImg1 from "@/assets/process-step-1-bewerbung.webp";
import stepImg2 from "@/assets/process-step-2-gespraech.webp";
import stepImg3 from "@/assets/process-step-3-einsatz.webp";

/** Erste Gehaltsaussage „außertarifliche(n) …“ bekommt ihr Sternchen (Owner 19.10.2026); das FAQ-Schema bleibt ohne. */
const mitTarifStern = (a: string) =>
  a.replace(/außertarifl\w*(?: (?:Vergütungsbestandteil|Bestandteil|Bezahlung|Vergütung)\w*)?/, (m) => `${m}*`);

interface AdsLandingSectionProps {
  keyword: string;
  keywordShort: string;
  keywordPlural?: string;
  text: string;
  stat: string;
  statLabel: string;
  trustCards: { icon: string; title: string; text: string }[];
  subheadlineSpecific: string;
  faqs: { q: string; a: string }[];
  onOpenModal?: () => void;
}

const faqCategoryMap: Record<number, string> = {
  0: "Gehalt", 1: "Einstieg", 2: "Dienstplan", 3: "Einstieg", 4: "Gehalt", 5: "Dienstplan",
};

const steps = [
  { num: "01", image: stepImg1, title: "Bewerbung", desc: "Füll unser kurzes Formular aus oder ruf uns an. Dauert keine 30 Sekunden.", time: "~30 Sek", isOrange: false },
  { num: "02", image: stepImg2, title: "Persönliches Gespräch", desc: "Wir lernen dich kennen: Deine Wünsche, deine Stärken, dein Traumjob. Alles vertraulich.", time: "~24h", isOrange: false },
  { num: "03", image: stepImg3, title: "Einsatz starten", desc: "Wir finden den perfekten Match. Oft schon innerhalb von 48 Stunden.", time: "~48h", isOrange: true },
];

const AdsLandingSection = ({
  keywordShort,
  keywordPlural,
  stat,
  statLabel,
  trustCards,
  subheadlineSpecific,
  text,
  faqs,
  onOpenModal,
}: AdsLandingSectionProps) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("Alle");
  const [modalOpen, setModalOpen] = useState(false);
  const handleOpen = () => { if (onOpenModal) { onOpenModal(); } else { setModalOpen(true); } };

  const categories = ["Alle", "Gehalt", "Dienstplan", "Einstieg"];

  // Kürzeste echte 5-Sterne-Bewertung — passt am besten in die schmale FAQ-Spalte.
  // undefined, solange keine echten Google-Daten vorliegen.
  const featuredReview = featuredReviews
    .filter((r) => r.rating === 5)
    .sort((a, b) => a.text.length - b.text.length)[0];

  const filteredFaqs = faqs.map((f, i) => ({ ...f, i, cat: faqCategoryMap[i] || "Einstieg" }))
    .filter(f => activeCategory === "Alle" || f.cat === activeCategory);

  // Nach dem 3. FAQ-Item, bei kürzeren Listen nach dem letzten. Die feste 3 traf
  // bei allen Ads-Seiten (je 3 FAQs, Index 0-2) nie zu — die Karte erschien nie.
  const reviewAfterIdx = Math.min(3, filteredFaqs.length - 1);

  const Noise = () => (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none", zIndex: 0 }}>
      <filter id="ads-noise"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#ads-noise)" />
    </svg>
  );

  return (
    <>
      {/* ── 7. FAQ REVOLUTIONIERT ─────────────────────────────────────────── */}
      <section style={{ background: "#050508", padding: "80px 0 96px", position: "relative", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Noise />
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,0.07) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 780, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <h2 style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: "clamp(28px,5vw,44px)", color: "#fff", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: 20 }}>
                Was {keywordPlural ? keywordPlural : keywordShort}<br />
                <span style={{ background: "linear-gradient(135deg,#93c5fd,#f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  wirklich wissen wollen
                </span>
              </h2>

              {/* Kategorie-Filter */}
              <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" as const }}>
                {["Alle", "Gehalt", "Dienstplan", "Einstieg"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setActiveCategory(cat); setOpenFaq(null); }}
                    style={{
                      padding: "7px 18px", borderRadius: 999,
                      border: `1px solid ${activeCategory === cat ? "rgba(249,115,22,0.5)" : "rgba(255,255,255,0.1)"}`,
                      background: activeCategory === cat ? "rgba(249,115,22,0.12)" : "rgba(255,255,255,0.03)",
                      fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)",
                      fontSize: 13, fontWeight: 700,
                      color: activeCategory === cat ? "rgba(249,163,22,0.95)" : "rgba(255,255,255,0.45)",
                      cursor: "pointer", transition: "all 0.2s",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div style={{ display: "flex", flexDirection: "column" as const, gap: 6 }}>
            {filteredFaqs.map((faq, idx) => (
              <AnimatedSection key={faq.i} delay={idx * 0.06}>
                {/*
                  Echte Google-Bewertung nach dem 3. FAQ-Item.
                  Quelle: src/data/reviews.json. Liegen keine echten Daten vor, wird
                  nichts gerendert — hier stand zuvor eine erfundene Rezension, die als
                  "Google Rezension" ausgezeichnet war (Anhang Nr. 23b UWG).
                */}
                {idx === reviewAfterIdx && featuredReview && (
                  <div style={{
                    padding: "16px 20px", borderRadius: 14, marginBottom: 6,
                    background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)",
                    display: "flex", alignItems: "flex-start", gap: 14,
                  }}>
                    <div aria-hidden="true" style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: 15, color: "#fff" }}>{initials(featuredReview.author)}</div>
                    <div>
                      <div role="img" aria-label={`${featuredReview.rating} von 5 Sternen`} style={{ display: "flex", gap: 2, marginBottom: 5 }}>
                        {[...Array(5)].map((_, i) => <span key={i} aria-hidden="true" style={{ color: i < featuredReview.rating ? "#fbbf24" : "rgba(255,255,255,0.25)", fontSize: 13 }}>★</span>)}
                      </div>
                      <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.55, fontStyle: "italic" }}>
                        „{featuredReview.text}"
                      </p>
                      <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, color: "rgba(255,255,255,0.55)", marginTop: 6 }}>{featuredReview.author} · Google Rezension</p>
                    </div>
                  </div>
                )}

                <div
                  onClick={() => setOpenFaq(openFaq === faq.i ? null : faq.i)}
                  style={{
                    borderRadius: 16, overflow: "hidden", cursor: "pointer",
                    border: `1px solid ${openFaq === faq.i ? "rgba(37,99,235,0.35)" : "rgba(255,255,255,0.07)"}`,
                    background: openFaq === faq.i ? "rgba(37,99,235,0.09)" : "rgba(255,255,255,0.03)",
                    transition: "border-color 0.25s, background 0.25s",
                  }}
                >
                  <div style={{ padding: "18px 22px", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 14, flex: 1 }}>
                      <span style={{
                        flexShrink: 0,
                        fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)",
                        fontWeight: 900, fontSize: 11,
                        color: openFaq === faq.i ? "rgba(147,197,253,0.9)" : "rgba(255,255,255,0.2)",
                        letterSpacing: "0.05em", marginTop: 2,
                        transition: "color 0.25s",
                      }}>
                        {String(faq.i + 1).padStart(2, "0")}
                      </span>
                      <p style={{
                        fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)",
                        fontWeight: 700, fontSize: "clamp(14px,2vw,15px)",
                        color: openFaq === faq.i ? "#fff" : "rgba(255,255,255,0.8)",
                        lineHeight: 1.4, transition: "color 0.25s",
                      }}>
                        {faq.q}
                      </p>
                    </div>
                    <div style={{ transform: `rotate(${openFaq === faq.i ? 180 : 0}deg)`, transition: "transform 0.3s", flexShrink: 0, marginTop: 2 }}>
                      <ChevronDown size={16} color="rgba(255,255,255,0.3)" />
                    </div>
                  </div>

                  {openFaq === faq.i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      style={{ paddingLeft: 56, paddingRight: 22, paddingBottom: 20 }}
                    >
                      <div style={{ borderLeft: "2px solid rgba(249,115,22,0.4)", paddingLeft: 16 }}>
                        <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 14, lineHeight: 1.72, color: "rgba(255,255,255,0.58)" }}>
                          <MitSternen text={mitTarifStern(faq.a)} />
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Bottom CTA */}
          <AnimatedSection delay={0.3}>
            <div style={{ textAlign: "center", marginTop: 52 }}>
              <button
                onClick={handleOpen}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  height: 56, padding: "0 36px", borderRadius: 14,
                  background: "linear-gradient(135deg,#f97316,#ea580c)",
                  boxShadow: "0 4px 32px rgba(249,115,22,0.35)",
                  fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)",
                  fontWeight: 800, fontSize: 16, color: "#fff",
                  border: "none", cursor: "pointer", letterSpacing: "-0.01em",
                }}
              >
                Als {keywordShort} in 30 Sek. bewerben <ArrowRight size={16} />
              </button>
              <p style={{ marginTop: 10, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
                Kostenlos · Unverbindlich · Kein Spam
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
      <QuickApplyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default AdsLandingSection;
