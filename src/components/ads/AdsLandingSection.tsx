import { useState } from "react";
import QuickApplyModal from "@/components/ui/QuickApplyModal";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import StickyCardStack from "@/components/ui/StickyCardStack";
import GradientText from "@/components/ui/GradientText";
import { imgSrc } from "@/lib/imageHelper";
import stepImg1 from "@/assets/process-step-1-bewerbung.webp";
import stepImg2 from "@/assets/process-step-2-gespraech.webp";
import stepImg3 from "@/assets/process-step-3-einsatz.webp";

interface AdsLandingSectionProps {
  keyword: string;
  keywordShort: string;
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

  const filteredFaqs = faqs.map((f, i) => ({ ...f, i, cat: faqCategoryMap[i] || "Einstieg" }))
    .filter(f => activeCategory === "Alle" || f.cat === activeCategory);

  const Noise = () => (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none", zIndex: 0 }}>
      <filter id="ads-noise"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#ads-noise)" />
    </svg>
  );

  return (
    <>
      {/* ── 5. STAT + CTA ─────────────────────────────────────────────────── */}
      <section style={{ background: "#050508", position: "relative", overflow: "hidden", padding: "80px 0 88px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Noise />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(249,115,22,0.08) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px", textAlign: "center", position: "relative", zIndex: 1 }}>
          <AnimatedSection>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.25)", marginBottom: 20 }}>
              Wir suchen dich
            </p>
            <p style={{
              fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)",
              fontWeight: 900,
              fontSize: "clamp(72px, 14vw, 112px)",
              lineHeight: 1,
              background: "linear-gradient(135deg,#93c5fd,#f97316)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: 8,
              letterSpacing: "-0.04em",
            }}>
              {stat}
            </p>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 700, fontSize: 16, color: "rgba(255,255,255,0.45)", letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: 16 }}>
              {statLabel}
            </p>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 700, fontSize: "clamp(18px,3vw,24px)", color: "#fff", letterSpacing: "-0.01em", marginBottom: 8, lineHeight: 1.35 }}>
              {subheadlineSpecific}
            </p>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 15, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 40px" }}>
              {text}
            </p>

            {/* Trust Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 48 }} className="ads-trust-grid">
              {trustCards.map((c, i) => (
                <div key={i} style={{ padding: "20px 18px", borderRadius: 16, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", textAlign: "left" as const }}>
                  <div style={{ fontSize: 26, marginBottom: 10 }}>{c.icon}</div>
                  <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 800, fontSize: 14, color: "#fff", marginBottom: 6 }}>{c.title}</p>
                  <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.55 }}>{c.text}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={handleOpen}
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                height: 58, padding: "0 40px", borderRadius: 14,
                background: "linear-gradient(135deg,#f97316,#ea580c)",
                boxShadow: "0 4px 40px rgba(249,115,22,0.4)",
                fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)",
                fontWeight: 800, fontSize: 17, color: "#fff",
                border: "none", cursor: "pointer", letterSpacing: "-0.01em",
              }}
            >
              Bewirb dich jetzt <ArrowRight size={18} />
            </button>
            <p style={{ marginTop: 12, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
              Kostenlos · Unverbindlich · In 30 Sekunden
            </p>
          </AnimatedSection>
        </div>

        <style>{`@media(max-width:640px){.ads-trust-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── 6. PROZESS IN 3 SCHRITTEN ────────────────────────────────────── */}
      <section style={{ background: "linear-gradient(135deg,hsl(213,70%,97%) 0%,hsl(213,70%,96%) 100%)", padding: "80px 0 88px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,hsl(213,65%,92%) 0%,transparent 70%)", opacity: 0.6, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle,hsl(213,65%,93%) 0%,transparent 70%)", opacity: 0.4, pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <span style={{ display: "inline-block", fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" as const, color: "hsl(213,72%,39%)", background: "hsl(213,70%,94%)", padding: "6px 14px", borderRadius: 999, marginBottom: 16 }}>
                In 3 Schritten zum Traumjob
              </span>
              <h2 style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 800, fontSize: "clamp(26px,4vw,40px)", letterSpacing: "-0.02em", color: "hsl(222,47%,11%)", lineHeight: 1.2 }}>
                So einfach geht's mit{" "}
                <span style={{ background: "linear-gradient(135deg,hsl(213,72%,39%),hsl(27,96%,61%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Persos
                </span>
              </h2>
              <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 17, color: "hsl(215,16%,47%)", marginTop: 8, maxWidth: 520, margin: "8px auto 0" }}>
                Kein Papierkram, kein Warten. Wir machen den Großteil der Arbeit für dich.
              </p>
            </div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }} className="ads-steps-grid">
            {steps.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 0.1}>
                <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 24px -4px rgba(15,23,42,0.10)" }}>
                  <div style={{ position: "relative", height: 220, overflow: "hidden" }}>
                    <img src={imgSrc(step.image as any)} alt={step.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(15,23,42,0.18) 0%,transparent 50%)" }} />
                    <div style={{
                      position: "absolute", top: 16, left: 16,
                      width: 38, height: 38, borderRadius: "50%",
                      background: step.isOrange ? "linear-gradient(135deg,hsl(27,96%,61%),hsl(25,95%,53%))" : "linear-gradient(135deg,hsl(213,72%,39%),hsl(215,70%,45%))",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 700, fontSize: 13, color: "#fff",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
                    }}>
                      {step.num}
                    </div>
                  </div>
                  <div style={{ padding: "24px 24px 28px" }}>
                    <h3 style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 700, fontSize: 19, color: "hsl(222,47%,11%)", marginBottom: 8 }}>{step.title}</h3>
                    <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 15, color: "hsl(215,16%,47%)", lineHeight: 1.65, marginBottom: 16 }}>{step.desc}</p>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      padding: "6px 12px", borderRadius: 999,
                      background: step.isOrange ? "hsl(27,96%,95%)" : "hsl(213,70%,94%)",
                      fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, fontWeight: 700,
                      color: step.isOrange ? "hsl(25,95%,53%)" : "hsl(213,72%,39%)",
                    }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor", flexShrink: 0 }} />
                      {step.time}
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){.ads-steps-grid{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── 7. FAQ REVOLUTIONIERT ─────────────────────────────────────────── */}
      <section style={{ background: "#050508", padding: "80px 0 96px", position: "relative", overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Noise />
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,0.07) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 780, margin: "0 auto", padding: "0 20px", position: "relative", zIndex: 1 }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <h2 style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: "clamp(28px,5vw,44px)", color: "#fff", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: 20 }}>
                Was {keywordShort}e<br />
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
                {/* Google Review nach dem 3. FAQ-Item */}
                {idx === 3 && activeCategory === "Alle" && (
                  <div style={{
                    padding: "16px 20px", borderRadius: 14, marginBottom: 6,
                    background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)",
                    display: "flex", alignItems: "flex-start", gap: 14,
                  }}>
                    <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: 15, color: "#fff" }}>S</div>
                    <div>
                      <div style={{ display: "flex", gap: 2, marginBottom: 5 }}>
                        {[...Array(5)].map((_, i) => <span key={i} style={{ color: "#fbbf24", fontSize: 13 }}>★</span>)}
                      </div>
                      <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.55, fontStyle: "italic" }}>
                        "Innerhalb von 2 Tagen hatte ich meinen ersten Einsatz. Das Team ist super persönlich und man fühlt sich nicht wie eine Nummer."
                      </p>
                      <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 6 }}>Sandra K. · GKP Berlin · Google Rezension</p>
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
                          {faq.a}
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
