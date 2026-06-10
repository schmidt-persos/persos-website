import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { ArrowLeft, ArrowRight, ChevronRight, Check, MapPin } from "lucide-react";
import { TopPaymentHeroIcon, CalendarChoiceHeroIcon } from "@/components/icons/HeroIcons";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import { Hotline247Icon, SpeedClockIcon, QualityGuaranteeIcon, PartnershipIcon, QualifiedShieldIcon } from "@/components/kliniken/KlinikenTrustIcons";
import { jobsData, type JobData } from "@/data/jobsData";
import { jobHeroImages } from "@/data/jobImages";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";
import SkillBar from "@/components/jobs/SkillBar";
import KarriereBewerbung from "@/components/karriere/KarriereBewerbung";
import RelatedJobs from "@/components/jobs/RelatedJobs";
import StickyCardStack from "@/components/ui/StickyCardStack";
import JobBenefitsShowcase from "@/components/jobs/JobBenefitsShowcase";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const defaultUspItems = [
  { Icon: TopPaymentHeroIcon, title: <><>Außertarifliche Bezahlung</><PayAsterisk /></>, desc: "Verdiene mehr als im Durchschnitt – fair und transparent." },
  { Icon: CalendarChoiceHeroIcon, title: "32 Urlaubstage", desc: "Mehr Erholung für mehr Leistung – du hast es verdient." },
  { Icon: Hotline247Icon, title: "24/7 Ansprechpartner", desc: "Wir sind immer für dich da – rund um die Uhr, 365 Tage." },
  { Icon: CalendarChoiceHeroIcon, title: "Flexible Einsatzplanung", desc: "Du bestimmst wann und wo – maximale Flexibilität." },
];

const highlightIconMap: Array<{ keywords: string[]; Icon: ({ size }: { size?: number }) => JSX.Element }> = [
  { keywords: ["euro","gehalt","bezahlung","verdien","💰","fair"], Icon: TopPaymentHeroIcon },
  { keywords: ["urlaub","tage","📅","kalender","flexib","dienstplan","wunsch","schicht"], Icon: CalendarChoiceHeroIcon },
  { keywords: ["ansprech","betreuung","support","🤝","24/7"], Icon: Hotline247Icon },
  { keywords: ["google","bewertung","sterne","⭐","4,9","4.9"], Icon: QualityGuaranteeIcon },
  { keywords: ["einstieg","sofort","start","schnell"], Icon: SpeedClockIcon },
  { keywords: ["team","kollegen","mitarbeiter"], Icon: PartnershipIcon },
];

function getIconForHighlight(text: string) {
  const lower = text.toLowerCase();
  for (const entry of highlightIconMap) {
    if (entry.keywords.some(k => lower.includes(k))) return entry.Icon;
  }
  return QualifiedShieldIcon;
}

function getUspItems(job: JobData) {
  if (job.highlights && job.highlights.length >= 4) {
    return job.highlights.slice(0, 4).map(h => {
      const cleaned = h.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u, "").trim();
      const parts = cleaned.split("–");
      const title = parts[0]?.trim() || cleaned;
      const desc = parts[1]?.trim() || "";
      const titleNode = title.toLowerCase().includes("außertariflich") ? <>{title}<PayAsterisk /></> : title;
      return { Icon: getIconForHighlight(h), title: titleNode, desc };
    });
  }
  return defaultUspItems;
}

interface Props { job: JobData; }


const SLUG_TO_QUAL: Record<string, string> = {
  // Pflegefachkraft (3-jährig)
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": "Pflegefachkraft (3-jährig)",
  "job-als-krankenschwester-und-krankenpfleger": "Pflegefachkraft (3-jährig)",
  "job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp": "Pflegefachkraft (3-jährig)",
  // Altenpflegefachkraft
  "job-als-examinierte-altenpfleger-in-ap": "Altenpflegefachkraft",
  // Fachpflegekraft
  "job-als-ota-op-schwester": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "job-als-imc-intensiv-kraft": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-geriatrie": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-gerontopsychiatrie": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-imc": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-its": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-neurologie-rehabilitation": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-notfallpflege": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-onkologie": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-op-pflege": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-palliativ-hospiz": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-psychiatrie": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-rehabilitation-langzeit": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "fgkp-stroke-unit": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "gkkp-anaesthesie": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "gkkp-imc": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "gkkp-its-erwachsene": "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  // Funktionsfachkraft
  "job-als-einzelbetreuer-in-sitzwache": "Funktionsfachkraft (ATA / OTA)",
  "job-als-stationsassistent-in-stat": "Funktionsfachkraft (ATA / OTA)",
  // Qualifizierte Pflegehilfskraft
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": "Qualifizierte Pflegehilfskraft (APH / KPH / PFA u.a.)",
  "job-als-pflegefachassistent-in": "Qualifizierte Pflegehilfskraft (APH / KPH / PFA u.a.)",
  // Pflegehilfskraft mit Basiskurs
  "job-als-rettungssanitaeter-in": "Pflegehilfskraft mit Basiskurs",
  "job-als-rettungsassistent-in-bzw-notfallsanitaeter-in": "Pflegehilfskraft mit Basiskurs",
  "medizinische-fachangestellte-mfa": "Pflegehilfskraft mit Basiskurs",
  "job-als-sozialassistent-in": "Pflegehilfskraft mit Basiskurs",
  // Pflegehilfskraft ohne Erfahrung
  "job-als-pflegehelfer-in-ph": "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  "job-in-wachkoma-beatmung": "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  // Interne Karriere
  "buchhaltung-sachbearbeitung": "Interne Karriere bei Persos (Disposition / Buchhaltung / Sachbearbeitung)",
  "intern-bei-persos-personalmanagement": "Interne Karriere bei Persos (Disposition / Buchhaltung / Sachbearbeitung)",
};


const JobDetailPage = ({ job }: Props) => {
  useEffect(() => {
    trackEvent("job_view", { label: job.slug, category: job.category });
  }, [job.slug]);

  const heroImage = jobHeroImages[job.slug] ?? job.unsplashImage;
  const heroSrc = typeof heroImage === "string" ? heroImage : (heroImage as any).src;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[45vh] md:h-[60vh] min-h-[360px] md:min-h-[480px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroSrc} alt={`Hero-Bild für die Stelle ${job.title}`} className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/50 to-slate-900/25" />
        </div>
        <div className="relative container mx-auto px-4 pb-8 md:pb-12">
          <AnimatedSection>
            {/* Mobile: Zurück */}
            <button onClick={() => history.back()} className="flex md:hidden items-center gap-1.5 text-sm text-white/60 hover:text-white/90 transition-colors mb-4" aria-label="Zurück">
              <ArrowLeft className="w-4 h-4" /><span>Zurück</span>
            </button>
            {/* Desktop: Breadcrumb */}
            <nav className="hidden md:flex items-center gap-1.5 text-sm text-white/50 mb-4">
              <button onClick={() => history.back()} className="hover:text-white/80 transition-colors" aria-label="Zurück">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <a href="/pflegekraefte#bewerbung" className="hover:text-white/80 transition-colors">Pflegekräfte</a>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white/80">{job.title.replace(" (m/w/d)", "").split(" – ")[0].split(" - ")[0]}</span>
            </nav>
          </AnimatedSection>
          <AnimatedSection delay={150}>
            <h1 className="font-heading font-bold text-[28px] md:text-[48px] leading-tight text-white">{job.title}</h1>
            {(job as any).subtitle && (
              <p className="mt-2 text-white/70 text-[16px] font-heading font-medium">{(job as any).subtitle}</p>
            )}
          </AnimatedSection>
        </div>
      </section>

      <JobBenefitsShowcase job={job} />

      {/* Intro + Aufgaben + Sidebar */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-10">
            <div className="md:col-span-3">
              <AnimatedSection>
                <SectionLabel>Das erwartet dich</SectionLabel>
                <p className="text-lg text-slate-600 leading-relaxed mb-10">{job.introText.replace(/\*/g, "")}<PayAsterisk /></p>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h2 className="font-heading font-bold text-2xl text-slate-900 mb-6">Dein Aufgabenfeld</h2>
              </AnimatedSection>
              <StickyCardStack className="grid sm:grid-cols-2 gap-4">
                {job.aufgaben.map((a, i) => (
                  <div key={i} className="persos-gradient-border group h-full">
                    <div className="persos-gradient-border-inner p-5 h-full">
                      <span className="text-2xl mb-3 block">{a.icon}</span>
                      <h3 className="font-heading font-bold text-slate-900 mb-1.5">{a.title}</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">{a.description}</p>
                    </div>
                  </div>
                ))}
              </StickyCardStack>
            </div>
            <div className="md:col-span-2">
              <AnimatedSection delay={200}>
                <KarriereBewerbung defaultBerufsgruppe={SLUG_TO_QUAL[job.slug] || job.category} />
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <SectionLabel>Anforderungsprofil</SectionLabel>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-slate-900 mb-2">Was du mitbringen solltest</h2>
            <p className="text-slate-500 mb-10 max-w-2xl">Hier siehst du die wichtigsten Qualifikationen für diese Position – transparent und ehrlich.</p>
          </AnimatedSection>
          <StickyCardStack className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {job.skills.map((skill, i) => (
              <SkillBar key={i} {...skill} />
            ))}
          </StickyCardStack>
        </div>
      </section>

      {/* Warum Persos */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <SectionLabel>Deine Vorteile</SectionLabel>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-slate-900 mb-10">Warum Persos?</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {getUspItems(job).map((usp, i) => (
              <AnimatedSection key={i} delay={Math.min(i * 80, 160)}>
                <div className="persos-gradient-border group h-full">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner p-6 text-center h-full">
                    <div className="icon-pill-md mx-auto mb-4"><usp.Icon size={34} /></div>
                    <h3 className="font-heading font-bold text-slate-900 mb-2">{usp.title}</h3>
                    <p className="text-sm text-slate-500">{usp.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="persos-gradient-border">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner p-5 md:p-6">
                <p className="text-[12px] md:text-[13px] text-slate-500 leading-relaxed">
                  <span className="font-heading font-semibold text-slate-600">* Transparenz ist uns wichtig:</span>{" "}
                  Die genannte Vergütung bezieht sich auf eine Tätigkeit im regulären sozialversicherungspflichtigen Beschäftigungsverhältnis. Sie umfasst neben dem Grundgehalt auch steuerfreie Zuschläge (z.B. Verpflegungsmehraufwand gemäß § 9 Abs. 4a EStG), TV GVP-konformes Urlaubs- und Weihnachtsgeld sowie Schichtzulagen für Nacht-, Sonn- und Feiertagsarbeit. Die Höhe der Gesamtvergütung richtet sich immer nach Qualifikation, Einsatzort, einschlägiger Berufserfahrung und Fachweiterbildungen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile: Zweite Form */}
      <div className="md:hidden">
        <section className="py-12 bg-gradient-to-br from-slate-50 to-sky-50/30">
          <div className="container mx-auto px-4">
            <KarriereBewerbung defaultBerufsgruppe={SLUG_TO_QUAL[job.slug] || job.category} />
          </div>
        </section>
      </div>

      <RelatedJobs currentSlug={job.slug} categorySlug={job.categorySlug} category={job.category} />
    </>
  );
};

export default JobDetailPage;
