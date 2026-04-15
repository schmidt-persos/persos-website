// ── Shared Quiz Components & Types ─────────────────────────────────────────
// Wiederverwendet von QuizPflegekraft.tsx + QuizEinrichtung.tsx

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// ── Types ───────────────────────────────────────────────────────────────────
export type AnswerMap = Record<string, string>;
export interface Option { value: string; label: string; icon: string; sub?: string; }
export interface Step { id: string; question: string; sub?: string; options: Option[]; multiSelect?: boolean; }

// ── ProgressDots ────────────────────────────────────────────────────────────
export function ProgressDots({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5 justify-center mb-5">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className={cn("rounded-full transition-all duration-500",
          i < current  ? "w-6 h-2 bg-gradient-to-r from-blue-500 to-orange-400" :
          i === current ? "w-6 h-2 bg-white/80" : "w-2 h-2 bg-white/20")} />
      ))}
      <span className="text-white/40 text-xs font-heading ml-2">{current + 1} / {total}</span>
    </div>
  );
}

// ── OptionCard ──────────────────────────────────────────────────────────────
export function OptionCard({ option, selected, onClick }: { option: Option; selected: boolean; onClick: () => void }) {
  return (
    <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.98 }}
      className={cn("w-full text-left rounded-xl border transition-all duration-200 p-3 flex items-center gap-3 group",
        selected
          ? "border-transparent bg-gradient-to-r from-blue-600/30 to-orange-500/20 shadow-[0_0_0_2px_rgba(249,115,22,0.6),0_8px_32px_rgba(249,115,22,0.15)]"
          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25")}>
      <span className="text-xl shrink-0 w-8 text-center">{option.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("font-heading font-semibold text-[14px] leading-snug", selected ? "text-white" : "text-white/90")}>{option.label}</p>
        {option.sub && <p className="text-[11px] text-white/40 mt-0.5 font-body">{option.sub}</p>}
      </div>
      <div className={cn("w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-200",
        selected ? "border-orange-400 bg-orange-400" : "border-white/25 group-hover:border-white/50")}>
        {selected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </div>
    </motion.button>
  );
}

// ── Counter ─────────────────────────────────────────────────────────────────
export function Counter({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const dur = 1800; const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      setVal(Math.round(ease * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  return <>{val.toLocaleString("de-DE")}</>;
}

// ── QuizShell (Layout + Glows + Grid) ───────────────────────────────────────
export function QuizShell({ children, title, subtitle, done }: {
  children: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: string;
  done?: boolean;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12 relative overflow-hidden" style={{ background: "hsl(217,45%,9%)" }}>
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-orange-500/8 blur-[100px]" />
      </div>
      {/* Grid */}
      <div className="pointer-events-none fixed inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 w-full max-w-[480px]">
        {/* Header */}
        <div className="text-center mb-4">
          <a href="/" className="inline-block mb-3"><span className="text-white/40 text-xs font-heading tracking-widest uppercase">PERSOS PERSONAL</span></a>
          {!done && title && (
            <>
              <h1 className="font-heading font-extrabold text-[20px] md:text-[24px] text-white leading-tight mb-1.5">{title}</h1>
              {subtitle && <p className="text-white/45 text-[13px] font-body">{subtitle}</p>}
            </>
          )}
        </div>

        {/* Card */}
        <div data-quiz-card className="rounded-[20px] border border-white/10 overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)", boxShadow: "0 32px 80px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.06)" }}>
          <div className="p-4 md:p-5">{children}</div>
        </div>

        {/* Trust badges */}
        {!done && (
          <div className="flex items-center justify-center gap-5 mt-3">
            {["🔒 Vertraulich", "⚡ 2 Min.", "📊 Kostenlos"].map(t => (
              <span key={t} className="text-white/25 text-[10px] font-heading">{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
