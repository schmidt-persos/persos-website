// Die Seite, die ein Bewerber nach dem Absenden sieht — und die Seite, auf der
// die Google-Ads-Conversion feuert.
//
// DREI DINGE, DIE HIER NIEMAND ANFASSEN DARF:
//
// 1. Die Conversion haengt am URL-Trigger auf /bewerbung_gesendet und an dem
//    Inline-Script im head-datalayer-Slot von bewerbung_gesendet.astro. Diese
//    Komponente darf NIEMALS selbst etwas in den dataLayer schieben — ein
//    zweites `form_submit_success` zaehlt die Conversion doppelt.
//
// 2. Drei Wendungen sind Pruefstands-Anker und muessen im sichtbaren Text
//    bleiben: "Vielen Dank" (Hero, in allen Zustaenden), "Dein persoenliches
//    Ergebnis" (Pflegekraft) und "Ihre Anfrage" (Einrichtung). Geprueft von
//    scripts/verify-quiz-flows.mjs:563 und scripts/sicht-danke.mjs. Wer sie
//    umformuliert, aendert im selben Commit den Pruefer mit.
//
// 3. Der Hero-Text ist in allen drei Zustaenden IDENTISCH. Er wird schon
//    serverseitig gerendert; das Quiz-Ergebnis kommt erst nach der Hydration
//    aus sessionStorage. Ein zustandsabhaengiger Hero wuerde sichtbar
//    umspringen — deshalb steht die Personalisierung ausschliesslich in dem
//    Block darunter.
//
// GESTALTUNG: nach der Owner-Vorlage (Mockup Desktop + Mobil). Gebaut mit den
// Tokens aus global.css, nicht mit den Farben des Mockups — dessen Blau liegt
// rund 6 Grad neben dem Markenverlauf, das ist Generator-Rauschen und waere ein
// Bruch mit dem Rest der Website.
//
// KEIN framer-motion: Auf der Conversion-Seite waere ein eigener ~124-KB-Chunk
// der teuerste Ort im Projekt. Bewegung kommt aus AnimatedSection (CSS +
// IntersectionObserver).
import { useEffect, useState } from "react";
import { ArrowRight, Phone, Check, Star, MapPin, Clock, Users, Heart, Sprout } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import GradientText from "@/components/ui/GradientText";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import {
  ImageVariantsProvider,
  useImageSrcSet,
  KiHinweis,
  type ImageVariantMap,
} from "@/components/shared/ImageVariants";
import { brauchtKiHinweis } from "@/data/bildherkunft";
import {
  getProfil,
  PAIN_ANTWORTEN,
  ERFAHRUNG_KLARTEXT,
  type AnswerMap,
  type Profil,
} from "@/lib/quizProfil";

interface QuizErgebnis {
  quiz: "pflegekraft" | "einrichtung";
  answers: AnswerMap;
  vorname: string;
  nachname?: string;
}

interface DankePageProps {
  imageVariants?: ImageVariantMap;
  logo: string;
  /** Querformat 16:9 — das Mobil-Band. */
  fotoQuer: string;
  /** Hochformat — die Blobform auf Desktop. */
  fotoHoch: string;
  /** Der Wellen-Trenner, aus der Owner-Vorlage. */
  welle: string;
}

/** Zwei Fassungen nebeneinander, eine per CSS ausgeblendet — siehe global.css
 *  und das Inline-Script in bewerbung_gesendet.astro. */
const Anrede = ({ du, sie }: { du: React.ReactNode; sie: React.ReactNode }) => (
  <>
    <span className="anrede-du">{du}</span>
    <span className="anrede-sie">{sie}</span>
  </>
);

const TELEFON = "+4930208475040";
const TELEFON_TEXT = "030 20847504-0";

/* ── Die beiden organischen Formen ────────────────────────────────────────────
   Aus der Owner-Vorlage abgemessen: linke Kante und Unterkante des Fotos Spalte
   fuer Spalte aus dem Mockup gelesen, dann als Bezierzug nachgezogen.

   `clipPathUnits="objectBoundingBox"` rechnet in Anteilen der Elementgroesse —
   die Form skaliert damit ohne Zutun mit. Referenziert wird ueber
   `clip-path: url(#…)`; die bequemere CSS-Form `clip-path: path()` kommt NICHT
   zum Einsatz, die kann Safari erst spaet. Welche der beiden Formen greift,
   entscheidet die Media-Query an `.danke-foto` in global.css. */
const Formen = () => (
  <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
    <defs>
      <clipPath id="danke-foto-desktop" clipPathUnits="objectBoundingBox">
        <path
          d="M0.178 0 L1 0 L1 0.83
             C0.90 0.90, 0.78 0.995, 0.63 0.992
             C0.48 0.989, 0.33 0.945, 0.205 0.892
             C0.115 0.80, 0.045 0.58, 0.027 0.40
             C0.012 0.25, 0.065 0.10, 0.178 0 Z"
        />
      </clipPath>
      <clipPath id="danke-foto-mobil" clipPathUnits="objectBoundingBox">
        <path
          d="M0 0.02
             C0.18 0.09, 0.38 0.125, 0.60 0.08
             C0.78 0.045, 0.90 0.015, 1 0
             L1 0.84
             C0.86 0.93, 0.72 0.995, 0.55 0.985
             C0.38 0.975, 0.20 0.90, 0.08 0.93
             C0.045 0.94, 0.02 0.95, 0 0.955 Z"
        />
      </clipPath>
    </defs>
  </svg>
);

/* ── Der Wellen-Trenner ───────────────────────────────────────────────────────
   Die gelieferte Datei selbst, nicht mein Nachbau: als WebP 45 kB, dafuer
   stimmen Strichfuehrung und Farbverlauf aufs Pixel. Der durchsichtige Rand ist
   abgeschnitten, damit die Hoehe der Klasse auch die sichtbare Hoehe ist.

   `object-fill` staucht die Welle senkrecht — in der Vorlage ist sie flacher als
   die Rohdatei, das ist also gewollt und nicht Nachlaessigkeit. Sie liegt mit
   negativem Abstand dicht unter dem Hero: in der Vorlage sitzt der Wellenkamm
   auf Hoehe der Schreibschrift, nicht 120 px darunter. */
const WellenTrenner = ({ src }: { src: string }) => (
  <img
    src={src}
    alt=""
    aria-hidden="true"
    className="relative z-[1] block w-full h-[62px] sm:h-[86px] md:h-[104px] -mt-3 md:-mt-6 pointer-events-none select-none"
    style={{ objectFit: "fill" }}
  />
);

/** Vergütungsaussagen enden auf "*" — der Stern ist die Pflichtangabe. */
const mitStern = (text: string) =>
  text.endsWith("*") ? (
    <>
      {text.slice(0, -1)}
      <PayAsterisk />
    </>
  ) : (
    text
  );

/** Zweizeilige Headline aus quizProfil: zweite Zeile im Markengradient. */
const Headline = ({ text }: { text: string }) => {
  const [oben, unten] = text.split("\n");
  return (
    <h2 className="font-heading font-extrabold text-[28px] md:text-[38px] leading-[1.12] tracking-[-0.02em] text-slate-900">
      {mitStern(oben)}
      {unten && (
        <>
          <br />
          <GradientText>{mitStern(unten)}</GradientText>
        </>
      )}
    </h2>
  );
};

const Punkt = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3">
    <span className="mt-[3px] shrink-0 w-5 h-5 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center">
      <Check className="w-3 h-3 text-sky-700" strokeWidth={3} />
    </span>
    <span className="text-[15px] text-slate-600 leading-relaxed">{children}</span>
  </li>
);

/** Die Signature-Karte der Seite: 2px Markengradient, weiss innen. */
const Karte = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`persos-gradient-border ${className}`}>
    <div className="persos-gradient-border-overlay" />
    <div className="persos-gradient-border-inner">{children}</div>
  </div>
);

const SCHRITTE_B2C = [
  { zeit: "24h", titel: "Team Persos meldet sich", text: "Telefon, WhatsApp oder E-Mail — du entscheidest." },
  { zeit: "Gespräch", titel: "Deine Bedingungen", text: "Wunschdienstplan, Einsatzort, Vergütung. Alles offen." },
  { zeit: "48h", titel: "Erster Einsatz", text: "Viele starten schon in der Woche darauf." },
];

const SCHRITTE_B2B_SOFORT = [
  { zeit: "2h", titel: "Björn ruft an", text: "Ihr Bedarf ist dringend — er prüft sofort verfügbare Fachkräfte." },
  { zeit: "Analyse", titel: "Bedarf & Profile", text: "Vorqualifizierte Kandidatenprofile, passend zu Ihrer Station." },
  { zeit: "48h", titel: "Einsatzstart", text: "In der Regel innerhalb von zwei Tagen." },
];

const SCHRITTE_B2B = [
  { zeit: "24h", titel: "Björn meldet sich", text: "Persönlich, mit einem individuellen Angebot." },
  { zeit: "Analyse", titel: "Bedarf & Profile", text: "Vorqualifizierte Kandidatenprofile, passend zu Ihrer Station." },
  { zeit: "48h", titel: "Einsatzstart", text: "In der Regel innerhalb von zwei Tagen." },
];

const Schritte = ({ schritte, orangeAb = 2 }: { schritte: typeof SCHRITTE_B2C; orangeAb?: number }) => (
  <div className="grid gap-4 sm:grid-cols-3">
    {schritte.map((s, i) => (
      <AnimatedSection key={s.titel} delay={i * 90}>
        <div className="persos-card h-full p-5">
          <span
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-heading font-bold text-[13px] mb-3"
            style={{
              background: i >= orangeAb ? "var(--gradient-brand-orange)" : "var(--gradient-brand-sky)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
            }}
          >
            {i + 1}
          </span>
          <h4 className="font-heading font-bold text-[16px] text-slate-900 mb-1">{s.titel}</h4>
          <p className="text-[14px] text-slate-500 leading-relaxed">{s.text}</p>
          <span className="mt-3 inline-flex badge-sky">{s.zeit}</span>
        </div>
      </AnimatedSection>
    ))}
  </div>
);

const Vertrauensangaben = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-slate-500 ${className}`}>
    <span className="inline-flex items-center gap-1.5">
      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
      <strong className="text-slate-700 font-heading font-semibold">4,9</strong> Google
    </span>
    <span className="w-px h-4 bg-slate-200 hidden sm:block" />
    <span className="inline-flex items-center gap-1.5">
      <MapPin className="w-4 h-4" /> Berlin seit 2017
    </span>
    <span className="w-px h-4 bg-slate-200 hidden sm:block" />
    <span>200+ Einrichtungen</span>
  </div>
);

const Aktionen = ({
  href,
  label,
  sieDuzen = true,
}: {
  href: string;
  label: string;
  sieDuzen?: boolean;
}) => (
  <div className="mt-8">
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <a href={href} className="inline-block">
        <GradientButton variant="accent" className="w-full sm:w-auto">
          {label} <ArrowRight className="w-4 h-4" />
        </GradientButton>
      </a>
      {/* NICHT GradientButton variant="outline": das ist weisse Schrift auf
          transparent, gebaut fuer dunkle Flaechen — auf dieser hellen Seite
          unsichtbar. Gemerkt hat das erst der Screenshot. Dies ist das helle
          Sekundaer-Muster aus ThankYouModal.tsx. */}
      <a
        href={`tel:${TELEFON}`}
        className="inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-xl border border-slate-200 bg-white text-slate-700 font-heading font-semibold text-[15px] transition-colors hover:border-sky-300 hover:text-sky-700"
      >
        <Phone className="w-4 h-4" /> {TELEFON_TEXT}
      </a>
    </div>
    <p className="mt-3 text-[13px] text-slate-500 italic text-center">
      {sieDuzen
        ? "Unverbindlich. Kostenlos. Keine Weitergabe deiner Daten."
        : "Unverbindlich. Kostenlos. Keine Weitergabe Ihrer Daten."}
    </p>
  </div>
);

/* ── Kopfleiste ───────────────────────────────────────────────────────────────
   Reines Markup, kein Island: BaseLayout laesst den normalen Header auf dieser
   Seite weg (OHNE_SEITENRAHMEN). Bewusste Abweichung von der Vorlage: kein
   Burger-Symbol auf Mobil — ein Menuesymbol, das kein Menue oeffnet, ist eine
   kaputte Zusage. Das Logo fuehrt zurueck zur Startseite. */
const Kopfleiste = ({ logo }: { logo: string }) => (
  <header className="relative z-20">
    <div className="container mx-auto px-4">
      <div className="flex items-center justify-between gap-4 py-5 md:py-7">
        <a href="/" className="flex items-center gap-4 shrink-0" aria-label="Zur Startseite">
          <img src={logo} alt="Persos Personal" width={300} height={125} className="h-9 md:h-10 w-auto" />
          <span className="hidden sm:block w-px h-9 bg-slate-200" />
          <span className="hidden sm:block text-[14px] leading-[1.35] text-slate-500">
            Menschen
            <br />
            machen Pflege.
          </span>
        </a>
        <div className="hidden md:flex items-center gap-4">
          <span className="font-heading font-semibold text-[11px] uppercase tracking-[0.2em] text-right leading-[1.6] text-slate-600">
            Gemeinsam mehr
            <br />
            möglich machen.
          </span>
          <span className="w-16 h-px bg-slate-300" />
        </div>
      </div>
    </div>
  </header>
);

/* ── Das Hero-Foto ────────────────────────────────────────────────────────────
   Art Direction: hochkant auf Desktop (die Blobform ist fast quadratisch),
   quer auf Mobil. Deshalb <picture> statt <ResponsiveImg> — sonst laedt der
   Browser beide Motive. Die srcsets kommen trotzdem aus derselben Quelle
   (useImageSrcSet), und der KI-Hinweis wird ueber brauchtKiHinweis() aus
   src/data/bildherkunft.ts entschieden, nicht hier hartkodiert. */
const HeroFoto = ({ fotoQuer, fotoHoch }: { fotoQuer: string; fotoHoch: string }) => {
  const srcSetQuer = useImageSrcSet(fotoQuer);
  const srcSetHoch = useImageSrcSet(fotoHoch);
  const kiHinweisNoetig = brauchtKiHinweis(fotoQuer) || brauchtKiHinweis(fotoHoch);

  return (
    <div className="danke-foto absolute inset-0">
      <picture>
        <source media="(min-width: 768px)" srcSet={srcSetHoch ?? fotoHoch} sizes="52vw" />
        <img
          src={fotoQuer}
          srcSet={srcSetQuer}
          sizes="100vw"
          alt="Pflegekräfte des Persos-Teams in einer Klinik"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <span
        className="absolute top-[13%] left-[6%] right-auto text-left md:left-auto md:right-[7%] md:text-right font-script text-[17px] md:text-[25px] leading-[1.3] -rotate-6 select-none pointer-events-none"
        style={{ color: "hsl(219,68%,41%)", textShadow: "0 1px 3px rgba(255,255,255,0.75)" }}
        aria-hidden="true"
      >
        Pflege
        <br />
        verbindet
        <br />
        Menschen
        <span className="block text-[16px] md:text-[20px]">♥</span>
      </span>
      {kiHinweisNoetig && <KiHinweis />}
    </div>
  );
};

/* ── Der Hero ─────────────────────────────────────────────────────────────────
   In allen drei Zustaenden identisch (siehe Kopfkommentar Punkt 3). Der
   Pruefstands-Anker "Vielen Dank" steht im ersten Satz des Absatzes. */
const Hero = ({ fotoQuer, fotoHoch }: { fotoQuer: string; fotoHoch: string }) => (
  <section className="relative">
    {/* Das Foto: auf Mobil ein Band im Fluss, ab md absolut in der rechten Haelfte. */}
    <div className="danke-foto-huelle relative w-full h-[300px] sm:h-[380px] md:absolute md:top-0 md:right-0 md:h-full md:w-[52%] md:z-0">
      <HeroFoto fotoQuer={fotoQuer} fotoHoch={fotoHoch} />
    </div>

    <div className="relative z-10 container mx-auto px-4">
      <div className="md:w-[52%] md:min-h-[600px] flex flex-col justify-center pt-9 pb-8 md:pt-6 md:pb-10">
        <AnimatedSection>
          <p className="font-heading font-semibold text-[12px] md:text-[13px] uppercase tracking-[0.2em] text-blue-500">
            <Anrede du="Bewerbung angekommen" sie="Anfrage angekommen" />
          </p>
          <h1 className="mt-4 font-heading font-extrabold text-slate-900 leading-[1.04] tracking-[-0.03em] text-[clamp(34px,7.5vw,64px)]">
            Wir melden uns
            <br />
            innerhalb von{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--gradient-brand)" }}
            >
              24&nbsp;Stunden
            </span>
            <br />
            <Anrede du="persönlich bei dir." sie="persönlich bei Ihnen." />
          </h1>
          <p className="mt-5 max-w-[480px] text-[16px] md:text-[17px] leading-[1.7] text-slate-500">
            {/* Pruefstands-Anker "Vielen Dank" — steht in beiden Fassungen. */}
            <Anrede
              du="Vielen Dank – deine Bewerbung ist bei unserem Team angekommen. Wir schauen uns deine Angaben persönlich an und melden uns zeitnah bei dir."
              sie="Vielen Dank – Ihre Anfrage ist bei unserem Team angekommen. Wir schauen uns Ihre Angaben persönlich an und melden uns zeitnah bei Ihnen."
            />
          </p>
        </AnimatedSection>

        <AnimatedSection delay={120}>
          <div
            className="mt-8 max-w-[480px] bg-white rounded-[20px] p-5 flex items-center gap-5"
            style={{ boxShadow: "var(--card-shadow-rest)" }}
          >
            <span className="shrink-0 w-[68px] h-[68px] rounded-full bg-sky-100 flex items-center justify-center">
              <Clock className="w-8 h-8 text-slate-800" strokeWidth={1.5} />
            </span>
            <span className="w-px self-stretch bg-slate-200" />
            <span className="min-w-0">
              <span className="block font-heading font-semibold text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Persönliche Rückmeldung
              </span>
              <span className="block mt-1 font-heading font-bold text-[17px] md:text-[19px] text-slate-900">
                Innerhalb von 24 Stunden
              </span>
              <span className="block mt-0.5 text-[13px] md:text-[14px] text-slate-500">
                Ein echter Mensch. Persönlich. Verlässlich.
              </span>
            </span>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={220}>
          <p className="mt-8 md:mt-9 font-script text-[34px] md:text-[42px] leading-[1] text-sky-700">
            <Anrede du="Schön, dass du da bist." sie="Schön, dass Sie da sind." />
            <svg
              viewBox="0 0 320 16"
              className="block w-[240px] md:w-[300px] h-[14px] mt-1 ml-6 text-sky-600"
              aria-hidden="true"
            >
              <path
                d="M4 11 C60 3, 120 14, 180 7 C230 1, 280 6, 316 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </p>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

/* ── Zustand A: nach dem Pflegekraft-Quiz ────────────────────────────────── */
const ErgebnisPflegekraft = ({ ergebnis }: { ergebnis: QuizErgebnis }) => {
  const profil: Profil = getProfil(ergebnis.answers);
  const schmerzpunkte = (ergebnis.answers.pain || "")
    .split(",")
    .map((p) => p.trim())
    .filter((p) => PAIN_ANTWORTEN[p])
    .slice(0, 3);
  const erfahrung = ERFAHRUNG_KLARTEXT[ergebnis.answers.erfahrung || ""];

  return (
    <>
      <AnimatedSection className="text-center" delay={60}>
        {/* Prüfstands-Anker: "Dein persönliches Ergebnis" */}
        <span className="text-[13px] font-heading font-semibold uppercase tracking-[0.1em] bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
          {ergebnis.vorname ? `${ergebnis.vorname}, dein persönliches Ergebnis` : "Dein persönliches Ergebnis"}
        </span>
        <div className="mt-3">
          <Headline text={profil.headline} />
        </div>
        <p className="mt-3 text-[16px] text-slate-500 max-w-[520px] mx-auto leading-relaxed">
          {profil.subline}
        </p>
      </AnimatedSection>

      <AnimatedSection className="mt-8" delay={120}>
        <Karte>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="badge-orange">{profil.label}</span>
            {erfahrung && <span className="badge-sky">{erfahrung}</span>}
          </div>
          <p className="font-heading font-bold text-[19px] text-slate-900 mb-4">
            {mitStern(profil.vergütung)}
          </p>
          <ul className="space-y-3">
            {profil.vorteile.map((v) => (
              <Punkt key={v}>{v}</Punkt>
            ))}
          </ul>
        </Karte>
      </AnimatedSection>

      {schmerzpunkte.length > 0 && (
        <AnimatedSection className="mt-6" delay={180}>
          <div className="persos-card p-5">
            <h3 className="font-heading font-bold text-[16px] text-slate-900 mb-3">
              Was das für dich bedeutet
            </h3>
            <ul className="space-y-3">
              {schmerzpunkte.map((p) => (
                <Punkt key={p}>{PAIN_ANTWORTEN[p]}</Punkt>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      )}

      <AnimatedSection className="mt-12" delay={60}>
        <h3 className="font-heading font-bold text-[20px] md:text-[24px] text-slate-900 text-center mb-6">
          Was jetzt passiert
        </h3>
        <Schritte schritte={SCHRITTE_B2C} />
        <Aktionen href={profil.jobHref} label={profil.jobLabel} />
      </AnimatedSection>
    </>
  );
};

/* ── Zustand B: nach dem Einrichtungs-Quiz ───────────────────────────────── */
const ErgebnisEinrichtung = ({ ergebnis }: { ergebnis: QuizErgebnis }) => {
  const sofort = ergebnis.answers.dringlichkeit === "sofort";
  const schlechteErfahrung = ergebnis.answers.erfahrung === "negativ";

  return (
    <>
      <AnimatedSection className="text-center" delay={60}>
        {/* Prüfstands-Anker: "Ihre Anfrage" */}
        <span className="text-[13px] font-heading font-semibold uppercase tracking-[0.1em] bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
          Ihre Anfrage
        </span>
        <div className="mt-3">
          <Headline
            text={
              sofort
                ? "Björn meldet sich\nin 2 Stunden."
                : "Anfrage erfolgreich\nübermittelt."
            }
          />
        </div>
        <p className="mt-3 text-[16px] text-slate-500 max-w-[520px] mx-auto leading-relaxed">
          {sofort
            ? "Ihr Bedarf ist dringend — Björn prüft sofort verfügbare Fachkräfte und meldet sich persönlich bei Ihnen."
            : "Björn erstellt Ihnen ein individuelles Angebot mit vorqualifizierten Kandidatenprofilen."}
        </p>
      </AnimatedSection>

      {schlechteErfahrung && (
        <AnimatedSection className="mt-8" delay={120}>
          <Karte>
            <h3 className="font-heading font-bold text-[17px] text-slate-900 mb-2">
              Wir haben Ihre Erfahrung gelesen
            </h3>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Schlechte Erfahrungen entstehen meist durch fehlende Qualitätskontrolle. Bei Persos
              wird jede Fachkraft persönlich geprüft, bevor sie zu Ihnen kommt.
            </p>
          </Karte>
        </AnimatedSection>
      )}

      <AnimatedSection className="mt-12" delay={60}>
        <h3 className="font-heading font-bold text-[20px] md:text-[24px] text-slate-900 text-center mb-6">
          Was als Nächstes passiert
        </h3>
        <Schritte schritte={sofort ? SCHRITTE_B2B_SOFORT : SCHRITTE_B2B} />
        <Aktionen href="/einrichtungen" label="Alle Leistungen ansehen" sieDuzen={false} />
      </AnimatedSection>
    </>
  );
};

/* ── Die drei Vertrauenspunkte aus der Vorlage ───────────────────────────── */
const PUNKTE = [
  { Icon: Users, titel: "Ein erfahrenes Team", text: "Persönlich. Nah. Verlässlich." },
  { Icon: Heart, titel: "Sinnvolle Perspektiven", text: "In starken Einrichtungen." },
  { Icon: Sprout, titel: "Gemeinsam wachsen", text: "Für eine bessere Pflege von morgen." },
];

const Vertrauenspunkte = () => (
  <div className="container mx-auto px-4">
    <div className="grid gap-4 sm:gap-8 sm:grid-cols-3 max-w-[900px] mx-auto text-center">
      {PUNKTE.map(({ Icon, titel, text }, i) => (
        <AnimatedSection key={titel} delay={i * 90}>
          <span className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/70 mb-2 sm:mb-3">
            <Icon className="w-6 h-6 text-slate-800" strokeWidth={1.6} />
          </span>
          <p className="font-heading font-bold text-[15px] text-slate-900">{titel}</p>
          <p className="mt-1 text-[13px] text-slate-500">{text}</p>
        </AnimatedSection>
      ))}
    </div>
  </div>
);

/* ── Fussleiste ──────────────────────────────────────────────────────────────
   Ersetzt den grossen Website-Footer auf dieser einen Seite (OHNE_SEITENRAHMEN
   in BaseLayout). Die drei Angaben sind dieselben wie ueberall — eine Kopie
   waere eine zweite Wahrheit. */
const Fussleiste = ({ logo }: { logo: string }) => (
  <footer className="container mx-auto px-4">
    {/* EINE Zeile, wie in der Vorlage. Die Rechtslinks standen frueher darunter
        und machten die Seite allein rund 90 px hoeher — bei einer Vorlage, die
        auf einen Bildschirm passt, ist das ein Fuenftel des Fusses. Erreichbar
        bleiben muessen sie trotzdem: der grosse Website-Footer faellt auf dieser
        Seite weg. */}
    <div className="border-t border-slate-200 py-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2">
        <img src={logo} alt="Persos Personal" width={300} height={125} className="h-7 w-auto" />
        <span className="hidden sm:block w-px h-5 bg-slate-200" />
        <span className="hidden sm:block font-heading font-medium text-[11px] uppercase tracking-[0.18em] text-slate-400">
          Menschen machen Pflege.
        </span>
        <span className="hidden lg:block w-px h-5 bg-slate-200" />
        <span className="text-[12px] text-slate-400">
          <a href="/impressum" className="hover:text-slate-600">Impressum</a>
          <span className="mx-1.5">·</span>
          <a href="/datenschutz" className="hover:text-slate-600">Datenschutz</a>
          <span className="mx-1.5">·</span>
          <a href="/bildnachweis" className="hover:text-slate-600">Bildnachweis</a>
        </span>
      </div>
      <Vertrauensangaben className="justify-center lg:justify-end pb-1" />
    </div>
  </footer>
);

export default function DankePage({ imageVariants, logo, fotoQuer, fotoHoch, welle }: DankePageProps) {
  const [ergebnis, setErgebnis] = useState<QuizErgebnis | null>(null);
  const [gelesen, setGelesen] = useState(false);

  useEffect(() => {
    // Das Quiz legt sein Ergebnis hier ab. Einmalig: nach dem Lesen geloescht,
    // ein Reload zeigt deshalb bewusst den allgemeinen Dank.
    try {
      const roh = sessionStorage.getItem("persosQuizResult");
      if (roh) {
        setErgebnis(JSON.parse(roh) as QuizErgebnis);
        sessionStorage.removeItem("persosQuizResult");
      }
    } catch (_) {
      // Privates Fenster o. ae. — der allgemeine Dank ist dann richtig.
    }
    setGelesen(true);
  }, []);

  const personalisiert =
    gelesen && ergebnis?.quiz === "pflegekraft" ? (
      <ErgebnisPflegekraft ergebnis={ergebnis} />
    ) : gelesen && ergebnis?.quiz === "einrichtung" ? (
      <ErgebnisEinrichtung ergebnis={ergebnis} />
    ) : null;

  return (
    <ImageVariantsProvider value={imageVariants}>
      <div className="relative overflow-x-clip bg-white">
        {/* Die weiche Farbwolke aus der Vorlage — als CSS statt als 2,5-MB-PNG.
            Dasselbe Muster wie in QuizShared.tsx. */}
        <div
          className="absolute inset-x-0 top-0 h-[900px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 18% 22%, hsla(213,72%,50%,0.10) 0%, transparent 70%)," +
              "radial-gradient(ellipse 45% 40% at 88% 12%, hsla(27,96%,61%,0.10) 0%, transparent 70%)," +
              "linear-gradient(180deg, hsl(210,40%,99%) 0%, hsl(0,0%,100%) 60%)",
          }}
        />
        <div className="relative">
          <Formen />
          <Kopfleiste logo={logo} />
          <Hero fotoQuer={fotoQuer} fotoHoch={fotoHoch} />

          {personalisiert && (
            <div className="container mx-auto px-4">
              <div className="max-w-[680px] mx-auto pt-4 pb-6 md:pt-10 md:pb-10">{personalisiert}</div>
            </div>
          )}

          <WellenTrenner src={welle} />
          {/* Die drei Punkte gehoeren in DIESELBE Flaeche wie die Welle, dicht
              darunter: in der Vorlage liegen zwischen Wellenkamm und den Kreisen
              keine 9 % der Seitenhoehe. Frueher standen sie 120 px tiefer auf
              weissem Grund und lasen sich wie ein eigener, loser Block. */}
          <div
            className="pt-4 pb-9 md:pt-6 md:pb-11"
            style={{
              background:
                "linear-gradient(180deg, hsl(213,70%,97%) 0%, hsl(213,62%,98%) 72%, hsl(0,0%,100%) 100%)," +
                "radial-gradient(ellipse 60% 100% at 92% 0%, hsla(27,96%,61%,0.10) 0%, transparent 70%)",
            }}
          >
            <Vertrauenspunkte />
          </div>
          <Fussleiste logo={logo} />
        </div>
      </div>
    </ImageVariantsProvider>
  );
}
