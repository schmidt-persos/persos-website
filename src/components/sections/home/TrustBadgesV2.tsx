import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionLabel from '@/components/ui/SectionLabel';
import { PayAsterisk } from '@/components/shared/PayDisclaimerProvider';
import VerguetungAbschnitt from '@/components/shared/VerguetungAbschnitt';
import { STARTSEITE_GRUPPE } from '@/data/gehaelter';
import { LOHN } from '@/data/lohnbausteine';
import ResponsiveImg, { ImageVariantsProvider, type ImageVariantMap } from '@/components/shared/ImageVariants';
import { imgSrc } from '@/lib/imageHelper';
import { BENEFITS, BENEFITS_KOPF, type BenefitEintrag } from '@/data/trust';
import Handwriting from '@/components/trust/Handwriting';
import { PayIcon, PremiumsIcon, ScheduleIcon, SpecialPaymentsIcon } from '@/components/trust/TrustIcons';
import { PayrollScene } from '@/components/trust/TrustScenes';
import PremiumChips from '@/components/trust/PremiumChips';
import WishRosterPreview from '@/components/trust/WishRosterPreview';
import SeasonalFrames from '@/components/trust/SeasonalFrames';
import nachtImg from '@/assets/trust/persos-benefit-night-shift.webp';
import '@/components/trust/trust-assets.css';

/**
 * "Was dich bei uns erwartet" — vier Karten nach dem Owner-Mockup vom 19.09.2026.
 *
 * ZWEI ABWEICHUNGEN VOM MOCKUP, beide begruendet:
 *
 * 1. Lohn als Hoechstwert pro Stunde mit Sternchen statt "60% ueber Tarif"
 *    (Geschaeftsfuehrung 14.10.2026: keine Prozentangaben; Zahl aus gehaelter.ts).
 *
 * 2. Kein "Mehr erfahren" an jeder Karte. Acht gleichlautende Links sind fuer
 *    Screenreader und Suchmaschinen wertlos, und gemessen gibt es die Ziele gar
 *    nicht: auf /pflegekraefte existiert nur id="bewerbung", Anker wie
 *    #verguetung oder #dienstplan waeren erfunden. Statt vier toter Spruenge
 *    traegt die Sektion einen echten Weg am Ende.
 */

const ZEICHEN = {
  verguetung: PayIcon,
  zuschlaege: PremiumsIcon,
  dienstwahl: ScheduleIcon,
  sonderzahlungen: SpecialPaymentsIcon,
} as const;

/** Wie im Mockup: Geld und Extras orange, Zeit und Dienste blau. */
const ORANGE = new Set(['verguetung', 'sonderzahlungen', 'dienstwahl']);

const Motiv = ({ id }: { id: string }) => {
  if (id === 'verguetung') return <PayrollScene className="h-[188px] w-auto" />;
  if (id === 'zuschlaege') return <PremiumChips />;
  if (id === 'dienstwahl') return <WishRosterPreview className="!w-full" />;
  return <SeasonalFrames className="!w-full" />;
};

const Karte = ({ eintrag }: { eintrag: BenefitEintrag }) => {
  const Zeichen = ZEICHEN[eintrag.id as keyof typeof ZEICHEN];
  const ton = ORANGE.has(eintrag.id) ? 'from-orange-400 to-orange-500' : 'from-sky-400 to-blue-600';
  const nacht = eintrag.id === 'zuschlaege';

  return (
    <div className="persos-gradient-border h-full">
      <div className="persos-gradient-border-inner flex h-full flex-col !p-6">
        <div className="flex items-center gap-3">
          <span
            className={`grid place-items-center w-11 h-11 rounded-2xl shrink-0 ${
              ORANGE.has(eintrag.id) ? 'bg-orange-50 text-[hsl(var(--orange-700))]' : 'bg-sky-50 text-[hsl(var(--primary))]'
            }`}
          >
            <Zeichen size={26} />
          </span>
          <span className="text-[11px] font-heading font-semibold uppercase tracking-[0.12em] text-slate-500">
            {eintrag.titel}
          </span>
        </div>

        <p
          className={`mt-5 font-heading font-extrabold text-[26px] leading-[1.12] tracking-[-0.02em] bg-gradient-to-r ${ton} bg-clip-text text-transparent`}
        >
          {eintrag.vorsatz && (
            <span className="block font-body font-medium text-[13px] tracking-normal text-slate-500">
              {eintrag.vorsatz}
            </span>
          )}
          {eintrag.highlight}
        </p>
        {eintrag.sternchen && (
          <span className="mt-1 block text-[13px] text-slate-500">
            {/* Owner 19.10.2026: die Zahl ist ein Vergleichswert, kein Gesamtgehalt — Sternchen auf den passenden Hinweis. */}
            rechnerischer Bruttovergleichswert<PayAsterisk variante="vergleichswert-pfk" />
          </span>
        )}
        <p className="mt-3 text-[14px] leading-relaxed text-slate-500">{eintrag.text}</p>

        {/* Bildzone unten: im Mockup traegt jede Karte ihr eigenes Motiv. */}
        {/* Gleiche Motivhoehe in allen vier Karten: unterschiedlich hohe
            Illustrationen liessen die erste Karte halb leer aussehen. */}
        <div className="relative mt-6 flex min-h-[196px] flex-1 items-end justify-center">
          {nacht ? (
            <div className="relative w-full overflow-hidden rounded-2xl">
              <ResponsiveImg
                src={imgSrc(nachtImg)}
                sizes="(min-width: 1024px) 24vw, 90vw"
                alt="Pflegekraft im Nachtdienst am Stützpunkt"
                className="h-[196px] w-full object-cover object-[70%_center]"
                loading="lazy"
                decoding="async"
              />
              {/* Die Chips sitzen oben links: unten rechts steht der KI-Hinweis,
                  und der darf nicht verdeckt werden. */}
              <PremiumChips className="absolute left-3 top-3 !w-auto [&_li]:!min-h-[30px] [&_li]:!py-1 [&_li]:!text-[12px]" />
            </div>
          ) : (
            <Motiv id={eintrag.id} />
          )}
        </div>
      </div>
    </div>
  );
};

/** Bildvarianten als Prop, Provider innerhalb der Island (wie ClinicsTeaser.tsx:12). */
const TrustBadgesV2 = ({ imageVariants }: { imageVariants?: ImageVariantMap } = {}) => (
  <ImageVariantsProvider value={imageVariants}>
  <section
    className="relative py-20 md:py-28 overflow-x-clip"
    style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, hsl(204,94%,97%) 0%, white 60%)' }}
  >
    <div className="container mx-auto px-4">
      <div className="mb-10 md:mb-14 md:flex md:items-end md:justify-between md:gap-10">
        <div>
          <SectionLabel>{BENEFITS_KOPF.label}</SectionLabel>
          <h2 className="font-heading font-bold text-[28px] md:text-[38px] tracking-[-0.02em] text-slate-900">
            {BENEFITS_KOPF.titel}
          </h2>
          <p className="mt-3 max-w-[66ch] text-[15px] md:text-[17px] text-slate-500">
            {BENEFITS_KOPF.unterzeile}
          </p>
        </div>
        <Handwriting
          lines={BENEFITS_KOPF.notiz}
          tilt={-4}
          swoosh
          className="hidden lg:block shrink-0 text-[24px] w-[250px]"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map((eintrag, i) => (
          <AnimatedSection key={eintrag.id} delay={i * 80}>
            <Karte eintrag={eintrag} />
          </AnimatedSection>
        ))}
      </div>

      {/* Zusammensetzung der 32 € (Owner 28.10.2026: Krankenschwester/-pfleger) direkt unter der Karte (Owner 19.10.2026: Startseiten-Reihenfolge vom 14.10. bleibt);
          Owner 20.10.2026: nur der Knopf, die Zahl steht in der Karte darueber. */}
      <div className="mt-8">
        <VerguetungAbschnitt
          id="verguetung"
          gruppen={[STARTSEITE_GRUPPE]}
          karteKlein={`Vergütung ${LOHN[STARTSEITE_GRUPPE].bezeichnung}`}
        />
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href={BENEFITS_KOPF.cta.href}
          className="group inline-flex items-center gap-2 rounded-full bg-[hsl(var(--primary))] px-6 py-3 font-heading font-semibold text-white shadow-[var(--shadow-gradient-rest)] transition hover:shadow-[var(--shadow-gradient-hover)]"
        >
          {BENEFITS_KOPF.cta.text}
          <svg viewBox="0 0 16 16" className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 8h11m-4-5 5 5-5 5" />
          </svg>
        </a>
      </div>
    </div>
  </section>
  </ImageVariantsProvider>
);

export default TrustBadgesV2;
