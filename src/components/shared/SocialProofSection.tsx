import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import StickyCardStack from "@/components/ui/StickyCardStack";
import {
  StatsNurseIcon, StatsPartnerIcon, StatsSpeedIcon, StatsHotlineIcon,
} from "@/components/icons/StatsIcons";

import vivantesLogo from "@/assets/logos/vivantes.png";
import ukbLogo from "@/assets/logos/ukb.png";
import chariteLogo from "@/assets/logos/charite.png";
import kursanaLogo from "@/assets/logos/kursana.png";
import sanaLogo from "@/assets/logos/sana.png";

const statsData: Array<{
  end?: number; prefix?: string; suffix?: string; static?: string;
  label: string; Icon: React.ComponentType<{ size?: number }>; iconBg: string;
}> = [
  { end: 120, suffix: "k+", label: "Besetzte Schichten", Icon: StatsNurseIcon, iconBg: "bg-orange-50" },
  { end: 100, suffix: "+", label: "Kooperationspartner", Icon: StatsPartnerIcon, iconBg: "bg-sky-50" },
  { end: 48, prefix: "<", suffix: "h", label: "Besetzungszeit", Icon: StatsSpeedIcon, iconBg: "bg-orange-50" },
  { static: "24/7", label: "Notfall-Hotline", Icon: StatsHotlineIcon, iconBg: "bg-orange-50" },
];

const clinicLogos = [
  { src: chariteLogo, alt: "Charité Universitätsmedizin Berlin" },
  { src: vivantesLogo, alt: "Vivantes" },
  { src: ukbLogo, alt: "Unfallkrankenhaus Berlin" },
  { src: kursanaLogo, alt: "Kursana" },
  { src: sanaLogo, alt: "Sana Kliniken" },
];

interface SocialProofSectionProps {
  variant?: "b2c" | "b2b";
}

const SocialProofSection = ({ variant = "b2c" }: SocialProofSectionProps) => {
  const descriptionText = variant === "b2b"
    ? "Wir gewinnen mit mehrstufigen Auswahlverfahren die besten Mitarbeiterinnen und Mitarbeiter, denn fachliche Qualifikationen und soziale Kompetenz sind uns gleich wichtig."
    : "Wir gewinnen mit mehrstufigen Auswahlverfahren die besten Mitarbeiterinnen und Mitarbeiter für uns, denn fachliche Qualifikationen wie soziale Kompetenz sind uns gleich wichtig.";

  return (
    <section className="section-surface">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-10">
          <SectionLabel className="justify-center" withBar={false}>Persos in Zahlen</SectionLabel>
          <h2 className="font-heading font-bold text-[24px] md:text-[36px] tracking-[-0.02em] text-slate-900">
            Vor 8 Jahren gegründet und auf 100 Kooperationspartner angewachsen
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mb-10">
            {clinicLogos.map(logo => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className="h-8 md:h-10 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection delay={150} className="text-center mb-10">
          <p className="text-slate-500 text-[16px] max-w-[700px] mx-auto leading-relaxed">
            {descriptionText}
          </p>
        </AnimatedSection>

        <StickyCardStack className="grid grid-cols-2 lg:grid-cols-4 gap-5" variant="light">
          {statsData.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={200 + i * 80}>
              <div className="persos-gradient-border h-full">
                <div className="persos-gradient-border-overlay" />
                <div className="persos-gradient-border-inner flex flex-col items-center text-center py-6">
                  <div className={`w-16 h-16 rounded-2xl ${stat.iconBg} flex items-center justify-center mb-4`}>
                    <stat.Icon size={36} />
                  </div>
                  {"static" in stat && stat.static ? (
                    <div className="font-heading font-extrabold text-3xl md:text-4xl bg-gradient-to-r from-sky-300 to-sky-100 bg-clip-text text-transparent">
                      {stat.static}
                    </div>
                  ) : (
                    <AnimatedCounter end={stat.end!} suffix={stat.suffix} prefix={stat.prefix} />
                  )}
                  <p className="text-[14px] text-slate-500 mt-2">{stat.label}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </StickyCardStack>
      </div>
    </section>
  );
};

export default SocialProofSection;
