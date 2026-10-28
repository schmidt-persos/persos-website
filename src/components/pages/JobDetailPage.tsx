import { useEffect } from "react";
import { SLUG_ZU_BERUFSGRUPPE } from "@/lib/berufsgruppen";
import { KiHinweis } from "@/components/shared/ImageVariants";
import { brauchtKiHinweis } from "@/data/bildherkunft";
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
import VerguetungAbschnitt from "@/components/shared/VerguetungAbschnitt";
import LohnZeile from "@/components/shared/LohnZeile";
import InfoVergleichswert from "@/components/shared/InfoVergleichswert";
import { hoechstwertFuer } from "@/data/gehaelter";
import { LOHN } from "@/data/lohnbausteine";
import StellenFaq from "@/components/jobs/StellenFaq";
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




const JobDetailPage = ({ job }: Props) => {
  useEffect(() => {
    trackEvent("job_view", { label: job.slug, category: job.category });
  }, [job.slug]);

  // Der frühere Fallback `?? job.unsplashImage` ist entfallen. Gemessen: alle 33
  // Job-Slugs haben ein lokales Bild, in beide Richtungen deckungsgleich — der
  // Fallback konnte nie greifen und lud im Ernstfall von einem Fremd-Host.
  // Hoechstwert mit Sternchen aus der EINEN Quelle (src/data/gehaelter.ts); ohne Eintrag keine Zahl im Hero.
  const hoechst = hoechstwertFuer(job.slug);
  const heroImage = jobHeroImages[job.slug];
  const heroSrc = typeof heroImage === "string" ? heroImage : (heroImage as any)?.src;
  const heroMasse = typeof heroImage === "string" ? {} : { width: (heroImage as any)?.width, height: (heroImage as any)?.height };
  // „(m/w/d)" klein hinter dem Titel statt allein in der letzten Zeile (Owner 14.10.: Hero ruhiger).
  const mwd = /\s*\(m\/w\/d\)\s*$/i;
  const titelOhneMwd = job.title.replace(mwd, "");
  const hatMwd = mwd.test(job.title);
  const titelTrenn = titelOhneMwd.lastIndexOf(" ");
  const titelRest = titelTrenn > 0 ? titelOhneMwd.slice(0, titelTrenn + 1) : "";
  // Weiche Trennstellen an den Wortfugen langer Berufswörter (z. B. „Pflege·fach·assistent/in"): die
  // automatische Silbentrennung greift bei „…/in" nicht, gebunden an „(m/w/d)" liefe das Wort sonst über den Rand.
  const titelLetztes = titelOhneMwd.slice(titelTrenn + 1)
    .replace(/(Alten|Kinder|kranken|Kranken|pflege|Pflege|fach|Fach|Rettungs|Stations|Sozial)(?=[a-zäöüß]{3,})/g, "$1\u00ad");

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[45vh] md:min-h-[60vh] flex items-end overflow-hidden pt-24">
        <div className="absolute inset-0">
          <img src={heroSrc} {...heroMasse} fetchPriority="high" decoding="async" alt={`Hero-Bild für die Stelle ${job.title}`} className="w-full h-full object-cover" style={{ objectPosition: "center 30%" }} />
          {brauchtKiHinweis(heroSrc) && <KiHinweis />}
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
              <a href="/pflegekraefte/#bewerbung" className="hover:text-white/80 transition-colors">Pflegekräfte</a>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-white/80">{job.title.replace(" (m/w/d)", "").split(" – ")[0].split(" - ")[0]}</span>
            </nav>
          </AnimatedSection>
          <AnimatedSection delay={150}>
            <h1 className="font-heading font-bold text-[28px] md:text-[48px] leading-tight text-white">
              {hatMwd ? (
                <>
                  {titelRest}
                  {/* Letztes Wort und „(m/w/d)" per geschütztem Leerzeichen gebunden, damit „(m/w/d)" am Handy
                      nie allein steht. Lange Wörter („Krankenpflegehelfer/in") trennt der Browser dafür mit
                      Bindestrich nur an den weichen Trennstellen unten (titelLetztes), statt über den Rand zu laufen. Keine automatische Silbentrennung: die trennte auch mitten in kurzen Zeilen („Ge-rontopsychiatrie“). */}
                  {titelLetztes}{"\u00a0"}<span className="text-[0.5em] font-medium text-white/60" data-mwd>(m/w/d)</span>
                </>
              ) : titelOhneMwd}
            </h1>
            {(job as any).subtitle && (
              <p className="mt-2 text-white/70 text-[16px] font-heading font-medium">{(job as any).subtitle}</p>
            )}
            {/* Lohnzeile der Hierarchie (Owner 16.10. Seite Pflegefachkraft, seit 19.10. jede Seite mit Hoechstsatz):
                ein Satz, nur der Betrag fett, Sternchen am Betrag, Einordnung dahinter. */}
            {hoechst && (
              <LohnZeile
                gruppe={hoechst.gruppe}
                className="mt-4 font-heading font-medium text-[18px] md:text-[22px] leading-snug text-white/85"
                betragClassName="font-bold text-white whitespace-nowrap"
                sternClassName="ml-0.5 align-super text-[0.6em] leading-none text-white/85 hover:text-white cursor-pointer"
              />
            )}
            {/* Owner 28.10.2026: unter „(rechnerischer Bruttovergleichswert*)“ der Sprung zur Verguetung (nur Fachkraefte). */}
            {hoechst && LOHN[hoechst.gruppe]?.qualifikationArt === "gesamt" && <InfoVergleichswert className="mt-1" />}
          </AnimatedSection>
        </div>
      </section>

      {/* Verguetung an zweiter Stelle, direkt nach dem Hero (Owner 19.10.2026, ersetzt GF 14.10. „weiter unten“).
          Owner 20.10.2026: die Zahl steht im Hero, hier nur der Knopf — Erklaerung und Zusammensetzung erst nach dem Klick. */}
      {hoechst && (
        <div className="py-8 md:py-10">
          <div className="container mx-auto px-4">
            <VerguetungAbschnitt
              id="verguetung"
              gruppen={[hoechst.gruppe]}
              karteKlein={`Vergütung ${titelOhneMwd}${hatMwd ? " (m/w/d)" : ""}`}
              hinweis="Die genannte Vergütung bezieht sich auf eine Tätigkeit im regulären sozialversicherungspflichtigen Beschäftigungsverhältnis. Die Höhe der Gesamtvergütung richtet sich immer nach Qualifikation, Einsatzort, einschlägiger Berufserfahrung und Fachweiterbildungen."
            />
          </div>
        </div>
      )}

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
            <div className="md:col-span-2" id="stelle-bewerbung">
              <AnimatedSection delay={200}>
                <KarriereBewerbung defaultBerufsgruppe={SLUG_ZU_BERUFSGRUPPE[job.slug] || job.category} />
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

      {/* Disclaimer — nur noch fuer Stellen ohne Hoechstwert; sonst steht der Text im Verguetungsabschnitt (Owner 19.10.2026). */}
      {!hoechst && (
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="persos-gradient-border">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner p-5 md:p-6">
                <p className="text-[12px] md:text-[13px] text-slate-500 leading-relaxed">
                  <span className="font-heading font-semibold text-slate-600">* Transparenz ist uns wichtig:</span>{" "}
                  Die genannte Vergütung bezieht sich auf eine Tätigkeit im regulären sozialversicherungspflichtigen Beschäftigungsverhältnis. Zuschläge für Nacht-, Sonn- und Feiertagsarbeit sowie Urlaubs- und Weihnachtsgeld sind nicht enthalten und können zusätzlich hinzukommen. Die Höhe der Gesamtvergütung richtet sich immer nach Qualifikation, Einsatzort, einschlägiger Berufserfahrung und Fachweiterbildungen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Mobile: Zweite Form */}
      <div className="md:hidden">
        <section className="py-12 bg-gradient-to-br from-slate-50 to-sky-50/30">
          <div className="container mx-auto px-4">
            <KarriereBewerbung defaultBerufsgruppe={SLUG_ZU_BERUFSGRUPPE[job.slug] || job.category} />
          </div>
        </section>
      </div>

      <StellenFaq job={job} />

      <RelatedJobs currentSlug={job.slug} categorySlug={job.categorySlug} category={job.category} />
    </>
  );
};

export default JobDetailPage;
