import { bisZu, WERT, GRUPPE } from "@/data/gehaelter";
import { LOHN, type Lohngruppe } from "@/data/lohnbausteine";
import VerguetungAbschnitt from "@/components/shared/VerguetungAbschnitt";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PayAsterisk, MitSternen } from "@/components/shared/PayDisclaimerProvider";
import { Einordnung, zahlStern } from "@/components/shared/LohnZeile";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";

const BERUFE = [
  {
    id: "gkp", label: "GKP", icon: "🩺",
    full: "Gesundheits- & Krankenpfleger/in",
    gehalt: bisZu(WERT.gkp),
    gruppen: [GRUPPE.gkp] as Lohngruppe[],
    color: "bg-sky-500",
    highlights: ["Alle Berliner Kliniken", "Wunschdienstplan ab Tag 1", "ITS/ZNA-Einsätze möglich"],
    jobHref: "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/",
    offene: 12,
  },
  {
    id: "ap", label: "AP", icon: "🤝",
    full: "Altenpfleger/in",
    gehalt: bisZu(WERT.ap),
    gruppen: [GRUPPE.ap] as Lohngruppe[],
    color: "bg-blue-600",
    highlights: ["Pflegeheime & ambulant Berlin", "Wohnortnah eingesetzt", "Dauereinsätze möglich"],
    jobHref: "/jobs/job-als-examinierte-altenpfleger-in-ap/",
    offene: 8,
  },
  {
    id: "fgkp", label: "FGKP", icon: "🎓",
    full: "Fachkraft mit Weiterbildung",
    gehalt: bisZu(WERT.fwb),
    gruppen: [GRUPPE.fwb] as Lohngruppe[],
    color: "bg-indigo-600",
    highlights: ["ITS, Anästhesie, IMC, OP", "Höchste außertarifliche Vergütung*", "Berlins Top-Kliniken"],
    jobHref: "/jobs/fgkp-its/",
    offene: 6,
  },
  {
    id: "ota", label: "OTA", icon: "🔬",
    full: "Operationstechnische/r Assistent/in",
    gehalt: bisZu(WERT.ota),
    gruppen: [GRUPPE.ota] as Lohngruppe[],
    color: "bg-sky-600",
    highlights: ["OP-Pflege & Funktionsdienst", "Alle Berliner Klinik-Verbünde", "Direkteinsatz möglich"],
    jobHref: "/jobs/job-als-ota-op-schwester/",
    offene: 4,
  },
  {
    id: "rettung", label: "Rettung", icon: "🚑",
    // Owner 19.10.2026 „Titel = Stelle“: das Sheet hat nur RS (20,20 €), die Zeile Notfallsanitaeter ist leer.
    full: "Rettungssanitäter/in",
    gehalt: bisZu(WERT.rettung),
    gruppen: [GRUPPE.rettung] as Lohngruppe[],
    color: "bg-orange-500",
    highlights: ["Berliner Rettungsdienst", "Notaufnahmen & ZNA", "Flexible Einsatzplanung"],
    jobHref: "/jobs/job-als-rettungssanitaeter-in/",
    offene: 3,
  },
  {
    id: "hilfe", label: "Hilfskräfte", icon: "🧑‍⚕️",
    full: "Pflegefachassistent/in & Helfer",
    gehalt: bisZu(WERT.hilfe),
    // 20,20 € gilt mit Ausbildung (APH/KPH/PfA); der Link fuehrt zur Pflegehelfer-Stelle (17,80 €) — beide Rechnungen zeigen.
    gruppen: [GRUPPE.hilfe, "ph"] as Lohngruppe[],
    color: "bg-emerald-600",
    highlights: ["Top Bezahlung über Markt*", "Alle Einrichtungstypen", "Einstieg auch ohne Vorerfahrung"],
    jobHref: "/jobs/job-als-pflegehelfer-in-ph/",
    offene: 5,
  },
];

const BerlinBerufeTabs = () => {
  const [active, setActive] = useState(0);
  const b = BERUFE[active];

  return (
    <section className="py-20 md:py-28 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4">

        <AnimatedSection className="text-center mb-10">
          <SectionLabel className="justify-center">Für wen wir da sind in Berlin</SectionLabel>
          <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-slate-900 mb-3 leading-tight">
            Dein Beruf. Dein Gehalt. Dein Kiez.
          </h2>
          <p className="text-slate-400 text-[16px] max-w-lg mx-auto font-body">
            Von Intensivpflege bis Hilfskraft – für jede Qualifikation offene Stellen in Berlin.
          </p>
        </AnimatedSection>

        {/* Tabs */}
        <AnimatedSection delay={100}>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {BERUFE.map((beruf, i) => (
              <button
                key={beruf.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-heading font-semibold transition-all duration-200 border ${
                  active === i
                    ? `${beruf.color} text-white border-transparent shadow-md`
                    : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"
                }`}
              >
                <span>{beruf.icon}</span>
                {beruf.label}
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active === i ? "bg-white/25 text-white" : "bg-slate-100 text-slate-400"}`}>
                  {beruf.offene}
                </span>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Content – persos-gradient-border */}
        <AnimatedSection delay={150}>
          <div className="max-w-3xl mx-auto persos-gradient-border">
            <div className="persos-gradient-border-overlay" />
            <div className="persos-gradient-border-inner !p-0 overflow-hidden rounded-[18px]">
              <div className="grid md:grid-cols-2">

                {/* Left */}
                <div className="bg-white p-8 md:p-10 border-b md:border-b-0 md:border-r border-slate-100">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-3xl">{b.icon}</span>
                    <div>
                      <p className="font-heading font-extrabold text-[18px] text-slate-900">{b.label}</p>
                      <p className="text-slate-400 text-[12px] font-body">{b.full}</p>
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-1">
                      Deine Vorteile in Berlin
                    </div>
                    <div className="font-heading font-extrabold text-[40px] text-slate-900 leading-none">{b.gehalt}{zahlStern(LOHN[b.gruppen[0]]) && <PayAsterisk variante={zahlStern(LOHN[b.gruppen[0]])!} className="align-super text-[0.4em] leading-none font-medium text-slate-500 hover:text-slate-700 cursor-pointer" />}</div>
                    {/* Einordnung direkt an der Zahl (Owner 16.10./19.10.2026); Fachkraefte: Sternchen am Begriff (Text 19.10.2026) */}
                    <div className="text-[13px] font-body text-slate-600"><Einordnung z={LOHN[b.gruppen[0]]} /></div>
                  </div>

                  <div className="space-y-2">
                    {b.highlights.map(h => (
                      <div key={h} className="flex items-center gap-2.5 text-slate-600 text-[13px] font-body">
                        <span className="w-4 h-4 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 text-emerald-500 text-[9px] font-bold">✓</span>
                        <MitSternen text={h} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right */}
                <div className="bg-slate-50 p-8 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-4">
                      {b.offene} offene Stellen in Berlin
                    </div>
                    <div className="space-y-3 mb-8">
                      {["30 Sekunden bewerben", "Antwort in 24h", "Keine Unterlagen nötig", "Wunschdienstplan von Anfang an"].map(t => (
                        <div key={t} className="flex items-center gap-2.5 text-[14px] font-body text-slate-700">
                          <span className="text-orange-400 font-bold">→</span> {t}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a href="/pflegekraefte/#bewerbung"
                      className={`block w-full h-[50px] rounded-xl ${b.color} hover:opacity-90 text-white text-[14px] font-heading font-bold text-center flex items-center justify-center gap-2 transition-all duration-200`}>
                      Als {b.label} bewerben <ArrowRight className="w-4 h-4" />
                    </a>
                    <a href={b.jobHref}
                      className="block w-full h-[44px] rounded-xl border border-slate-200 hover:border-sky-300 text-slate-500 hover:text-sky-600 text-[13px] font-heading font-semibold text-center flex items-center justify-center gap-1.5 transition-all duration-200">
                      Alle {b.label}-Stellen ansehen →
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </AnimatedSection>

      </div>
      {/* Zusammensetzung direkt unter der Reiter-Karte, fuer den aktiven Reiter (Owner 19.10.2026). Alle Rechnungen stehen
          im HTML (ohne JS ist GKP aktiv), die uebrigen sind versteckt. */}
      <div className="container mx-auto px-4 mt-8">
        <div className="max-w-3xl mx-auto" aria-live="polite">
          {BERUFE.map((x, i) => (
            <div key={x.id} hidden={i !== active}>
              <VerguetungAbschnitt
                id={i === 0 ? "verguetung" : undefined}
                groesse="kompakt"
                gruppen={x.gruppen}
                karteKlein={`Vergütung ${x.full}`}
                namen={{ aph: "Mit Ausbildung (Alten-/Krankenpflegehilfe, Pflegefachassistenz)", ph: "Pflegehelfer/in" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BerlinBerufeTabs;
