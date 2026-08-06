import { useRef, useState, useEffect } from "react";
import { Check, Star, Plus } from "lucide-react";
import type { JobSkill } from "@/data/jobsData";

const priorityConfig = {
  required: {
    label: "Pflicht",
    icon: Check,
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-700",
    badgeBorder: "border border-sky-200/60",
  },
  important: {
    label: "Wichtig",
    icon: Star,
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
    badgeBorder: "border border-amber-200",
  },
  bonus: {
    label: "Bonus",
    icon: Plus,
    badgeBg: "bg-orange-50",
    badgeText: "text-orange-600",
    badgeBorder: "border border-orange-200/60",
  },
};

const SkillBar = ({ icon, name, hint, priority }: JobSkill) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const config = priorityConfig[priority];
  const Icon = config.icon;

  return (
    <div
      ref={ref}
      className="persos-gradient-border"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
      }}
    >
      <div className="persos-gradient-border-overlay" />

      <div className="persos-gradient-border-inner flex flex-row items-start gap-4 text-left">
        {/* Badge – top right */}
        <span className={`
          priority-badge absolute top-4 right-4
          ${config.badgeBg} ${config.badgeText} ${config.badgeBorder}
        `}>
          <Icon className="w-3 h-3" strokeWidth={2.5} />
          {config.label}
        </span>

        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0">
          <span className="text-[24px] leading-none" role="img" aria-label={name}>
            {icon}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 min-w-0 pr-16">
          <h3 className="font-heading font-bold text-[15px] text-slate-900 mb-1 leading-tight">
            {name}
          </h3>
          <p className="text-[13px] text-slate-500 leading-relaxed">
            {hint}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SkillBar;
