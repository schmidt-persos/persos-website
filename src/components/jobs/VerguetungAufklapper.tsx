import { ChevronDown } from "lucide-react";
import { HOECHSTWERT, TATSAECHLICH, BESTANDTEILE, VMA_JE_DIENST, GUTSCHEIN_MONAT, KURZ_FUSSNOTE, euro } from "@/data/gehaelter";

// Vorgabe der Geschaeftsfuehrung (14.10.2026): Hoechstwert mit Sternchen steht im Hero; die ausfuehrliche
// Verguetung steht WEITER UNTEN in einem aufklappbaren Bereich — kein zweiter grosser Kasten mit derselben Zahl.
// Reihenfolge im Aufklapper: tariflich, aussertariflich, VMA netto, Gutschein/BVG, Erlaeuterung, Hinweis Zuschlaege.
// Kurzfassung sichtbar; der volle Wortlaut der Geschaeftsfuehrung steht unveraendert in „Ausfuehrliche Erlaeuterung".

/** Ziel des Sternchens im Hero. */
export const FUSSNOTE_ID = "verguetung-hinweis";

const KURZ_RECHNUNG = "So rechnen wir: 14,00 € ÷ 7,8 Stunden = 1,79 € netto pro Stunde × 2 = 3,59 € brutto pro Stunde.";

const LANG_BEISPIEL =
  "Beispiel zur Berechnung des rechnerischen Bruttovergleichswerts: Bei einer angenommenen Dienstzeit von 7,8 Stunden ergibt eine Verpflegungspauschale (VMA) von 14,00 € pro Tag einen zusätzlichen Vorteil von 14,00 € ÷ 7,8 Stunden = rund 1,79 € pro Stunde. Um diesen Netto-Vorteil mit regulärem Arbeitslohn zu erzielen, müsste ein Arbeitnehmer im zugrunde gelegten Modell rechnerisch rund 3,59 € brutto pro Stunde verdienen. Nach Abzug von Lohnsteuer, Solidaritätszuschlag (soweit anfallend) und Sozialversicherungsbeiträgen verblieben davon modellhaft rund 1,79 € netto. Daher wird der Netto-Vorteil in dieser Modellrechnung mit dem Faktor 2 in einen rechnerischen Bruttovergleichswert umgerechnet. Die Umrechnung beruht auf einer vereinfachten Modellannahme für eine Musterperson (Steuerklasse I, kinderlos, gesetzlich sozialversichert; Berechnungsstand 2026). Die tatsächlichen Abzüge und Nettoeffekte hängen von den individuellen Verhältnissen ab. Der rechnerische Bruttovergleichswert ist kein tatsächlich ausgezahlter Bruttolohn.";
const LANG_FUSSNOTE =
  "Der rechnerische Bruttovergleichswert setzt sich aus dem tatsächlichen Bruttostundenlohn und dem modellhaft berechneten Bruttoäquivalent zusätzlicher Vergütungsbestandteile zusammen. Für steuerbegünstigte Zusatzleistungen wird in der dargestellten Modellrechnung ein Umrechnungsfaktor von 2 angesetzt. Grundlage ist eine beispielhafte Brutto-Netto-Modellrechnung für eine Musterperson mit Steuerklasse I, ohne Kinder und mit gesetzlicher Sozialversicherung (Berechnungsstand 2026). Der Wert ist kein tatsächlich ausgezahlter Bruttolohn; die individuellen Nettoeffekte können abweichen.";

const VerguetungAufklapper = ({ slug }: { slug: string }) => {
  const h = HOECHSTWERT[slug];
  if (!h) return null;
  const tatsaechlich = TATSAECHLICH[slug];
  const teile = BESTANDTEILE[slug];
  const zeilen: Array<[string, string]> = [
    ...(teile ? ([["Tariflicher Bruttostundenlohn", euro(teile.tarif)], ["Außertariflicher Bruttostundenlohn", euro(teile.aussertariflich)]] as Array<[string, string]>) : []),
    ...(!teile && tatsaechlich ? ([["Tatsächlicher Bruttostundenlohn", `bis zu ${euro(tatsaechlich)}`]] as Array<[string, string]>) : []),
    ["Verpflegung (VMA)", `${euro(VMA_JE_DIENST)} je Dienst, netto`],
    ["Gutschein bzw. BVG-Zuschuss", `${euro(GUTSCHEIN_MONAT)} im Monat, netto`],
  ];

  return (
    <section className="py-10 md:py-14">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
          <details className="group">
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 font-heading font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
              <span className="text-[17px] md:text-lg">Wie setzt sich unsere Vergütung zusammen?</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1 text-[13px] font-semibold text-slate-700">
                Mehr zur Vergütung
                <ChevronDown className="w-4 h-4 shrink-0 text-slate-500 transition-transform motion-reduce:transition-none group-open:rotate-180" aria-hidden="true" />
              </span>
            </summary>
            <div className="mt-4 space-y-3 text-[15px] text-slate-700 leading-relaxed">
              <dl className="rounded-xl bg-slate-50 p-4 space-y-2">
                {zeilen.map(([label, wert]) => (
                  <div key={label} className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="font-heading font-semibold text-slate-800">{label}</dt>
                    <dd className="sm:text-right">{wert}</dd>
                  </div>
                ))}
              </dl>
              {h.stern && <p>{KURZ_RECHNUNG}</p>}
              <p>Zuschläge für Nacht, Sonntag und Feiertag kommen zusätzlich hinzu.</p>
              {h.stern && (
                <details className="group/lang">
                  <summary className="cursor-pointer list-none text-[14px] font-semibold text-slate-700 underline underline-offset-2 [&::-webkit-details-marker]:hidden">
                    Ausführliche Erläuterung
                  </summary>
                  <div className="mt-2 space-y-2 text-[13px] text-slate-600">
                    <p>{LANG_BEISPIEL}</p>
                    <p>{LANG_FUSSNOTE}</p>
                    <p><strong>WICHTIG:</strong> Nacht-, Sonntags- und Feiertagszuschläge sind in diesem Vergleichswert nicht enthalten und werden bei Vorliegen der jeweiligen Voraussetzungen zusätzlich vergütet.</p>
                  </div>
                </details>
              )}
            </div>
          </details>
          {h.stern && (
            <p id={FUSSNOTE_ID} className="mt-4 text-[12.5px] text-slate-600 leading-relaxed scroll-mt-24">* {KURZ_FUSSNOTE}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default VerguetungAufklapper;
