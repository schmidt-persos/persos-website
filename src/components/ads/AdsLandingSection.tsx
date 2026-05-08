import { motion } from "framer-motion";
import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";

interface AdsLandingSectionProps {
  keyword: string;
  keywordShort: string;
  text: string;
  stat: string;
  statLabel: string;
  trustCards: { icon: string; title: string; text: string }[];
  subheadlineSpecific: string;
  onOpenModal?: () => void;
}

const AdsLandingSection = ({
  keyword,
  keywordShort,
  text,
  stat,
  statLabel,
  trustCards,
  subheadlineSpecific,
  onOpenModal,
}: AdsLandingSectionProps) => {
  return (
    <>
      {/* ── KEYWORD HERO SECTION ── */}
      <section style={{ background: "#050508", position: "relative", overflow: "hidden", padding: "72px 0 64px" }}>
        {/* Noise */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none" }}>
          <filter id="n2"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width="100%" height="100%" filter="url(#n2)" />
        </svg>
        {/* Glow */}
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(37,99,235,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px", display: "grid", gridTemplateColumns: "1fr 2fr", gap: 48, alignItems: "center" }} className="ads-grid">
          {/* STAT */}
          <AnimatedSection>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: "clamp(56px, 10vw, 88px)", lineHeight: 1, background: "linear-gradient(135deg,#93c5fd,#f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 8 }}>
                {stat}
              </p>
              <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", textTransform: "uppercase" as const }}>
                {statLabel}
              </p>
            </div>
          </AnimatedSection>

          {/* TEXT */}
          <AnimatedSection delay={0.15}>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" as const, color: "rgba(249,115,22,0.7)", marginBottom: 14 }}>
              {keyword}
            </p>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 700, fontSize: "clamp(20px, 3vw, 26px)", color: "#ffffff", lineHeight: 1.4, marginBottom: 16, letterSpacing: "-0.01em" }}>
              {subheadlineSpecific}
            </p>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 15, lineHeight: 1.75, color: "rgba(255,255,255,0.55)" }}>
              {text}
            </p>
          </AnimatedSection>
        </div>

        <style>{`
          @media (max-width: 640px) {
            .ads-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          }
        `}</style>
      </section>

      {/* ── TRUST CARDS ── */}
      <section style={{ background: "#0a0d14", padding: "56px 0 64px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <AnimatedSection>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.2)", textAlign: "center", marginBottom: 36 }}>
              Was dich bei Persos erwartet
            </p>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="trust-grid">
            {trustCards.map((card, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div style={{
                  padding: "28px 24px",
                  borderRadius: 20,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  height: "100%",
                  transition: "border-color 0.3s, background 0.3s",
                }}>
                  <div style={{ fontSize: 32, marginBottom: 16 }}>{card.icon}</div>
                  <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 800, fontSize: 16, color: "#fff", marginBottom: 10, letterSpacing: "-0.01em" }}>
                    {card.title}
                  </p>
                  <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.5)" }}>
                    {card.text}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .trust-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
};

export default AdsLandingSection;

