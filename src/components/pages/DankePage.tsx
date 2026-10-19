// Die Seite, die ein Bewerber nach dem Absenden sieht — und die Seite, auf der
// die Google-Ads-Conversion feuert.
//
// ZWEI DINGE, DIE HIER NIEMAND ANFASSEN DARF:
//
// 1. Die Conversion haengt am URL-Trigger auf /bewerbung_gesendet und an dem
//    Inline-Script im head-datalayer-Slot von bewerbung_gesendet.astro. Diese
//    Komponente darf NIEMALS selbst etwas in den dataLayer schieben — ein
//    zweites `form_submit_success` zaehlt die Conversion doppelt.
//
// 2. Der Pruefstand (scripts/verify-quiz-flows.mjs) sucht im sichtbaren Text
//    nach "Dein persoenliches Ergebnis" bzw. "Ihre Anfrage". Beide Wendungen
//    stehen unten als Zwischenueberschrift. Wer sie umformuliert, aendert im
//    selben Commit den Pruefer mit — sonst steht er gruen auf einer Seite, die
//    er nicht mehr versteht.
//
// WARUM SIE HELL IST: Die Website ist `color-scheme: light only` (global.css)
// und PERSOS_STANDARD.md verlangt Tokens aus global.css statt Inline-Styles.
// Die frühere Fassung war ein fast schwarzer Vollbild-Block mit eigenem
// Style-Objekt — ein Fremdkoerper genau an der Stelle, an der Vertrauen
// entsteht.
//
// KEIN framer-motion: Auf der Conversion-Seite waere ein eigener ~124-KB-Chunk
// der teuerste Ort im Projekt. Bewegung kommt aus AnimatedSection (CSS +
// IntersectionObserver) und einer CSS-Keyframe fuer das Haekchen.
import { useEffect, useState } from "react";
import { ArrowRight, Phone, Check, Star, MapPin } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import GradientText from "@/components/ui/GradientText";
import { MitSternen } from "@/components/shared/PayDisclaimerProvider";
import VerguetungAbschnitt from "@/components/shared/VerguetungAbschnitt";
import { LOHN, einordnungMitStern } from "@/data/lohnbausteine";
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

const TELEFON = "+4930208475040";
const TELEFON_TEXT = "030 20847504-0";

/** Vergütungsaussagen tragen "*" — jedes wird ein Sternchen mit Hinweis-Fenster (Owner 19.10.2026). */
const mitStern = (text: string) => <MitSternen text={text} />;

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

const Haken = () => (
  <div className="danke-haken" aria-hidden="true">
    <svg viewBox="0 0 52 52" width="34" height="34">
      <path
        d="M14 27.5 L22.5 36 L38 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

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

const Vertrauenszeile = () => (
  <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] text-slate-500">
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

/* ── Der Kopf: identisch in allen drei Zustaenden ──────────────────────────
   Er wird schon serverseitig gerendert. Frueher stand hier `return null`, bis
   sessionStorage gelesen war — der erste Paint war leer, ausgerechnet auf der
   Conversion-Seite. Jetzt steht die Bestaetigung sofort, und das persoenliche
   Ergebnis kommt darunter dazu, sobald es gelesen ist. Kein Aufblitzen falscher
   Inhalte, weil sich der Kopf nie aendert. */
const Kopf = ({ vorname }: { vorname?: string }) => (
  <div className="text-center">
    <Haken />
    <h1 className="mt-6 font-heading font-extrabold text-[30px] md:text-[42px] leading-[1.1] tracking-[-0.02em] text-slate-900">
      {vorname ? `Danke, ${vorname}!` : "Vielen Dank!"}
    </h1>
    {/* Bewusst OHNE "du" und ohne "Sie": Derselbe Kopf steht ueber allen drei
        Zustaenden — Pflegekraefte werden geduzt, Einrichtungen gesiezt. Eine
        Anrede hier waere in einem Drittel der Faelle falsch, und sie wuerde nach
        der Hydration sichtbar umspringen. Die Anrede steht darunter, im
        Abschnitt, der zum Absender passt. */}
    <p className="mt-3 text-[16px] md:text-[17px] text-slate-500 max-w-[460px] mx-auto leading-relaxed">
      Die Anfrage ist bei uns eingegangen. Wir melden uns innerhalb von 24 Stunden
      persönlich.
    </p>
  </div>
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
      <AnimatedSection className="mt-14 text-center" delay={60}>
        {/* Prüfstands-Anker: "Dein persönliches Ergebnis" */}
        <span className="text-[13px] font-heading font-semibold uppercase tracking-[0.1em] bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
          Dein persönliches Ergebnis
        </span>
        <div className="mt-3">
          <Headline text={profil.headline} />
          {/* Einordnung direkt an der Zahl der Ueberschrift (Owner 16.10./19.10.2026) */}
          {profil.lohngruppen && /€/.test(profil.headline) && (
            <p className="mt-2 font-heading font-medium text-[16px] md:text-[18px] text-slate-600"><MitSternen text={einordnungMitStern(LOHN[profil.lohngruppen[0]])} /></p>
          )}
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
              <Punkt key={v}>{mitStern(v)}</Punkt>
            ))}
          </ul>
        </Karte>
      </AnimatedSection>

      {/* Goldene Regel (Owner 19.10.2026): nennt das Ergebnis einen Hoechstwert, steht seine Zusammensetzung dabei. */}
      {profil.lohngruppen && (
        <AnimatedSection className="mt-6" delay={150}>
          <VerguetungAbschnitt groesse="kompakt" gruppen={profil.lohngruppen} karteKlein={`Vergütung ${profil.label}`} namen={{ gkp: "Gesundheits- und Krankenpfleger/in", pfm: "Pflegefachmann / Pflegefachfrau" }} />
        </AnimatedSection>
      )}

      {schmerzpunkte.length > 0 && (
        <AnimatedSection className="mt-6" delay={180}>
          <div className="persos-card p-5">
            <h3 className="font-heading font-bold text-[16px] text-slate-900 mb-3">
              Was das für dich bedeutet
            </h3>
            <ul className="space-y-3">
              {schmerzpunkte.map((p) => (
                <Punkt key={p}>{mitStern(PAIN_ANTWORTEN[p])}</Punkt>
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
        <Vertrauenszeile />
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
      <AnimatedSection className="mt-14 text-center" delay={60}>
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
        <Aktionen href="/einrichtungen/" label="Alle Leistungen ansehen" sieDuzen={false} />
        <Vertrauenszeile />
      </AnimatedSection>
    </>
  );
};

/* ── Zustand C: alle uebrigen Formulare (14 von 41 Wegen) ────────────────── */
const AllgemeinerDank = () => (
  <AnimatedSection className="mt-10" delay={60}>
    <p className="text-[16px] text-slate-600 text-center max-w-[520px] mx-auto leading-relaxed mb-8">
      Wir melden uns telefonisch, per WhatsApp oder per E-Mail — du entscheidest, was dir
      lieber ist.
    </p>
    <h3 className="font-heading font-bold text-[20px] md:text-[24px] text-slate-900 text-center mb-6">
      Deine nächsten Schritte
    </h3>
    <Schritte schritte={SCHRITTE_B2C} />
    <Aktionen href="/pflegekraefte/" label="Jobs ansehen" />
    <Vertrauenszeile />
  </AnimatedSection>
);

export default function DankePage() {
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

  return (
    <section className="relative py-14 md:py-20 overflow-x-clip">
      {/* Heller Verlauf statt Vollbild-Schwarz — dieselbe Flaeche wie auf den
          uebrigen Seiten (vgl. TrustBadges.tsx). */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(213,70%,97%) 0%, hsl(210,40%,99%) 60%)",
        }}
      />
      <div className="relative container mx-auto px-4">
        <div className="max-w-[680px] mx-auto">
          <Kopf vorname={ergebnis?.vorname} />
          {!gelesen ? null : ergebnis?.quiz === "pflegekraft" ? (
            <ErgebnisPflegekraft ergebnis={ergebnis} />
          ) : ergebnis?.quiz === "einrichtung" ? (
            <ErgebnisEinrichtung ergebnis={ergebnis} />
          ) : (
            <AllgemeinerDank />
          )}
        </div>
      </div>
    </section>
  );
}
