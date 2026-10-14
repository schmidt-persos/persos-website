import SectionLabel from "@/components/ui/SectionLabel";
import GradientButton from "@/components/ui/GradientButton";
import { ChevronDown } from "lucide-react";
import { HOECHSTWERT, TATSAECHLICH, BESTANDTEILE, VMA_JE_DIENST, GUTSCHEIN_MONAT, euro } from "@/data/gehaelter";

// Ziel des Sternchens im Hero und hier. Wortlaut der Texte: Abstimmung mit dem Team 14.10.2026.
export const FUSSNOTE_ID = "verguetung-fussnote";

// Springt zum bestehenden Bewerbungsformular der Seite (id "stelle-bewerbung" in JobDetailPage).
const scrollZumFormular = () => {
  document.getElementById("stelle-bewerbung")?.scrollIntoView({ behavior: "smooth" });
};

const FUSSNOTE =
  "Der rechnerische Bruttovergleichswert setzt sich aus dem tatsächlichen Bruttostundenlohn und dem modellhaft berechneten Bruttoäquivalent zusätzlicher Vergütungsbestandteile zusammen. Für steuerbegünstigte Zusatzleistungen wird in der dargestellten Modellrechnung ein Umrechnungsfaktor von 2 angesetzt. Grundlage ist eine beispielhafte Brutto-Netto-Modellrechnung für eine Musterperson mit Steuerklasse I, ohne Kinder und mit gesetzlicher Sozialversicherung (Berechnungsstand 2026). Der Wert ist kein tatsächlich ausgezahlter Bruttolohn; die individuellen Nettoeffekte können abweichen.";

const BEISPIEL =
  "Beispiel zur Berechnung des rechnerischen Bruttovergleichswerts: Bei einer angenommenen Dienstzeit von 7,8 Stunden ergibt eine Verpflegungspauschale (VMA) von 14,00 € pro Tag einen zusätzlichen Vorteil von 14,00 € ÷ 7,8 Stunden = rund 1,79 € pro Stunde. Um diesen Netto-Vorteil mit regulärem Arbeitslohn zu erzielen, müsste ein Arbeitnehmer im zugrunde gelegten Modell rechnerisch rund 3,59 € brutto pro Stunde verdienen. Nach Abzug von Lohnsteuer, Solidaritätszuschlag (soweit anfallend) und Sozialversicherungsbeiträgen verblieben davon modellhaft rund 1,79 € netto. Daher wird der Netto-Vorteil in dieser Modellrechnung mit dem Faktor 2 in einen rechnerischen Bruttovergleichswert umgerechnet. Die Umrechnung beruht auf einer vereinfachten Modellannahme für eine Musterperson (Steuerklasse I, kinderlos, gesetzlich sozialversichert; Berechnungsstand 2026). Die tatsächlichen Abzüge und Nettoeffekte hängen von den individuellen Verhältnissen ab. Der rechnerische Bruttovergleichswert ist kein tatsächlich ausgezahlter Bruttolohn.";

const VerguetungBlock = ({ slug, beruf }: { slug: string; beruf: string }) => {
  const h = HOECHSTWERT[slug];
  if (!h) return null;
  const tatsaechlich = TATSAECHLICH[slug];
  const teile = BESTANDTEILE[slug];
  const zeilen: Array<[string, string]> = [
    ...(teile ? ([["Tariflicher Bruttostundenlohn", `${euro(teile.tarif)} brutto`], ["Außertariflicher Bruttostundenlohn", `${euro(teile.aussertariflich)} brutto`]] as Array<[string, string]>) : []),
    ["Verpflegungspauschale (VMA)", `${euro(VMA_JE_DIENST)} je Dienst netto (steuer- und sozialabgabenbefreit)`],
    ["Gutschein bzw. BVG-Zuschuss", `${euro(GUTSCHEIN_MONAT)} im Monat (steuer- und sozialabgabenbefreit)`],
  ];

  return (
    <section className="py-12 md:py-16" aria-labelledby="verguetung-titel">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="persos-gradient-border">
            <div className="persos-gradient-border-overlay" />
            <div className="persos-gradient-border-inner p-6 md:p-10 text-center">
              <SectionLabel>Deine Vergütung</SectionLabel>
              <p id="verguetung-titel" className="font-heading font-bold text-4xl md:text-6xl leading-tight text-slate-900">
                Bis zu {euro(h.wert)}
                {h.stern && (
                  <a href={`#${FUSSNOTE_ID}`} className="align-super text-[0.4em] font-medium text-slate-500 hover:text-slate-700 no-underline ml-0.5" aria-label="Hinweis zum rechnerischen Bruttovergleichswert">*</a>
                )}
              </p>
              <p className="mt-2 font-heading font-semibold text-slate-700 text-[15px] md:text-lg">
                {h.stern ? "Rechnerischer Bruttovergleichswert pro Stunde" : "Bruttostundenlohn"}
                {h.zusatz ? ` · ${h.zusatz}` : ""}
              </p>
              <p className="mt-1 text-slate-600">Für {beruf} in Berlin</p>
              <div className="mt-6 flex justify-center">
                <GradientButton variant="accent" onClick={scrollZumFormular}>Jetzt bewerben</GradientButton>
              </div>

              <details className="group mt-8 text-left border-t border-slate-200 pt-5">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 font-heading font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span>Wie setzt sich unsere Vergütung zusammen?</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1 text-[13px] font-semibold text-slate-700">
                    Mehr zur Vergütung
                    <ChevronDown className="w-4 h-4 shrink-0 text-slate-500 transition-transform motion-reduce:transition-none group-open:rotate-180" aria-hidden="true" />
                  </span>
                </summary>
                <div className="mt-4 space-y-4 text-[15px] text-slate-600 leading-relaxed">
                  {tatsaechlich && (
                    <p>
                      Der tatsächliche Bruttostundenlohn kann bei entsprechender Qualifikation, Berufserfahrung, Zusatzqualifikation und Einsatzbereich bis zu {euro(tatsaechlich)} pro Stunde betragen. Zusätzlich können steuerfreie bzw. steuerbegünstigte Leistungen und weitere Vergütungsbestandteile hinzukommen.
                    </p>
                  )}
                  <dl className="rounded-xl bg-slate-50 p-4 space-y-2">
                    {zeilen.map(([label, wert]) => (
                      <div key={label} className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <dt className="font-heading font-semibold text-slate-800">{label}</dt>
                        <dd className="sm:text-right">{wert}</dd>
                      </div>
                    ))}
                  </dl>
                  {h.stern && <p className="text-[13px] text-slate-600">{BEISPIEL}</p>}
                  <p className="text-[13px] text-slate-700">
                    <strong>WICHTIG:</strong> Nacht-, Sonntags- und Feiertagszuschläge sind in diesem Vergleichswert nicht enthalten und werden bei Vorliegen der jeweiligen Voraussetzungen zusätzlich vergütet.
                  </p>
                </div>
              </details>

              {h.stern && (
                <p id={FUSSNOTE_ID} className="mt-6 text-left text-[12px] md:text-[13px] text-slate-600 leading-relaxed scroll-mt-24">
                  * {FUSSNOTE}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerguetungBlock;
