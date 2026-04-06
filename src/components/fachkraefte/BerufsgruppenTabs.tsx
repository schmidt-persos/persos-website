import { useState } from "react";
import { imgSrc } from "@/lib/imageHelper";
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

// Individuelle Job-Fotos
import einzelbetreuerSeniorImg from "@/assets/jobs/einzelbetreuer-senior.webp";
import stationSchreibtImg from "@/assets/jobs/station-schreibt.webp";
import pflegekraefteOutdoorImg from "@/assets/jobs/pflegekraefte-outdoor.webp";
import fachkraefteStationImg from "@/assets/jobs/fachkraefte-station.webp";
import pflegerBlauKlemmbrettImg from "@/assets/jobs/pfleger-blau-klemmbrett.webp";
import altenpflegeJobImg from "@/assets/jobs/altenpflege.webp";
import intensivpflegeImg from "@/assets/jobs/intensivpflege.webp";
import intensivPflegeFrauImg from "@/assets/jobs/intensiv-pflege-frau.webp";

// FGKP-Fotos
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

// GKKP-Fotos
import gkkpAnaesthesieImg from "@/assets/jobs/gkkp-anaesthesie.webp";
import gkkpImcImg from "@/assets/jobs/gkkp-imc.webp";
import gkkpItsErwachseneImg from "@/assets/jobs/gkkp-its-erwachsene.webp";

interface JobEntry {
  slug: string;
  title: string;
  image: string;
}

interface KategorieEntry {
  label: string;
  categorySlug: string;
  image: string;
  jobCount: number;
  firstSlug: string;
  desc: string;
  jobs: JobEntry[];
}

const berufsgruppenGrid: KategorieEntry[] = [
  {
    label: "Examinierte Pflegefachkräfte",
    categorySlug: "fachkraefte",
    image: fachkraefteGkpImg,
    jobCount: 5,
    firstSlug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp",
    desc: "Pflegefachmann/-frau, GKP, AP, KS/KP, GKKP",
    jobs: [
      { slug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", title: "Pflegefachmann/-frau", image: fachkraefteGkpImg },
      { slug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", title: "Gesundheits- & Krankenpfleger/in (GKP)", image: pflegerBlauKlemmbrettImg },
      { slug: "job-als-examinierte-altenpfleger-in-ap", title: "Altenpfleger/in (AP)", image: altenpflegeJobImg },
      { slug: "job-als-krankenschwester-und-krankenpfleger", title: "Krankenschwester/-pfleger (KS/KP)", image: fachkraefteGkpImg },
      { slug: "job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp", title: "Gesundheits- & Kinderkrankenpfleger/in (GKKP)", image: intensivPflegeFrauImg },
    ],
  },
  {
    label: "Mit Spezialisierung",
    categorySlug: "fachkraefte-wb",
    image: intensivBeatmungImg,
    jobCount: 3,
    firstSlug: "job-als-ota-op-schwester",
    desc: "OTA, IMC, A&I Schein",
    jobs: [
      { slug: "job-als-ota-op-schwester", title: "OTA – OP-Schwester/-pfleger", image: opChirurgieImg },
      { slug: "job-als-imc-intensiv-kraft", title: "IMC / Intensivpflege-Fachkraft", image: intensivpflegeImg },
      { slug: "job-als-imc-intensiv-kraft", title: "Fachkraft mit A&I Schein", image: intensivBeatmungImg },
    ],
  },
  {
    label: "Fachweiterbildung (FGKP)",
    categorySlug: "fgkp",
    image: fachkraefteStationImg,
    jobCount: 12,
    firstSlug: "fgkp-geriatrie",
    desc: "2-jährige Fachweiterbildung – 12 Fachrichtungen",
    jobs: [
      { slug: "fgkp-geriatrie", title: "Geriatrie", image: fgkpGeriatrieImg },
      { slug: "fgkp-gerontopsychiatrie", title: "Gerontopsychiatrie", image: fgkpGerontopsychiatrieImg },
      { slug: "fgkp-imc", title: "IMC", image: fgkpImcImg },
      { slug: "fgkp-its", title: "ITS", image: fgkpItsImg },
      { slug: "fgkp-neurologie-rehabilitation", title: "Neurologie & Reha", image: fgkpNeurologieRehabilitationImg },
      { slug: "fgkp-notfallpflege", title: "Notfallpflege (ZNA)", image: fgkpNotfallpflegeImg },
      { slug: "fgkp-onkologie", title: "Onkologie", image: fgkpOnkologieImg },
      { slug: "fgkp-op-pflege", title: "OP-Pflege", image: fgkpOpPflegeImg },
      { slug: "fgkp-palliativ-hospiz", title: "Palliativ & Hospiz", image: fgkpPalliativHospizImg },
      { slug: "fgkp-psychiatrie", title: "Psychiatrie", image: fgkpPsychiatrieImg },
      { slug: "fgkp-rehabilitation-langzeit", title: "Reha / Langzeit", image: fgkpRehabilitationLangzeitImg },
      { slug: "fgkp-stroke-unit", title: "Stroke Unit", image: fgkpStrokeUnitImg },
    ],
  },
  {
    label: "Mit Erfahrung in:",
    categorySlug: "fachkraefte-erfahrung",
    image: opChirurgieImg,
    jobCount: 5,
    firstSlug: "job-als-ota-op-schwester",
    desc: "OP, ITS, ZNA/RS, Wachkoma, Onkologie",
    jobs: [
      { slug: "job-als-ota-op-schwester", title: "Operationsdienst (OP)", image: opChirurgieImg },
      { slug: "job-als-imc-intensiv-kraft", title: "Intensivstation (ITS)", image: intensivpflegeImg },
      { slug: "job-als-rettungssanitaeter-in", title: "Zentrale Notaufnahme / Rettungsstelle (ZNA/RS)", image: rettungssanitaeterImg },
      { slug: "job-in-wachkoma-beatmung", title: "Wachkoma & Beatmung", image: intensivBeatmungImg },
      { slug: "job-als-imc-intensiv-kraft", title: "Fachpfleger/in für Onkologie", image: intensivBeatmungImg },
    ],
  },
  {
    label: "GKKP mit Erfahrung",
    categorySlug: "gkkp-spezialisierung",
    image: intensivPflegeFrauImg,
    jobCount: 3,
    firstSlug: "gkkp-anaesthesie",
    desc: "Anästhesie, IMC, ITS Erwachsene",
    jobs: [
      { slug: "gkkp-anaesthesie", title: "GKKP Anästhesie", image: gkkpAnaesthesieImg },
      { slug: "gkkp-imc", title: "GKKP IMC", image: gkkpImcImg },
      { slug: "gkkp-its-erwachsene", title: "GKKP ITS Erwachsene", image: gkkpItsErwachseneImg },
    ],
  },
  {
    label: "Ohne Ausbildung",
    categorySlug: "hilfskraefte-ohne",
    image: altenpflegeImg,
    jobCount: 2,
    firstSlug: "job-als-pflegehelfer-in-ph",
    desc: "Pflegehilfskraft (mit Basiskurs oder ohne Ausbildung)",
    jobs: [
      { slug: "job-als-pflegehelfer-in-ph", title: "Pflegehilfskraft mit Basiskurs", image: pflegekraefteOutdoorImg },
      { slug: "job-als-pflegehelfer-in-ph", title: "Pflegehilfskraft ohne Basiskurs", image: altenpflegeImg },
    ],
  },
  {
    label: "1–1,5-jährige Ausbildung",
    categorySlug: "hilfskraefte",
    image: pflegekraftMappeImg,
    jobCount: 4,
    firstSlug: "job-als-einzelbetreuer-in-sitzwache",
    desc: "Einzelbetreuung, Stationsassistenz, Pflegehilfe",
    jobs: [
      { slug: "job-als-einzelbetreuer-in-sitzwache", title: "Einzelbetreuer/in – Sitzwache", image: einzelbetreuerSeniorImg },
      { slug: "job-als-stationsassistent-in-stat", title: "Stationsassistent/in", image: stationSchreibtImg },
      { slug: "job-als-pflegehelfer-in-ph", title: "Pflegehelfer/in", image: pflegekraefteOutdoorImg },
      { slug: "job-als-alten-und-krankenpflegehelfer-in-aph-kph", title: "APH / Krankenpflegehelfer/in", image: pflegekraftMappeImg },
    ],
  },
  {
    label: "MFA & Soziale Berufe",
    categorySlug: "mfa",
    image: stationSchreibtImg,
    jobCount: 2,
    firstSlug: "medizinische-fachangestellte-mfa",
    desc: "MFA & Sozialassistenz",
    jobs: [
      { slug: "medizinische-fachangestellte-mfa", title: "Medizinische/r Fachangestellte/r (MFA)", image: stationSchreibtImg },
      { slug: "job-als-sozialassistent-in", title: "Sozialassistent/in", image: pflegekraftMappeImg },
    ],
  },
  {
    label: "Rettungsdienst",
    categorySlug: "rettungskraefte",
    image: rettungssanitaeterImg,
    jobCount: 2,
    firstSlug: "job-als-rettungssanitaeter-in",
    desc: "Rettungssanitäter & Notfallsanitäter",
    jobs: [
      { slug: "job-als-rettungssanitaeter-in", title: "Rettungssanitäter/in (RS)", image: fachkraefteStationImg },
      { slug: "job-als-rettungsassistent-in-bzw-notfallsanitaeter-in", title: "Notfallsanitäter/in (NotSan/RA)", image: krankenpflegerImg },
    ],
  },
];

const BerufsgruppenTabs = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const scrollToBewerbung = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("bewerbung")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-10">
          <SectionLabel className="justify-center" withBar={false}>Wir suchen dich</SectionLabel>
          <h2 className="font-heading font-bold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
            Egal in welchem <GradientText>Bereich</GradientText>
          </h2>
          <p className="text-slate-500 text-[17px] max-w-[600px] mx-auto">
            Von Pflegehilfskräften bis zur Intensivpflege – wir haben den passenden Job für dich.
          </p>
        </AnimatedSection>

        {/* 3×2 Foto-Karten-Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {berufsgruppenGrid.map((item, i) => (
            <AnimatedSection key={item.categorySlug} delay={i * 80}>
              <div
                id={item.categorySlug}
                className="group relative rounded-[20px] overflow-hidden cursor-pointer"
                style={{ aspectRatio: "4/3" }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Foto */}
                <img
                  src={imgSrc(item.image as any)}
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[400ms] ease-out group-hover:scale-[1.06]"
                />

                {/* Overlay – normale Ansicht */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(to top, rgba(15,23,42,0.90) 0%, rgba(15,23,42,0.20) 55%, transparent 100%)",
                    opacity: hoveredIdx === i ? 0 : 1,
                  }}
                />

                {/* Overlay – Hover (dunkler) */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: "linear-gradient(to top, rgba(15,23,42,0.97) 0%, rgba(15,23,42,0.75) 70%, rgba(15,23,42,0.20) 100%)",
                    opacity: hoveredIdx === i ? 1 : 0,
                  }}
                />

                {/* Normale Ansicht – Kategorie-Info unten */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-5 transition-all duration-300"
                  style={{ opacity: hoveredIdx === i ? 0 : 1 }}
                >
                  <h3 className="font-heading font-bold text-white text-[16px] leading-snug mb-2">
                    {item.label}
                  </h3>
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[12px] font-heading font-semibold"
                    style={{
                      background: "rgba(27,95,173,0.20)",
                      color: "hsl(213,65%,65%)",
                      border: "1px solid rgba(27,95,173,0.30)",
                    }}
                  >
                    {item.jobCount} {item.jobCount === 1 ? "Stelle" : "Stellen"}
                  </span>
                </div>

                {/* Hover-Zustand: Job-Liste + Buttons */}
                <div
                  className="absolute inset-0 p-5 flex flex-col justify-between transition-all duration-300"
                  style={{
                    opacity: hoveredIdx === i ? 1 : 0,
                    pointerEvents: hoveredIdx === i ? "auto" : "none",
                  }}
                >
                  {/* Oben: Kategorie-Titel + Job-Liste */}
                  <div>
                    <p className="font-heading font-bold text-white/60 text-[11px] uppercase tracking-widest mb-2">
                      {item.label}
                    </p>
                    <ul className="space-y-1.5">
                      {item.jobs.map((job) => (
                        <li key={job.slug}>
                          <a
                            href={`/jobs/${job.slug}`}
                            className="flex items-center gap-2 text-white text-[13px] font-heading font-medium hover:text-sky-300 transition-colors group/job"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-sky-400 shrink-0 transition-transform group-hover/job:translate-x-0.5" />
                            {job.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Unten: Aktions-Buttons */}
                  <div className="flex gap-2.5">
                    <a
                      href={`/jobs/${item.firstSlug}`}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-[13px] font-heading font-semibold text-white border border-white/25 hover:border-white/60 transition-colors"
                      style={{ backdropFilter: "blur(8px)", background: "rgba(255,255,255,0.10)" }}
                    >
                      Jobs ansehen <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={scrollToBewerbung}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-[13px] font-heading font-semibold text-slate-900 transition-colors hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, hsl(213,72%,39%), hsl(215,70%,45%))" }}
                    >
                      Bewerben
                    </button>
                  </div>
                </div>

                {/* Pfeil-Icon oben rechts – normale Ansicht */}
                <div
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    backdropFilter: "blur(4px)",
                    opacity: hoveredIdx === i ? 0 : 0.8,
                  }}
                >
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BerufsgruppenTabs;
