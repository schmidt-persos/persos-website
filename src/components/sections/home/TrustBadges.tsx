import { bisZu, HOECHSTER_WERT } from "@/data/gehaelter";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import StickyCardStack from "@/components/ui/StickyCardStack";
import {
  TopPaymentHeroIcon, NightShiftHeroIcon,
  CalendarChoiceHeroIcon, GiftBoxHeroIcon,
} from "@/components/icons/HeroIcons";

const benefitCards = [
  {
    Icon: TopPaymentHeroIcon, iconBg: "bg-orange-50",
    highlight: `${bisZu(HOECHSTER_WERT)}*`, highlightGrad: "from-orange-400 to-orange-500",
    title: "Top-Bezahlung",
    desc: <><>Außertarifliche Vergütung</><PayAsterisk /> weit über dem Marktdurchschnitt</>,
  },
  {
    Icon: NightShiftHeroIcon, iconBg: "bg-sky-50",
    highlight: "Nacht & So.", highlightGrad: "from-sky-400 to-blue-600",
    title: "Zuschläge",
    desc: "Nacht-, Sonntags- und Feiertagszuschläge zusätzlich zur Grundvergütung",
  },
  {
    Icon: CalendarChoiceHeroIcon, iconBg: "bg-sky-50",
    highlight: "100% frei", highlightGrad: "from-sky-400 to-blue-600",
    title: "Dienstwahl",
    desc: "Du entscheidest selbst, wann, wo und wie viel du arbeitest",
  },
  {
    Icon: GiftBoxHeroIcon, iconBg: "bg-orange-50",
    highlight: "2×/Jahr", highlightGrad: "from-orange-400 to-orange-500",
    title: "Urlaubs- & Weihnachtsgeld",
    desc: "Urlaubs- und Weihnachtsgeld als Standard – kein Verhandeln nötig",
  },
];

const TrustBadges = () => (
  <section
    className="relative py-20 md:py-28 overflow-x-clip"
    style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(204,94%,97%) 0%, white 60%)" }}
  >
    <div className="container mx-auto px-4">
      <AnimatedSection className="text-center mb-14">
        <SectionLabel className="justify-center" withBar={false}>Deine Benefits bei Persos</SectionLabel>
        <h2 className="font-heading font-bold text-[28px] md:text-[38px] tracking-[-0.02em] text-slate-900 mt-2">
          Was dich bei uns erwartet
        </h2>
        <p className="text-slate-500 text-[16px] max-w-[500px] mx-auto mt-3">
          Außertariflich<PayAsterisk />. Flexibel. Mit Herz. Das ist kein Versprechen – das ist Standard.
        </p>
      </AnimatedSection>

      <StickyCardStack variant="light" className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {benefitCards.map((card, i) => (
          <AnimatedSection key={card.title} delay={i * 80}>
            <div className="persos-gradient-border h-full">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-full ${card.iconBg} flex items-center justify-center`}>
                  <card.Icon size={34} />
                </div>
                <p className={`font-heading font-black text-3xl bg-gradient-to-r ${card.highlightGrad} bg-clip-text text-transparent mt-5 tracking-[-0.02em]`}>
                  {card.highlight}
                </p>
                <p className="font-heading font-bold text-[17px] text-slate-900 mt-1.5">{card.title}</p>
                <div className="w-full h-px bg-slate-100 my-3" />
                <p className="text-[13px] text-slate-500 leading-relaxed">{card.desc}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </StickyCardStack>
    </div>
  </section>
);

export default TrustBadges;
