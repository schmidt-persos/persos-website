import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionLabel from '@/components/ui/SectionLabel';
import { ImageVariantsProvider, KiHinweis, useImageSrcSet, type ImageVariantMap } from '@/components/shared/ImageVariants';
import { imgSrc } from '@/lib/imageHelper';
import { STATS, STATS_KOPF, NETZWERK, type StatEintrag } from '@/data/trust';
import TrustCounter from '@/components/trust/TrustCounter';
import Handwriting from '@/components/trust/Handwriting';
import MicroSymbol, { CareTeamIcon, FacilitiesIcon, HotlineIcon, PlacementIcon } from '@/components/trust/TrustIcons';
import { FacilityNetwork, PhoneScene } from '@/components/trust/TrustScenes';
import ShiftIllustration from '@/components/trust/ShiftIllustration';
import PlacementProcess from '@/components/trust/PlacementProcess';
import teamDesktop from '@/assets/trust/persos-trust-team-desktop.webp';
import teamMobile from '@/assets/trust/persos-trust-team-mobile.webp';
import '@/components/trust/trust-assets.css';

/**
 * "Zahlen, die fuer sich sprechen" — Bento nach dem Owner-Mockup vom 19.09.2026.
 *
 * Aufbau ab 1024 px (Mockup 2): links die grosse Foto-Karte ueber zwei Zeilen,
 * rechts die breite Partner-Karte und darunter zwei schmale. Darunter 2x2
 * (Mockup 1), auf dem Handy gestapelt mit dem Hochformat-Foto.
 *
 * Bewusst NICHT uebernommen: das Overlay "Dienst erfolgreich besetzt" und die
 * drei Avatar-Gesichter aus Mockup 2. Beide behaupten Daten — ein Live-Status
 * und vier zusaetzliche Personen, die es nicht gibt. An ihrer Stelle stehen die
 * schematische Schichtuebersicht und die echten Netzwerk-Kategorien.
 */

const ZEICHEN = {
  schichten: CareTeamIcon,
  partner: FacilitiesIcon,
  besetzung: PlacementIcon,
  hotline: HotlineIcon,
} as const;

/** Orange traegt im Mockup genau die Besetzungszeit — das Tempo-Argument. */
const ORANGE = new Set(['besetzung']);

const Zahl = ({ eintrag }: { eintrag: StatEintrag }) => {
  const ton = ORANGE.has(eintrag.id)
    ? 'from-orange-400 to-orange-500'
    : 'from-sky-400 to-blue-600';
  const klasse = `font-heading font-extrabold tracking-[-0.03em] bg-gradient-to-r ${ton} bg-clip-text text-transparent`;
  if (eintrag.statisch) return <span className={klasse}>{eintrag.statisch}</span>;
  return (
    <TrustCounter
      end={eintrag.end ?? 0}
      prefix={eintrag.prefix}
      suffix={eintrag.suffix}
      className={klasse}
    />
  );
};

const Kopfzeile = ({ eintrag }: { eintrag: StatEintrag }) => {
  const Zeichen = ZEICHEN[eintrag.id as keyof typeof ZEICHEN];
  return (
    <div className="flex items-center gap-3">
      <span className="grid place-items-center w-11 h-11 rounded-2xl bg-sky-50 text-[hsl(var(--primary))] shrink-0">
        <Zeichen size={26} />
      </span>
      <span className="text-[11px] font-heading font-semibold uppercase tracking-[0.12em] text-slate-500">
        {eintrag.label}
      </span>
    </div>
  );
};

const Kartenlink = ({ eintrag }: { eintrag: StatEintrag }) =>
  eintrag.link ? (
    <a
      href={eintrag.link.href}
      className="group mt-auto inline-flex items-center gap-2 pt-4 text-[14px] font-heading font-semibold text-[hsl(var(--primary))] hover:underline underline-offset-4"
    >
      <span className="grid place-items-center w-7 h-7 rounded-full border border-sky-100 bg-white transition-transform group-hover:translate-x-0.5">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 3 5 5-5 5" />
        </svg>
      </span>
      {eintrag.link.text}
    </a>
  ) : null;

/** Die Karte fuer die drei kleineren Zahlen. */
const Karte = ({
  eintrag,
  breit = false,
  motiv,
  notiz,
}: {
  eintrag: StatEintrag;
  breit?: boolean;
  motiv?: React.ReactNode;
  notiz?: readonly string[];
}) => (
  <div className="persos-gradient-border h-full">
    <div className="persos-gradient-border-inner flex h-full flex-col !p-6 md:!p-7">
      <Kopfzeile eintrag={eintrag} />
      <div className={breit ? 'mt-5 flex items-center gap-6' : 'mt-5'}>
        <div className={breit ? 'min-w-0 flex-1' : ''}>
          <p className="text-[34px] md:text-[42px] leading-[1.05]">
            <Zahl eintrag={eintrag} />
          </p>
          <p className="mt-1 font-heading font-bold text-[17px] text-slate-900">{eintrag.label}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{eintrag.text}</p>
        </div>
        {motiv && (
          <div className={breit ? 'hidden md:block w-[46%] shrink-0' : 'mt-4'}>{motiv}</div>
        )}
      </div>
      {notiz && (
        <Handwriting
          lines={notiz}
          tilt={-4}
          className="hidden lg:block absolute right-6 top-5 text-[17px] text-right"
        />
      )}
      <Kartenlink eintrag={eintrag} />
    </div>
  </div>
);

/** Die grosse Karte: Zahl und Text links, Foto rechts, Netzwerkliste darauf. */
const GrosseKarte = ({ eintrag }: { eintrag: StatEintrag }) => {
  const desktopSrc = imgSrc(teamDesktop);
  const mobileSrc = imgSrc(teamMobile);
  const desktopSet = useImageSrcSet(desktopSrc);
  const mobileSet = useImageSrcSet(mobileSrc);

  return (
    <div className="persos-gradient-border h-full">
      <div className="persos-gradient-border-inner flex h-full flex-col !p-6 md:!p-7">
        <Kopfzeile eintrag={eintrag} />
        <div className="mt-5">
          <p className="text-[46px] md:text-[64px] leading-[1]">
            <Zahl eintrag={eintrag} />
          </p>
          <p className="mt-1 font-heading font-bold text-[20px] md:text-[22px] text-slate-900">
            {eintrag.label}
          </p>
          <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-slate-500">{eintrag.text}</p>
        </div>

        <Handwriting
          lines={['Menschen machen', 'den Unterschied.']}
          tilt={-5}
          className="hidden lg:block absolute right-7 top-6 text-[18px] text-right"
        />

        {/* Bildzone. Der KI-Hinweis haengt an diesem Container und bleibt
            rechts unten frei — die Netzwerkliste sitzt deshalb links. */}
        <div className="relative mt-6 flex-1 overflow-hidden rounded-2xl min-h-[260px] md:min-h-[320px]">
          <picture>
            <source media="(max-width: 639px)" srcSet={mobileSet ?? mobileSrc} sizes="100vw" />
            <img
              src={desktopSrc}
              srcSet={desktopSet}
              sizes="(min-width: 1024px) 48vw, 100vw"
              alt="Zwei Pflegekräfte im Gespräch auf dem Stationsflur"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </picture>
          <KiHinweis />
          <div className="absolute bottom-4 left-4 max-w-[62%] rounded-2xl border border-sky-100 bg-white/95 p-4 shadow-lg backdrop-blur-sm">
            <p className="text-[10px] font-heading font-semibold uppercase tracking-[0.12em] text-slate-500">
              Ein starkes Netzwerk
            </p>
            <ul className="mt-2 space-y-1.5">
              {NETZWERK.map((n) => (
                <li key={n} className="flex items-center gap-2 text-[13px] text-slate-700">
                  <span className="grid place-items-center w-4 h-4 rounded-full bg-sky-50 text-[hsl(var(--primary))]">
                    <MicroSymbol kind="check" size={12} />
                  </span>
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <ShiftIllustration className="!hidden xl:!block absolute right-3 top-3 !w-[172px] !p-3" />
        </div>
      </div>
    </div>
  );
};

/**
 * Die Bildvarianten kommen als Prop herein und werden hier in den Context
 * gelegt — genau wie bei ClinicsTeaser.tsx:12. getImageVariants() laeuft nur
 * im Astro-Frontmatter; eine Island kann es nicht selbst aufrufen.
 */
const StatsSectionV2 = ({
  imageVariants,
  fuerEinrichtungen = false,
}: { imageVariants?: ImageVariantMap; fuerEinrichtungen?: boolean } = {}) => {
  const [s0, p0, besetzung, hotline] = STATS;
  // Auf /einrichtungen: Sie-Form, und der Partner-Link zeigte auf die Seite selbst.
  const schichten = fuerEinrichtungen && s0.textSie ? { ...s0, text: s0.textSie } : s0;
  const partner = fuerEinrichtungen ? { ...p0, link: undefined } : p0;

  return (
    <ImageVariantsProvider value={imageVariants}>
    <section className="relative py-20 md:py-28 overflow-x-clip bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-10 md:mb-14 md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <SectionLabel>{STATS_KOPF.label}</SectionLabel>
            <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              {STATS_KOPF.titel}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[15px] md:text-[17px] text-slate-500">
              {STATS_KOPF.unterzeile}
            </p>
          </div>
          <Handwriting
            lines={STATS_KOPF.notiz}
            tilt={-4}
            swoosh
            className="hidden lg:block shrink-0 text-[26px] w-[230px]"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatedSection className="sm:col-span-2 lg:row-span-2">
            <GrosseKarte eintrag={schichten} />
          </AnimatedSection>
          <AnimatedSection delay={80} className="sm:col-span-2">
            <Karte
              eintrag={partner}
              breit
              motiv={<FacilityNetwork className="w-full h-auto" />}
              notiz={['Gemeinsam', 'mehr erreichen.']}
            />
          </AnimatedSection>
          <AnimatedSection delay={160}>
            <Karte eintrag={besetzung} motiv={<PlacementProcess className="!w-full" />} />
          </AnimatedSection>
          <AnimatedSection delay={240}>
            <Karte
              eintrag={hotline}
              motiv={<PhoneScene className="w-[92px] h-auto mx-auto" />}
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
    </ImageVariantsProvider>
  );
};

export default StatsSectionV2;
