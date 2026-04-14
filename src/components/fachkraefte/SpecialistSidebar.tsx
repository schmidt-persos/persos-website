import { useState } from "react";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ── Daten ────────────────────────────────────────────────────────────────────

const GROUPS = [
  {
    id: "ota",
    emoji: "🔬",
    label: "Du bist OTA",
    sublabel: "OP-Pflege & Funktionsdienst",
    accent: "sky" as const,
    jobs: [
      { slug: "job-als-ota-op-schwester",  short: "OTA / OP-Schwester/-pfleger" },
      { slug: "fgkp-op-pflege",            short: "FGKP OP-Pflege" },
    ],
  },
  {
    id: "hilfskraefte",
    emoji: "🧑‍⚕️",
    label: "1–2 Jahre Ausbildung",
    sublabel: "APH, KPH oder PFA",
    accent: "orange" as const,
    jobs: [
      { slug: "job-als-pflegefachassistent-in",              short: "Pflegefachassistent/in (PFA)" },
      { slug: "job-als-alten-und-krankenpflegehelfer-in-aph-kph", short: "APH / Krankenpflegehelfer/in" },
      { slug: "job-als-stationsassistent-in-stat",           short: "Stationsassistent/in" },
      { slug: "job-als-einzelbetreuer-in-sitzwache",         short: "Einzelbetreuer/in – Sitzwache" },
      { slug: "job-als-pflegehelfer-in-ph",                  short: "Pflegehilfe (mit/ohne Basiskurs)" },
    ],
  },
  {
    id: "spezialisten",
    emoji: "🎓",
    label: "Du bist Spezialist",
    sublabel: "ITS, A&I oder Fachweiterbildung",
    accent: "sky" as const,
    jobs: [
      { slug: "fgkp-its",                      short: "FGKP ITS – Intensivstation" },
      { slug: "fgkp-imc",                      short: "FGKP IMC – Intermediate Care" },
      { slug: "fgkp-notfallpflege",             short: "FGKP Notfallpflege / ZNA" },
      { slug: "fgkp-onkologie",                short: "FGKP Onkologie" },
      { slug: "fgkp-psychiatrie",              short: "FGKP Psychiatrie" },
      { slug: "fgkp-geriatrie",               short: "FGKP Geriatrie" },
      { slug: "fgkp-stroke-unit",             short: "FGKP Stroke Unit" },
    ],
  },
];

// ── Komponente ───────────────────────────────────────────────────────────────

export const SpecialistSidebar = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = GROUPS.find(g => g.id === activeId) ?? null;

  const accentColor = (a: "sky" | "orange") =>
    a === "sky" ? "text-sky-300" : "text-orange-300";

  const accentBorder = (a: "sky" | "orange") =>
    a === "sky"
      ? "border-sky-500/40 hover:border-sky-400/70"
      : "border-orange-500/40 hover:border-orange-400/70";

  return (
    <aside>
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        {active && (
          <button
            onClick={() => setActiveId(null)}
            className="flex items-center gap-1 text-white/40 hover:text-white/80 transition-colors text-[12px] font-heading"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Zurück
          </button>
        )}
        <h3 className="font-heading font-bold text-[16px] text-white leading-tight">
          {active ? active.label : "Andere Qualifikation?"}
        </h3>
      </div>

      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>

          {/* ── VIEW A: Kategorie-Karten ── */}
          {!active && (
            <motion.div
              key="categories"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              {GROUPS.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setActiveId(g.id)}
                  className="w-full text-left group rounded-xl p-3.5 transition-all duration-200 border"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    backdropFilter: "blur(12px)",
                    borderColor: "rgba(255,255,255,0.12)",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.22)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl shrink-0">{g.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-bold text-[13px] text-white leading-tight truncate">
                        {g.label}
                      </p>
                      <p className="text-[11px] text-white/45 mt-0.5 truncate">{g.sublabel}</p>
                    </div>
                    <span className={`text-[11px] font-heading font-semibold shrink-0 ${accentColor(g.accent)} opacity-0 group-hover:opacity-100 transition-opacity`}>
                      {g.jobs.length} Jobs →
                    </span>
                  </div>
                </button>
              ))}

              {/* Subtext */}
              <p className="text-white/25 text-[10px] font-body text-center pt-1">
                Wähle deine Qualifikation für passende Stellen
              </p>
            </motion.div>
          )}

          {/* ── VIEW B: Job-Liste ── */}
          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1.5"
            >
              {/* Sublabel */}
              <p className="text-white/40 text-[11px] font-body mb-2">{active.sublabel}</p>

              {active.jobs.map((job, i) => (
                <motion.a
                  key={job.slug}
                  href={`/jobs/${job.slug}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.2 }}
                  className={`group flex items-center gap-2.5 rounded-xl px-3 py-2.5 border transition-all duration-200 ${accentBorder(active.accent)}`}
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  <span className={`text-[11px] font-heading font-bold shrink-0 ${accentColor(active.accent)}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="flex-1 font-heading font-semibold text-[12px] text-white/85 leading-snug group-hover:text-white transition-colors">
                    {job.short}
                  </p>
                  <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${accentColor(active.accent)} opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200`} />
                </motion.a>
              ))}

              {/* CTA Bewerbung */}
              <a
                href="/pflegekraefte#bewerbung"
                className="mt-3 flex items-center justify-center gap-2 w-full h-[40px] rounded-xl font-heading font-bold text-[12px] text-white transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, hsl(213,72%,39%), hsl(27,96%,61%))",
                  boxShadow: "0 4px 16px -4px rgba(27,95,173,0.4)",
                }}
              >
                Direkt bewerben <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </aside>
  );
};
