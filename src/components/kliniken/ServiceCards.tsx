import { ArrowRight } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { TempWorkIcon, PermanentIcon, CareerIcon, CheckmarkIcon } from "@/components/icons/UtilityIcons";

const services = [
  {
    icon: TempWorkIcon,
    accentColor: "sky" as const,
    title: "Arbeitnehmerüberlassung",
    motto: "Flexible Personallösung",
    mottoColor: "text-sky-500",
    checkColor: "text-sky-500",
    gradientFrom: "from-sky-50",
    gradientTo: "to-sky-100/80",
    circleColor1: "bg-sky-200/50",
    circleColor2: "bg-sky-300/30",
    iconSockelBg: "from-sky-100 to-white",
    pitch: "Kurzfristiger Engpass? Unsere Fachkräfte sind sofort einsatzbereit – risikofrei, da wir der Arbeitgeber bleiben.",
    featured: false,
    badgeLabel: "",
    body: "Sie brauchen kurzfristig qualifiziertes Pflegepersonal? Unsere examinierten Fachkräfte sind sofort einsatzbereit – für Tage, Wochen oder Monate. Risikofrei, da wir der Arbeitgeber bleiben.",
    usps: [
      "Examinierte Fachkräfte aller Qualifikationsstufen und Hilfskräfte",
      "Einsatz ab sofort möglich",
      "Flexible Einsatzdauer",
      "Keine versteckten Kosten neben dem Verrechnungssatz",
      "Bestmögliche Ersatzstellung bei Ausfall",
      "24/7 Notfall-Hotline",
    ],
    cta: "Mehr erfahren",
    link: "/einrichtungen/arbeitnehmerueberlassung/",
    ctaBtnClass: "bg-gradient-to-r from-sky-400 to-blue-500",
  },
  {
    icon: PermanentIcon,
    accentColor: "blue" as const,
    title: "Personalvermittlung",
    motto: "Langfristige Besetzung",
    mottoColor: "text-blue-500",
    checkColor: "text-blue-500",
    gradientFrom: "from-blue-50",
    gradientTo: "to-blue-100/80",
    circleColor1: "bg-blue-200/50",
    circleColor2: "bg-blue-300/30",
    iconSockelBg: "from-blue-100 to-white",
    pitch: "Wir finden den perfekten Match für Ihre Festanstellung – diskret, vorqualifiziert und passgenau.",
    featured: true,
    badgeLabel: "Meistgebucht",
    body: "Sie suchen Fachkräfte für eine Festanstellung? Wir finden den perfekten Match – diskret, professionell und passgenau. Erfolgsbasiert, erst bei Einstellung.",
    usps: [
      "Persönliches Matching statt Massenversand",
      "Vorauswahl & Qualifikationsprüfung",
      "Absolute Diskretion",
      "Erfolgsbasierte Vergütung",
      "Von Pflegehilfskraft bis PDL",
    ],
    cta: "Mehr erfahren",
    link: "/einrichtungen/personalvermittlung/",
    ctaBtnClass: "bg-gradient-to-r from-blue-500 to-blue-600",
  },
  {
    icon: CareerIcon,
    accentColor: "orange" as const,
    title: "Weiterbildung & Coaching",
    motto: "Ihr Team stärken",
    mottoColor: "text-orange-700",
    checkColor: "text-orange-500",
    gradientFrom: "from-orange-50",
    gradientTo: "to-orange-100/80",
    circleColor1: "bg-orange-200/50",
    circleColor2: "bg-orange-300/30",
    iconSockelBg: "from-orange-100 to-white",
    pitch: "Investieren Sie in Ihr bestehendes Team: praxisnahe Coachings direkt in Ihrer Einrichtung, zertifiziert und messbar.",
    featured: false,
    badgeLabel: "",
    body: "Investieren Sie in Ihr bestehendes Team: Zeitmanagement, Stressmanagement, Kommunikation – maßgeschneiderte Coachings direkt in Ihrer Einrichtung.",
    usps: [
      "Praxisnahe, pflegespezifische Inhalte",
      "Vor Ort in Ihrer Einrichtung",
      "Flexible Formate & Dauer",
      "Zertifizierte Coaches",
      "Burnout-Prävention & Resilienz",
      "Messbare Ergebnisse",
    ],
    cta: "Coaching entdecken",
    link: "/einrichtungen/team-coaching/",
    ctaBtnClass: "bg-gradient-to-r from-orange-400 to-orange-500",
  },
];

const ServiceCards = () => {
  const scrollToAnfrage = () => {
    document.getElementById("anfrage")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="grid md:grid-cols-3 gap-6 mt-12 items-start">
      {services.map((s, i) => {
        const Icon = s.icon;
        return (
          <AnimatedSection key={s.title} delay={i * 120} className={s.featured ? "md:scale-[1.03] md:z-10" : ""}>
            <GlassCard
              accentColor={s.accentColor}
              className={`h-full flex flex-col overflow-hidden relative ${
                s.featured ? "shadow-lg ring-1 ring-blue-200/50" : ""
              }`}
            >
              {/* Featured Badge */}
              {s.featured && s.badgeLabel && (
                <div className="absolute top-4 right-4 z-20">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-heading font-bold text-white bg-gradient-to-r from-blue-500 to-blue-600 shadow-md -rotate-2">
                    {s.badgeLabel}
                  </span>
                </div>
              )}

              {/* Gradient Header Panel */}
              <div className={`relative h-[120px] bg-gradient-to-br ${s.gradientFrom} ${s.gradientTo} overflow-hidden shrink-0`}>
                {/* Decorative circles */}
                <div className={`absolute -top-6 -right-6 w-28 h-28 rounded-full ${s.circleColor1}`} />
                <div className={`absolute -bottom-4 -left-4 w-20 h-20 rounded-full ${s.circleColor2}`} />
                {/* Icon sockel */}
                <div className="absolute bottom-0 left-7 translate-y-1/2 z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.iconSockelBg} shadow-md border border-white/80 flex items-center justify-center`}>
                    <Icon size={30} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-7 pt-10 flex flex-col flex-1">
                <h3 className="font-heading font-bold text-[22px] text-slate-900 mb-1">{s.title}</h3>
                <p className={`text-sm font-medium ${s.mottoColor} mb-4`}>{s.motto}</p>
                <p className="text-[15px] text-slate-500 leading-relaxed mb-5">{s.pitch}</p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {s.usps.map((usp) => (
                    <li key={usp} className="flex items-start gap-2.5 text-[15px] text-slate-600">
                      <CheckmarkIcon className={`${s.checkColor} shrink-0 mt-0.5`} />
                      {usp}
                    </li>
                  ))}
                </ul>
                {s.link ? (
                  <a href={s.link}>
                    <GradientButton variant={s.accentColor === "orange" ? "accent" : "primary"} className="w-full mt-auto">
                      {s.cta} <ArrowRight className="w-4 h-4" />
                    </GradientButton>
                  </a>
                ) : (
                  <GradientButton variant="primary" className="mt-auto w-full" onClick={scrollToAnfrage}>
                    {s.cta} <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                )}
              </div>
            </GlassCard>
          </AnimatedSection>
        );
      })}
    </div>
  );
};

export default ServiceCards;
