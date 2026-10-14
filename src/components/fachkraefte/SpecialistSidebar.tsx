import { useState, useRef } from "react";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// ── Daten ─────────────────────────────────────────────────────────────────────

const GROUPS = [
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
    label: "1–2 Jahre Ausbildung",
    sublabel: "APH, KPH oder PFA",
    accent: "orange" as const,
    jobs: [
      { slug: "job-als-pflegefachassistent-in",                short: "Pflegefachassistent/in (PFA)" },
      { slug: "job-als-alten-und-krankenpflegehelfer-in-aph-kph", short: "APH / Krankenpflegehelfer/in" },
      { slug: "job-als-stationsassistent-in-stat",             short: "Stationsassistent/in" },
      { slug: "job-als-einzelbetreuer-in-sitzwache",           short: "Einzelbetreuer/in – Sitzwache" },
      { slug: "job-als-pflegehelfer-in-ph",                    short: "Pflegehilfe (mit/ohne Basiskurs)" },
    ],
  },
  {
    id: "spezialisten",
    emoji: "🎓",
    label: "Du bist Spezialist",
    sublabel: "ITS, A&I oder Fachweiterbildung",
    accent: "sky" as const,
    jobs: [
      { slug: "fgkp-its",                  short: "FGKP ITS – Intensivstation" },
      { slug: "fgkp-imc",                  short: "FGKP IMC – Intermediate Care" },
      { slug: "fgkp-notfallpflege",        short: "FGKP Notfallpflege / ZNA" },
      { slug: "fgkp-onkologie",            short: "FGKP Onkologie" },
      { slug: "fgkp-psychiatrie",          short: "FGKP Psychiatrie" },
      { slug: "fgkp-geriatrie",            short: "FGKP Geriatrie" },
      { slug: "fgkp-stroke-unit",          short: "FGKP Stroke Unit" },
    ],
  },
];

// ── Easing – Apple-style spring feel ─────────────────────────────────────────
const EASE = [0.32, 0.72, 0, 1] as const;
const SPRING = { type: "spring", stiffness: 400, damping: 40, mass: 0.8 } as const;

// ── Komponente ────────────────────────────────────────────────────────────────

export const SpecialistSidebar = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [dir, setDir] = useState<1 | -1>(1); // 1 = forward, -1 = back
  const shouldReduce = useReducedMotion();
  const active = GROUPS.find(g => g.id === activeId) ?? null;

  const goTo = (id: string | null) => {
    setDir(id ? 1 : -1);
    setActiveId(id);
  };

  const sky = active?.accent === "sky" || !active;

  return (
    <aside>
      {/* ── Header mit AnimatePresence für sanften Titel-Wechsel ── */}
      <div className="flex items-center gap-2 mb-3 min-h-[24px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {active && (
            <motion.button
              key="back"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18, ease: EASE }}
              onClick={() => goTo(null)}
              className="flex items-center gap-0.5 text-white/40 hover:text-white/80 transition-colors shrink-0"
              style={{ fontSize: 11, fontFamily: "inherit", fontWeight: 600 }}
            >
              <ChevronLeft className="w-3 h-3" />
              Zurück
            </motion.button>
          )}
        </AnimatePresence>

        <div className="relative flex-1 overflow-hidden h-[20px]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.h2
              key={active?.id ?? "root"}
              initial={{ opacity: 0, y: dir > 0 ? 10 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: dir > 0 ? -10 : 10 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="font-heading font-bold text-[15px] text-white leading-tight absolute inset-0 flex items-center"
            >
              {active ? active.label : "Andere Qualifikation?"}
            </motion.h2>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Content mit height-animation ── */}
      <motion.div
        layout
        transition={shouldReduce ? { duration: 0 } : SPRING}
        className="overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          {!active ? (
            <motion.div
              key="categories"
              custom={dir}
              initial={{ opacity: 0, x: shouldReduce ? 0 : -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: shouldReduce ? 0 : -14 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="space-y-2 pb-1"
            >
              {GROUPS.map((g, i) => (
                <motion.button
                  key={g.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2, ease: EASE }}
                  onClick={() => goTo(g.id)}
                  className="w-full text-left group rounded-[14px] p-3.5 transition-colors duration-150 relative overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.11)",
                  }}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  transition2={{ ...SPRING, scale: { duration: 0.15 } } as any}
                >
                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 rounded-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ background: "rgba(255,255,255,0.04)" }}
                  />
                  <div className="relative flex items-center gap-3">
                    <span className="text-xl shrink-0 transition-transform duration-200 group-hover:scale-110">
                      {g.emoji}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-bold text-[13px] text-white leading-tight truncate">
                        {g.label}
                      </p>
                      <p className="text-[11px] text-white/40 mt-0.5 truncate">{g.sublabel}</p>
                    </div>
                    <motion.span
                      initial={{ opacity: 0, x: -4 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className={`text-[11px] font-heading font-semibold shrink-0 ${g.accent === "sky" ? "text-sky-300" : "text-orange-300"}`}
                    >
                      {g.jobs.length}×
                    </motion.span>
                    <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 group-hover:translate-x-0.5 transition-all duration-200 shrink-0" />
                  </div>
                </motion.button>
              ))}

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="text-white/20 text-[10px] font-body text-center pt-1"
              >
                Wähle deine Qualifikation für passende Stellen
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key={active.id}
              custom={dir}
              initial={{ opacity: 0, x: shouldReduce ? 0 : 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: shouldReduce ? 0 : 14 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="space-y-1.5 pb-1"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.05, duration: 0.2 }}
                className="text-white/35 text-[11px] font-body mb-2.5"
              >
                {active.sublabel}
              </motion.p>

              {active.jobs.map((job, i) => (
                <motion.a
                  key={job.slug}
                  href={`/jobs/${job.slug}/`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.2, ease: EASE }}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group flex items-center gap-2.5 rounded-[12px] px-3 py-2.5 border transition-colors duration-150 ${
                    active.accent === "sky"
                      ? "border-sky-500/30 hover:border-sky-400/60 hover:bg-sky-500/10"
                      : "border-orange-500/30 hover:border-orange-400/60 hover:bg-orange-500/8"
                  }`}
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <span className={`text-[10px] font-heading font-bold shrink-0 tabular-nums w-5 ${
                    active.accent === "sky" ? "text-sky-400/70" : "text-orange-400/70"
                  }`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="flex-1 font-heading font-semibold text-[12px] text-white/80 leading-snug group-hover:text-white transition-colors duration-150">
                    {job.short}
                  </p>
                  <ArrowRight className={`w-3 h-3 shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-150 ${
                    active.accent === "sky" ? "text-sky-300" : "text-orange-300"
                  }`} />
                </motion.a>
              ))}

              <motion.a
                href="/pflegekraefte/#bewerbung"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: active.jobs.length * 0.04 + 0.05, duration: 0.2, ease: EASE }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="mt-3 flex items-center justify-center gap-2 w-full h-[40px] rounded-[12px] font-heading font-bold text-[12px] text-white"
                style={{
                  background: "linear-gradient(135deg, hsl(213,72%,39%) 0%, hsl(27,96%,61%) 100%)",
                  boxShadow: "0 4px 20px -4px rgba(27,95,173,0.5), 0 1px 0 rgba(255,255,255,0.1) inset",
                }}
              >
                Direkt bewerben <ArrowRight className="w-3.5 h-3.5" />
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </aside>
  );
};
