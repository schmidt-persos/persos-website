import { useState } from "react";
import { imgSrc } from "@/lib/imageHelper";
import { ResponsiveImg } from "@/components/shared/ImageVariants";
import { ArrowRight, ChevronRight } from "lucide-react";

import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";

// Kategorie-Fotos
import altenpflegeImg from "@/assets/jobs/altenpflege.webp";
import pflegekraftMappeImg from "@/assets/jobs/pflegekraft-mappe.webp";
import krankenpflegerImg from "@/assets/jobs/krankenpfleger.webp";
import fachkraefteGkpImg from "@/assets/jobs/fachkraefte-gkp.webp";
import intensivBeatmungImg from "@/assets/jobs/intensiv-beatmung.webp";
import opChirurgieImg from "@/assets/jobs/op-chirurgie.webp";
import rettungssanitaeterImg from "@/assets/jobs/rettungssanitaeter.webp";
import einzelbetreuerSeniorImg from "@/assets/jobs/einzelbetreuer-senior.webp";
import stationSchreibtImg from "@/assets/jobs/station-schreibt.webp";
import pflegekraefteOutdoorImg from "@/assets/jobs/pflegekraefte-outdoor.webp";
import fachkraefteStationImg from "@/assets/jobs/fachkraefte-station.webp";
import pflegerBlauKlemmbrettImg from "@/assets/jobs/pfleger-blau-klemmbrett.webp";
import altenpflegeJobImg from "@/assets/jobs/altenpflege.webp";
import intensivpflegeImg from "@/assets/jobs/intensivpflege.webp";
import intensivPflegeFrauImg from "@/assets/jobs/intensiv-pflege-frau.webp";
import fgkpGeriatrieImg from "@/assets/jobs/fgkp-geriatrie.webp";
import fgkpGerontopsychiatrieImg from "@/assets/jobs/fgkp-gerontopsychiatrie.webp";
import fgkpImcImg from "@/assets/jobs/fgkp-imc.webp";
import fgkpItsImg from "@/assets/jobs/fgkp-its.webp";
import fgkpNeurologieRehabilitationImg from "@/assets/jobs/fgkp-neurologie-rehabilitation.webp";
import fgkpNotfallpflegeImg from "@/assets/jobs/fgkp-notfallpflege.webp";
import fgkpOnkologieImg from "@/assets/jobs/fgkp-onkologie.webp";
import fgkpOpPflegeImg from "@/assets/jobs/fgkp-op-pflege.webp";
import fgkpPalliativHospizImg from "@/assets/jobs/fgkp-palliativ-hospiz.webp";
import fgkpPsychiatrieImg from "@/assets/jobs/fgkp-psychiatrie.webp";
import fgkpRehabilitationLangzeitImg from "@/assets/jobs/fgkp-rehabilitation-langzeit.webp";
import fgkpStrokeUnitImg from "@/assets/jobs/fgkp-stroke-unit.webp";
import gkkpAnaesthesieImg from "@/assets/jobs/gkkp-anaesthesie.webp";
import gkkpImcImg from "@/assets/jobs/gkkp-imc.webp";
import gkkpItsErwachseneImg from "@/assets/jobs/gkkp-its-erwachsene.webp";

// ── 4 Haupt-Kategorien ────────────────────────────────────────────────────────
const KATEGORIEN = [
  {
    id: "fachkraefte",
    icon: "🩺",
    label: "Examinierte Pflegefachkräfte",
    sub: "GKP, AP, GKKP, KS/KP",
    color: "from-sky-500 to-blue-600",
    count: "5 Stellen",
    image: fachkraefteGkpImg,
  },
  {
    id: "spezialisten",
    icon: "🎓",
    label: "Fachweiterbildung & Spezialisierung",
    sub: "FGKP, OTA, IMC, ITS",
    color: "from-indigo-500 to-blue-700",
    count: "20 Stellen",
    image: fachkraefteStationImg,
  },
  {
    id: "hilfskraefte",
    icon: "🧑‍⚕️",
    label: "Hilfskräfte & Assistenz",
    sub: "APH, KPH, PFA, Stationsassistenz",
    color: "from-orange-400 to-orange-500",
    count: "8 Stellen",
    image: altenpflegeImg,
  },
  {
    id: "andere",
    icon: "🚑",
    label: "Rettungsdienst & MFA",
    sub: "RS, NotSan, MFA, Sozialassistenz",
    color: "from-emerald-500 to-teal-600",
    count: "4 Stellen",
    image: rettungssanitaeterImg,
  },
];

// ── Alle Jobs nach Kategorie ──────────────────────────────────────────────────
// Ausfuehrliche Berufsseite je Kategorie, als erster Eintrag der Liste (Auftrag 2026-10-08,
// Bereich 7). Steht wie die Stellen immer im HTML, auch bei zugeklapptem Reiter.
const BERUFSSEITE: Record<string, { href: string; titel: string; text: string }> = {
  fachkraefte: {
    href: "/pflegekraefte/pflegefachkraft/berlin/",
    titel: "Alles zur Arbeit als Pflegefachkraft in Berlin",
    text: "Lohn, Dienste, Einsatzorte, Bewerbung in 2 Minuten",
  },
};

const JOBS_BY_KAT: Record<string, { slug: string; title: string; image: any }[]> = {
  fachkraefte: [
    { slug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", title: "Pflegefachmann/-frau", image: fachkraefteGkpImg },
    { slug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", title: "Gesundheits- & Krankenpfleger/in (GKP)", image: pflegerBlauKlemmbrettImg },
    { slug: "job-als-examinierte-altenpfleger-in-ap", title: "Altenpfleger/in (AP)", image: altenpflegeJobImg },
    { slug: "job-als-krankenschwester-und-krankenpfleger", title: "Krankenschwester/-pfleger (KS/KP)", image: fachkraefteGkpImg },
    { slug: "job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp", title: "Gesundheits- & Kinderkrankenpfleger/in (GKKP)", image: intensivPflegeFrauImg },
  ],
  spezialisten: [
    { slug: "job-als-ota-op-schwester", title: "OTA – OP-Schwester/-pfleger", image: opChirurgieImg },
    { slug: "job-als-imc-intensiv-kraft", title: "IMC / Intensivpflege-Fachkraft", image: intensivpflegeImg },
    { slug: "job-als-imc-intensiv-kraft", title: "Fachkraft mit A&I Schein", image: intensivBeatmungImg },
    { slug: "fgkp-geriatrie", title: "FGKP Geriatrie", image: fgkpGeriatrieImg },
    { slug: "fgkp-gerontopsychiatrie", title: "FGKP Gerontopsychiatrie", image: fgkpGerontopsychiatrieImg },
    { slug: "fgkp-imc", title: "FGKP IMC", image: fgkpImcImg },
    { slug: "fgkp-its", title: "FGKP ITS", image: fgkpItsImg },
    { slug: "fgkp-neurologie-rehabilitation", title: "FGKP Neurologie & Reha", image: fgkpNeurologieRehabilitationImg },
    { slug: "fgkp-notfallpflege", title: "FGKP Notfallpflege (ZNA)", image: fgkpNotfallpflegeImg },
    { slug: "fgkp-onkologie", title: "FGKP Onkologie", image: fgkpOnkologieImg },
    { slug: "fgkp-op-pflege", title: "FGKP OP-Pflege", image: fgkpOpPflegeImg },
    { slug: "fgkp-palliativ-hospiz", title: "FGKP Palliativ & Hospiz", image: fgkpPalliativHospizImg },
    { slug: "fgkp-psychiatrie", title: "FGKP Psychiatrie", image: fgkpPsychiatrieImg },
    { slug: "fgkp-rehabilitation-langzeit", title: "FGKP Reha / Langzeit", image: fgkpRehabilitationLangzeitImg },
    { slug: "fgkp-stroke-unit", title: "FGKP Stroke Unit", image: fgkpStrokeUnitImg },
    { slug: "gkkp-anaesthesie", title: "GKKP Anästhesie", image: gkkpAnaesthesieImg },
    { slug: "gkkp-imc", title: "GKKP IMC", image: gkkpImcImg },
    { slug: "gkkp-its-erwachsene", title: "GKKP ITS Erwachsene", image: gkkpItsErwachseneImg },
    { slug: "job-als-ota-op-schwester", title: "Operationsdienst (OP)", image: opChirurgieImg },
    { slug: "job-als-imc-intensiv-kraft", title: "Intensivstation (ITS)", image: intensivpflegeImg },
  ],
  hilfskraefte: [
    { slug: "job-als-pflegehelfer-in-ph", title: "Pflegehilfskraft mit Basiskurs", image: pflegekraefteOutdoorImg },
    { slug: "job-als-pflegehelfer-in-ph", title: "Pflegehilfskraft ohne Basiskurs", image: altenpflegeImg },
    { slug: "job-als-einzelbetreuer-in-sitzwache", title: "Einzelbetreuer/in – Sitzwache", image: einzelbetreuerSeniorImg },
    { slug: "job-als-stationsassistent-in-stat", title: "Stationsassistent/in", image: stationSchreibtImg },
    { slug: "job-als-pflegehelfer-in-ph", title: "Pflegehelfer/in", image: pflegekraefteOutdoorImg },
    { slug: "job-als-alten-und-krankenpflegehelfer-in-aph-kph", title: "APH / Krankenpflegehelfer/in", image: pflegekraftMappeImg },
    { slug: "job-als-pflegefachassistent-in", title: "Pflegefachassistent/in", image: pflegekraftMappeImg },
    { slug: "job-als-sozialassistent-in", title: "Sozialassistent/in", image: stationSchreibtImg },
  ],
  andere: [
    { slug: "job-als-rettungssanitaeter-in", title: "Rettungssanitäter/in (RS)", image: fachkraefteStationImg },
    { slug: "job-als-rettungsassistent-in-bzw-notfallsanitaeter-in", title: "Notfallsanitäter/in (NotSan/RA)", image: krankenpflegerImg },
    { slug: "medizinische-fachangestellte-mfa", title: "Medizinische/r Fachangestellte/r (MFA)", image: stationSchreibtImg },
    { slug: "job-als-sozialassistent-in", title: "Sozialassistent/in", image: pflegekraftMappeImg },
  ],
};

const BerufsgruppenTabs = () => {
  const [activeKat, setActiveKat] = useState("fachkraefte");

  const scrollToBewerbung = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("bewerbung")?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <section className="relative py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-10">
          <SectionLabel className="justify-center" withBar={false}>Wir suchen dich</SectionLabel>
          <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
            Egal in welchem <GradientText>Bereich</GradientText>
          </h2>
          <p className="text-slate-500 text-[17px] max-w-[600px] mx-auto">
            Von Pflegehilfskräften bis zur Intensivpflege – alle offenen Stellen in Berlin.
          </p>
        </AnimatedSection>

        {/* ── 2×2 Kategorie-Karten ── */}
        <AnimatedSection delay={80} className="mb-10">
          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            {KATEGORIEN.map((kat) => (
              <button
                key={kat.id}
                onClick={() => setActiveKat(kat.id)}
                className={`persos-reveal-line relative rounded-2xl overflow-hidden text-left transition-all duration-300 group ${
                  activeKat === kat.id
                    ? "ring-2 ring-offset-2 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
                    : "border border-slate-200 hover:border-slate-300 hover:shadow-md"
                }`}
                style={activeKat === kat.id ? { ringColor: "hsl(213,72%,45%)" } : {}}
              >
                {/* Background image */}
                <div className="absolute inset-0">
                  <ResponsiveImg
                    src={imgSrc(kat.image as any)}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    alt={kat.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: activeKat === kat.id
                        ? "linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.75) 100%)"
                        : "linear-gradient(135deg, rgba(15,23,42,0.82) 0%, rgba(15,23,42,0.60) 100%)",
                    }}
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 p-5 md:p-6">
                  {/* Big icon */}
                  <div className="text-4xl mb-3 transition-transform duration-300 group-hover:scale-110 inline-block">
                    {kat.icon}
                  </div>

                  <h3 className="font-heading font-extrabold text-[15px] md:text-[17px] text-white leading-tight mb-1">
                    {kat.label}
                  </h3>
                  <p className="text-white/50 text-[12px] font-body mb-3">{kat.sub}</p>

                  {/* Count badge */}
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-heading font-bold transition-all duration-200 ${
                      activeKat === kat.id
                        ? `bg-gradient-to-r ${kat.color} text-white shadow-sm`
                        : "bg-white/15 text-white/70"
                    }`}
                  >
                    {kat.count}
                  </span>
                </div>

                {/* Active indicator */}
                {activeKat === kat.id && (
                  <div className={`absolute top-3 right-3 w-6 h-6 rounded-full bg-gradient-to-r ${kat.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* ── Alle Jobs, jede Kategorie im HTML; sichtbar nur die gewaehlte ──
            Vorher stand nur die aktive Kategorie im HTML, die uebrigen Stellen
            existierten fuer Google nicht (Konzept 2026-10-01, Teil 1.4). Der Schluessel
            wechselt beim Aktivwerden, damit die Liste wie bisher neu eingefuegt wird. */}
        {KATEGORIEN.map((kat) => (
        <div key={activeKat === kat.id ? `aktiv-${kat.id}` : kat.id} hidden={activeKat !== kat.id}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BERUFSSEITE[kat.id] && (
              <a
                href={BERUFSSEITE[kat.id].href}
                className="persos-reveal-line group relative rounded-xl flex items-center gap-4 border border-sky-200 bg-sky-50 hover:border-sky-300 hover:shadow-[0_4px_24px_rgba(14,165,233,0.12)] transition-all duration-200 p-3 sm:col-span-2 lg:col-span-3 min-h-[80px]"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 flex items-center justify-center shrink-0" aria-hidden="true">
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-bold text-[14px] md:text-[15px] text-slate-800 group-hover:text-sky-700 transition-colors">{BERUFSSEITE[kat.id].titel}</p>
                  <p className="text-slate-500 text-[12px] font-body mt-0.5">{BERUFSSEITE[kat.id].text}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
              </a>
            )}
            {(JOBS_BY_KAT[kat.id] || []).map((job, i) => (
              <a
                key={`${job.slug}-${i}`}
                href={`/jobs/${job.slug}`}
                className="persos-reveal-line group relative rounded-xl overflow-hidden flex items-center gap-4 border border-slate-100 bg-white hover:border-sky-200 hover:shadow-[0_4px_24px_rgba(14,165,233,0.10)] transition-all duration-200 p-3"
              >
                {/* Job thumbnail */}
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                  {/* Thumbnail ist w-14 h-14 = 56px. Vorher lud hier das volle
                      Job-Foto mit bis zu 1536px Breite. */}
                  <ResponsiveImg
                    src={imgSrc(job.image)}
                    sizes="56px"
                    alt={job.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Job info */}
                <div className="flex-1 min-w-0">
                  <p className="font-heading font-semibold text-[13px] md:text-[14px] text-slate-800 leading-snug group-hover:text-sky-600 transition-colors truncate">
                    {job.title}
                  </p>
                  <p className="text-slate-500 text-[11px] font-body mt-0.5">Berlin · Zeitarbeit</p>
                </div>

                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-sky-400 shrink-0 transition-colors" />
              </a>
            ))}

            {/* Bewerben CTA als letztes Element */}
            <button
              onClick={scrollToBewerbung}
              className="group rounded-xl border-2 border-dashed border-slate-200 hover:border-sky-300 hover:bg-sky-50/50 transition-all duration-200 p-3 flex items-center justify-center gap-3"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 flex items-center justify-center shrink-0">
                <ArrowRight className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="font-heading font-bold text-[14px] text-slate-700 group-hover:text-sky-600 transition-colors">Jetzt bewerben</p>
                <p className="text-slate-500 text-[11px] font-body">30 Sekunden · Ohne Lebenslauf</p>
              </div>
            </button>
          </div>
        </div>
        ))}
      </div>
    </section>
  );
};

export default BerufsgruppenTabs;
