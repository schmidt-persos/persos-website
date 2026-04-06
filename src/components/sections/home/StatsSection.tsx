import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import StickyCardStack from "@/components/ui/StickyCardStack";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import { StatsNurseIcon, StatsPartnerIcon, StatsSpeedIcon, StatsHotlineIcon } from "@/components/icons/StatsIcons";

const statsData = [
  { end: 120000, suffix: "+", label: "Schichten besetzt", Icon: StatsNurseIcon, iconBg: "bg-orange-50" },
  { end: 100, suffix: "+", label: "Kooperationspartner", Icon: StatsPartnerIcon, iconBg: "bg-sky-50" },
  { end: 48, prefix: "<", suffix: "h", label: "Besetzungszeit", Icon: StatsSpeedIcon, iconBg: "bg-orange-50" },
  { static: "24/7", label: "Notfall-Hotline", Icon: StatsHotlineIcon, iconBg: "bg-orange-50" },
];

const StatsSection = () => (
  <section className="py-20 md:py-28 bg-white overflow-x-clip">
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-12">
        <SectionLabel withBar={false} className="justify-center">Persos in Zahlen</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mt-2">
          Zahlen, die für sich sprechen
        </h2>
      </AnimatedSection>

      <StickyCardStack variant="light" className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {statsData.map((stat, i) => (
          <AnimatedSection key={stat.label} delay={i * 100}>
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner text-center">
                <div className={`w-16 h-16 rounded-2xl ${stat.iconBg} flex items-center justify-center mx-auto mb-4`}>
                  <stat.Icon size={36} />
                </div>
                {"static" in stat ? (
                  <div className="font-heading font-extrabold text-4xl md:text-5xl bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent">
                    {stat.static}
                  </div>
                ) : (
                  <AnimatedCounter end={stat.end!} suffix={stat.suffix} prefix={stat.prefix} />
                )}
                <p className="text-[15px] text-slate-500 mt-2">{stat.label}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </StickyCardStack>
    </div>
  </section>
);

export default StatsSection;
