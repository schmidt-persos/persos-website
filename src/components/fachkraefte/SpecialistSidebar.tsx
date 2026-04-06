
import { ArrowRight } from "lucide-react";

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const specialistCards = [
  {
    emoji: "🔬",
    label: "Du bist OTA",
    sublabel: "Operationstechnischer Assistent oder OP-Pflege",
    action: "link" as const,
    href: "/jobs/job-als-ota-op-schwester",
    ctaText: "passende Stellen ansehen",
    gradient: "sky",
  },
  {
    emoji: "🧑‍⚕️",
    label: "1–2 Jahre Pflegeausbildung",
    sublabel: "APH, KPH oder PFA",
    action: "scroll" as const,
    scrollTarget: "hilfskraefte",
    ctaText: "passende Stellen ansehen",
    gradient: "orange",
  },
  {
    emoji: "🎓",
    label: "Du bist Spezialist",
    sublabel: "ITS, AI oder Fachweiterbildung",
    action: "scroll" as const,
    scrollTarget: "fachkraefte-wb",
    ctaText: "passende Stellen ansehen",
    gradient: "sky",
  },
];

export const SpecialistSidebar = () => (
  <aside className="space-y-3">
    <div className="mb-2">
      <h3 className="font-heading font-bold text-[18px] text-white mb-1">Andere Qualifikation?</h3>
    </div>

    {specialistCards.map((card) => {
      const isOrange = card.gradient === "orange";
      const content = (
        <div
          className="group rounded-2xl p-4 transition-all duration-300 cursor-pointer"
          style={{
            background: "rgba(255,255,255,0.10)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.15)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.10)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
          }}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl shrink-0 mt-0.5">{card.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="font-heading font-bold text-[14px] text-white leading-tight">{card.label}</p>
              {card.sublabel && <p className="text-[11px] text-white/50 mt-0.5">{card.sublabel}</p>}
              <span className={`inline-flex items-center gap-1 mt-2 text-[12px] font-heading font-semibold ${isOrange ? "text-orange-300" : "text-sky-300"} group-hover:gap-2 transition-all`}>
                ➡ {card.ctaText} <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      );

      if (card.action === "link") {
        return <a key={card.label} href={card.href!}>{content}</a>;
      }
      return (
        <button key={card.label} onClick={() => scrollToSection(card.scrollTarget!)} className="w-full text-left">
          {content}
        </button>
      );
    })}
  </aside>
);
