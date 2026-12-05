import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import type { JobData } from "@/data/jobsData";
import { PayAsterisk, MitSternen } from "@/components/shared/PayDisclaimerProvider";
import AnimatedSection from "@/components/ui/AnimatedSection";
import StickyCardStack from "@/components/ui/StickyCardStack";
import {
  AnimatedEuroIcon,
  AnimatedCalendarIcon,
  AnimatedClockMiniIcon,
  AnimatedCompassIcon,
  AnimatedStarIcon,
  AnimatedZapIcon,
} from "@/components/icons/AnimatedBenefitIcons";

// CARD_GRADIENT removed – now using CSS classes: .persos-gradient-card, .persos-gradient-card-sm

// ─── Icon mapping ───────────────────────────────────────────────────────────────
type AnimatedIconComponent = React.FC;

const highlightAnimatedIconMap: Array<{ keywords: string[]; Icon: AnimatedIconComponent }> = [
  { keywords: ["euro", "gehalt", "bezahlung", "verdien", "💰", "fair"], Icon: AnimatedEuroIcon },
  { keywords: ["urlaub", "tage", "📅", "kalender"], Icon: AnimatedCalendarIcon },
  { keywords: ["ansprech", "betreuung", "support", "🤝", "24/7"], Icon: AnimatedClockMiniIcon },
  { keywords: ["flexib", "dienstplan", "wunsch", "schicht"], Icon: AnimatedCompassIcon },
  { keywords: ["google", "bewertung", "sterne", "⭐", "4.9", "4,9"], Icon: AnimatedStarIcon },
  { keywords: ["einstieg", "sofort", "start", "schnell"], Icon: AnimatedZapIcon },
  { keywords: ["team", "kollegen", "mitarbeiter"], Icon: AnimatedClockMiniIcon },
  { keywords: ["einarbeitung", "persönlich"], Icon: AnimatedCompassIcon },
  { keywords: ["homeoffice", "home"], Icon: AnimatedCompassIcon },
  { keywords: ["gestaltung", "startup", "verantwortung"], Icon: AnimatedStarIcon },
];

function getAnimatedIcon(text: string): AnimatedIconComponent {
  const lower = text.toLowerCase();
  for (const entry of highlightAnimatedIconMap) {
    if (entry.keywords.some(k => lower.includes(k))) return entry.Icon;
  }
  return AnimatedEuroIcon;
}

function cleanHighlight(text: string): string {
  return text.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u, "").trim();
}

interface UspItem {
  Icon: AnimatedIconComponent;
  title: React.ReactNode;
  desc: string;
}

function getUspItems(job: JobData): UspItem[] {
  if (job.highlights && job.highlights.length >= 4) {
    return job.highlights.slice(0, 4).map(h => {
      const cleaned = cleanHighlight(h);
      const parts = cleaned.split("–");
      const title = parts[0]?.trim() || cleaned;
      const desc = parts[1]?.trim() || "";
      const titleNode = title.toLowerCase().includes("außertariflich")
        ? <>{title}<PayAsterisk /></>
        : title;
      return { Icon: getAnimatedIcon(h), title: titleNode, desc };
    });
  }
  return [
    { Icon: AnimatedEuroIcon, title: <>Außertarifliche Bezahlung<PayAsterisk /></>, desc: "Verdiene mehr als im Durchschnitt – fair und transparent." },
    { Icon: AnimatedCalendarIcon, title: "32 Urlaubstage", desc: "Mehr Erholung für mehr Leistung – du hast es verdient." },
    { Icon: AnimatedClockMiniIcon, title: "24/7 Ansprechpartner", desc: "Wir sind immer für dich da – rund um die Uhr, 365 Tage." },
    { Icon: AnimatedCompassIcon, title: "Flexible Einsatzplanung", desc: "Du bestimmst wann und wo – maximale Flexibilität." },
  ];
}

// ─── Component ──────────────────────────────────────────────────────────────────

interface JobBenefitsShowcaseProps {
  job: JobData;
}

const JobBenefitsShowcase = ({ job }: JobBenefitsShowcaseProps) => {
  const [expanded, setExpanded] = useState(false);
  const hasHighlights = job.highlights && job.highlights.length > 0;
  const hasExpandable = job.expandableBenefits && job.expandableBenefits.length > 0;

  if (!hasHighlights && !hasExpandable) return null;

  const uspItems = getUspItems(job);

  return (
    <section className="relative py-14 md:py-20 bg-white">
      <div className="relative container mx-auto px-4 max-w-4xl">
        {/* Header – dark text on white */}
        <AnimatedSection>
          <div className="section-label-bar mb-4">
            <span>Deine Vorteile bei Persos</span>
          </div>
          <p className="text-base md:text-lg text-slate-500 leading-relaxed mt-3 mb-2 max-w-2xl">
            <MitSternen text={job.benefitsIntro || job.heroTagline || ""} />
          </p>
          <p className="font-heading font-bold text-slate-900 text-base md:text-lg mb-8">
            Dann bieten wir dir:
          </p>
        </AnimatedSection>

        {/* Highlight Cards – Gradient background */}
        {hasHighlights && (
          <StickyCardStack variant="gradient" className="grid sm:grid-cols-2 gap-4">
            {uspItems.map((item, i) => (
              <AnimatedSection key={i} delay={Math.min(i * 100, 300)}>
                <motion.div
                  className="persos-gradient-card group p-5 h-full flex items-start gap-4 cursor-default"
                  whileHover={{
                    y: -4,
                    boxShadow: "0 12px 40px rgba(27,95,173,0.2), 0 4px 24px rgba(0,0,0,0.1)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <item.Icon />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-heading font-bold text-white text-[15px] md:text-base leading-tight break-words">{item.title}</h2>
                    {item.desc && <p className="text-sm text-white/70 mt-0.5 break-words">{item.desc}</p>}
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </StickyCardStack>
        )}

        {/* Expandable Benefits */}
        {hasExpandable && (
          <div className="mt-6">
            <motion.button
              onClick={() => setExpanded(!expanded)}
              className="persos-gradient-card w-full flex items-center justify-between px-5 py-4 cursor-pointer"
              whileHover={{
                boxShadow: "0 8px 32px rgba(27,95,173,0.2), 0 4px 24px rgba(0,0,0,0.1)",
              }}
            >
              <span className="text-[14px] text-white font-heading font-bold">
                🔥 Mehr Benefits entdecken
              </span>
              <motion.div
                animate={expanded ? { rotate: 180 } : { rotate: 0, y: [0, 3, 0] }}
                transition={expanded ? { duration: 0.3 } : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="w-5 h-5 text-white/80" />
              </motion.div>
            </motion.button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid sm:grid-cols-2 gap-3 pt-4 pb-2">
                    {job.expandableBenefits!.map((b, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: i * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="persos-gradient-card-sm flex items-center gap-3 p-4"
                      >
                        <motion.div
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                          style={{ background: "rgba(255,255,255,0.25)" }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.06 + 0.15, type: "spring", stiffness: 500, damping: 15 }}
                        >
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </motion.div>
                        <span className="text-[14px] text-white/90 font-heading font-semibold">{b}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};

export default JobBenefitsShowcase;
