// ── Shared Quiz Components & Types v2 ───────────────────────────────────────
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
    <div className="flex items-center gap-1.5 justify-center mb-3">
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
      className={cn("w-full text-left rounded-xl border transition-all duration-200 p-2.5 flex items-center gap-2.5 group",
        selected
          ? "border-transparent bg-gradient-to-r from-blue-600/30 to-orange-500/20 shadow-[0_0_0_2px_rgba(249,115,22,0.6),0_8px_32px_rgba(249,115,22,0.15)]"
          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25")}>
      <span className="text-lg shrink-0 w-7 text-center leading-none">{option.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("font-heading font-semibold text-[13px] leading-snug", selected ? "text-white" : "text-white/90")}>{option.label}</p>
        {option.sub && <p className="text-[10px] text-white/35 mt-0.5 font-body">{option.sub}</p>}
      </div>
      <div className={cn("w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-200",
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
    <div className="h-[100dvh] flex flex-col items-center justify-center px-4 py-3 relative" style={{ background: "hsl(217,45%,9%)", overflow: "hidden", scrollbarWidth: "none" }}>
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-orange-500/8 blur-[100px]" />
      </div>
      {/* Grid */}
      <div className="pointer-events-none fixed inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 w-full max-w-[460px] flex flex-col">
        {/* Header */}
        <div className="text-center mb-2">
          <a href="/" className="inline-block mb-1"><span className="text-white/40 text-[10px] font-heading tracking-widest uppercase">PERSOS PERSONAL</span></a>
          {!done && title && (
            <>
              <h1 className="font-heading font-extrabold text-[15px] md:text-[17px] text-white leading-tight mb-0.5">{title}</h1>
              {subtitle && <p className="text-white/45 text-[11px] font-body">{subtitle}</p>}
            </>
          )}
        </div>

        {/* Card */}
        <div data-quiz-card className="rounded-[16px] border border-white/10 overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)", boxShadow: "0 32px 80px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.06)" }}>
          <div className="p-3 md:p-4" style={{ maxHeight: "calc(100dvh - 130px)", overflowY: "auto", overscrollBehavior: "contain", scrollbarWidth: "none" } as React.CSSProperties}>{children}</div>
        </div>

        {/* Trust badges */}
        {!done && (
          <div className="flex items-center justify-center gap-4 mt-2">
            {["🔒 Vertraulich", "⚡ 2 Min.", "📊 Kostenlos"].map(t => (
              <span key={t} className="text-white/20 text-[9px] font-heading">{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
