import { useState } from "react";
import { ReactNode } from "react";
import { Plus, Minus } from "lucide-react";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { imgSrc } from "@/lib/imageHelper";
import laraImg from "@/assets/team/lara.webp";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "Was verdiene ich als GKP in der Berliner Zeitarbeit?",
    a: <>Als GKP mit 3–5 Jahren Erfahrung kannst du bei Persos außertariflich bis zu 5.200€ brutto im Monat<PayAsterisk /> erzielen – inklusive steuerfreier Zuschläge für Nacht-, Sonn- und Feiertagsdienste. Die Höhe richtet sich nach Qualifikation und Erfahrung. Das sind bis zu 38% mehr als im Berliner Festanstellungs-Durchschnitt.</>,
  },
  {
    q: "Kostet mich die Vermittlung etwas?",
    a: "Nein. Komplett kostenlos. Immer. Wir werden von den Einrichtungen bezahlt, nicht von dir.",
  },
  {
    q: "Wann kann ich anfangen?",
    a: "Oft innerhalb von 48 Stunden nach deinem ersten Gespräch mit Lara. Wir brauchen nur deinen Wunschdienstplan und deine Qualifikation – den Rest erledigen wir.",
  },
  {
    q: "Kann ich meinen Berliner Bezirk wählen?",
    a: "Ja. Du sagst uns welchen Bezirk du bevorzugst – oder welchen du nicht willst. Wohnortnahe Einsätze haben Vorrang. Weil wir mit 200+ Berliner Einrichtungen zusammenarbeiten, finden wir fast immer einen Match in deiner Nähe.",
  },
  {
    q: "Gilt bei Persos der TV GVP Tarifvertrag?",
    a: "Ja. TV GVP ist der gesetzliche Mindeststandard für Pflegezeitarbeit in Deutschland – und unsere Untergrenze. Darüber zahlen wir außertariflich. Du bekommst eine klare Gehaltssimulation bevor du unterschreibst.",
  },
  {
    q: "Was passiert wenn ich krank bin oder absagen muss?",
    a: "Du meldest dich bei uns. Nicht bei der Einrichtung. Wir organisieren den Rest. Lohnfortzahlung im Krankheitsfall ist gesetzlich geregelt – und gilt selbstverständlich auch bei dir.",
  },
  {
    q: "Bekomme ich einen unbefristeten Vertrag?",
    a: "Ja. Ab dem ersten Tag. Unbefristet, mit allen Sozialleistungen – Rentenversicherung, Krankenversicherung, Urlaubsgeld, Weihnachtsgeld. Das ist AÜG-Standard und kein Sonderangebot.",
  },
  {
    q: "Was ist der Unterschied zwischen Persos und anderen Zeitarbeitsfirmen?",
    a: "Wir sind ausschließlich auf Pflege und Medizin spezialisiert. Kein Bau, keine Logistik. Deine Ansprechpartnerin Lara kommt selbst aus dem Gesundheitsbereich. Wir zahlen außertariflich – nicht nur TV GVP-Minimum. Und du wirst nicht vermittelt, sondern betreut.",
  },
  {
    q: "Wie funktioniert der Wunschdienstplan genau?",
    a: "Du sagst uns: Frühdienst, Spätdienst oder Nacht? Wochentage oder Wochenenden? Vollzeit, Teilzeit oder 3 lange Schichten und 4 Tage frei? Wir suchen passende Berliner Einrichtungen. Du bestätigst Einsätze die dir passen. Was nicht passt, lehne du ab – ohne Erklärung.",
  },
  {
    q: "Kann ich als Pflegekraft auch dauerhaft in einer Einrichtung eingesetzt werden?",
    a: "Ja. Dauereinsätze über mehrere Monate oder Jahre sind möglich und bei vielen unserer Pflegekräfte gewünscht. Du lernst das Team kennen, wirst ein fester Teil davon – aber Persos bleibt dein Arbeitgeber mit allen Vorteilen.",
  },
];

const BerlinFAQ = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-14">
          <SectionLabel className="justify-center">Häufige Fragen</SectionLabel>
          <h2 className="font-heading font-extrabold text-[28px] md:text-[44px] tracking-[-0.03em] text-slate-900 leading-tight">
            Alles was du wissen willst.<br />
            <span className="text-slate-400 font-normal">Ohne Umwege.</span>
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8 max-w-5xl mx-auto items-start">
          {/* FAQ List */}
          <AnimatedSection>
            <div className="space-y-2">
              {FAQS.map((f, i) => (
                <div
                  key={i}
                  className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                    open === i ? "border-sky-200 bg-white shadow-[0_4px_24px_rgba(14,165,233,0.08)]" : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4"
                  >
                    <span className={`font-heading font-semibold text-[14px] md:text-[15px] leading-snug transition-colors ${open === i ? "text-sky-600" : "text-slate-800"}`}>
                      {f.q}
                    </span>
                    <span className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${open === i ? "bg-sky-100 text-sky-600" : "bg-slate-100 text-slate-400"}`}>
                      {open === i ? <Minus className="w-3.5 h-3.5" strokeWidth={2.5} /> : <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    </span>
                  </button>

                  <div className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-48" : "max-h-0"}`}>
                    <div className="px-5 pb-5">
                      <div className="w-full h-px bg-slate-100 mb-4" />
                      <p className="text-slate-600 text-[14px] font-body leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Lara sticky sidebar */}
          <AnimatedSection delay={150} className="lg:sticky lg:top-28">
            <div className="persos-gradient-border">
              <div className="persos-gradient-border-overlay" />
              <div className="persos-gradient-border-inner !p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative shrink-0">
                    <img src={imgSrc(laraImg)} alt="Lara" className="w-14 h-14 rounded-2xl object-cover" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-white" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-[15px] text-slate-900">Lara</p>
                    <p className="text-slate-400 text-[12px] font-body">Recruiting-Beraterin · Online</p>
                  </div>
                </div>

                <p className="text-slate-600 text-[13px] font-body leading-relaxed mb-4">
                  Noch Fragen? Lara kennt Berlin, kennt die Einrichtungen – und kennt die Antwort auf das was dich wirklich bewegt.
                </p>

                <div className="space-y-2 mb-5">
                  {["Kostenlos & unverbindlich", "Antwort innerhalb von 24h", "100% vertraulich"].map(t => (
                    <div key={t} className="flex items-center gap-2 text-[13px] text-slate-500 font-body">
                      <span className="text-emerald-500 font-bold text-sm">✓</span> {t}
                    </div>
                  ))}
                </div>

                <a href="/pflegekraefte#bewerbung"
                  className="block w-full h-[46px] rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white text-[14px] font-heading font-bold text-center flex items-center justify-center transition-all duration-200 mb-3">
                  Gespräch buchen
                </a>
                <a href="tel:+4930208475040"
                  className="block w-full h-[42px] rounded-xl border border-slate-200 hover:border-sky-300 text-slate-500 hover:text-sky-600 text-[13px] font-heading font-semibold text-center flex items-center justify-center gap-1.5 transition-all duration-200">
                  📞 +49 30 208 475 040
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default BerlinFAQ;
