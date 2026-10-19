import { ChevronDown } from "lucide-react";
import { LOHN, TARIF_QUELLE, summe, eur2, sternVariante, rechenweg, rechnungDaten, nettoProStunde, ART_TEXT, NETTO_STUNDEN_PRO_TAG, UMRECHNUNGSFAKTOR, type Lohngruppe, type Lohnzeile } from "@/data/lohnbausteine";
import { FREIGABE, ZUSCHLAEGE_NICHT_ENTHALTEN } from "@/data/pflegefachkraft-stern";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import { Einordnung, zahlStern } from "@/components/shared/LohnZeile";

// Goldene Regel (Owner 19.10.2026): Wo ein Hoechstwert mit Sternchen steht, steht auf derselben Seite seine
// Zusammensetzung. Dieser Aufklapper ist die eine Darstellung dafuer (Stellen, Startseite, Berlin, /links, Quiz, Blog).
// Wortlaut der Fachkraft-Gruppen = Text 16.10.2026 („Homepage: Verguetung transparent erklaert“, Beispiel 2), seit
// 19.10.2026 mit „zusaetzlicher Netto-Vorteil“ statt der alten Woerter und der Rechnung Schritt fuer Schritt (Text 19.10.,
// Punkt 3: brutto ausgezahlt · netto ausgezahlt · nur gerechnet). Die Betraege kommen aus dem Sheet. Natives <details>: ohne JavaScript bedienbar, der Text steht im HTML.
// Die data-lb-*-Werte an der Rechnung liest scripts/gate-lohn-alle-seiten.mjs.

const eur = (n: number) => `${eur2(n)} €`;
const eurTag = (n: number) => `${Number.isInteger(n) ? n.toLocaleString("de-DE") : eur2(n)} €`;
const ZUSCHLAEGE = ZUSCHLAEGE_NICHT_ENTHALTEN;
const ART_FARBE = { brutto: "bg-sky-100 text-sky-800", netto: "bg-emerald-100 text-emerald-800", rechenwert: "bg-amber-100 text-amber-900" } as const;

const istHelfer = (z: Lohnzeile) => z.qualifikationArt === "zulage";

function Punkt({ nr, titel, betrag, children }: { nr: number; titel: string; betrag: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3.5">
      <span aria-hidden="true" className="grid h-7 w-7 flex-none place-items-center rounded-[9px] bg-slate-700 text-[13px] font-bold text-white">{nr}</span>
      <div className="grid min-w-0 flex-1 gap-1.5">
        <p className="grid gap-0.5 md:grid-cols-[1fr_auto] md:items-baseline md:gap-4">
          <strong className="font-heading text-[16px] text-slate-900">{titel}</strong>
          <span className="whitespace-nowrap font-bold tabular-nums text-slate-900">{betrag}</span>
        </p>
        {children}
      </div>
    </li>
  );
}

function Rechnung({ gruppe, z }: { gruppe: Lohngruppe; z: Lohnzeile }) {
  const s = summe(z);
  const helfer = istHelfer(z);
  const v = sternVariante(z);
  return (
    <table className="mt-2.5 w-full border-collapse text-[14px]" {...rechnungDaten(gruppe, z)}>
      <thead>
        <tr>
          <th scope="col" className="border-b border-slate-200 py-2 text-left text-[12px] font-semibold uppercase tracking-[.04em] text-slate-500">Bestandteil · ausgezahlt als</th>
          <th scope="col" className="border-b border-slate-200 py-2 text-right text-[12px] font-semibold uppercase tracking-[.04em] text-slate-500">€ pro Stunde</th>
        </tr>
      </thead>
      <tbody>
        {rechenweg(z).flatMap((r) => [
          r.block ? (
            <tr key={`${r.block}-kopf`}>
              <th colSpan={2} scope="colgroup" className="bg-slate-50 px-2 py-1.5 text-left text-[12px] font-semibold uppercase tracking-[.04em] text-slate-600">{r.block}</th>
            </tr>
          ) : null,
          <tr key={r.text}>
            <th scope="row" className={`border-b border-slate-200 py-2 pr-2 text-left align-top ${r.zwischensumme ? "font-semibold text-slate-900" : "font-normal"}`}>
              {r.text}{" "}
              <span className={`ml-1 inline-block whitespace-nowrap rounded-full px-2 py-px text-[11px] font-semibold ${ART_FARBE[r.art]}`}>{ART_TEXT[r.art]}</span>
            </th>
            <td className={`whitespace-nowrap border-b border-slate-200 py-2 pl-3 text-right align-top tabular-nums ${r.zwischensumme ? "font-semibold text-slate-900" : ""}`}>{eur2(r.wert)}&nbsp;€</td>
          </tr>,
        ])}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" className="border-t-2 border-slate-400 py-2 text-left font-bold text-slate-900">
            {helfer ? (
              <>= mögliche Bruttovergütung pro Stunde</>
            ) : (
              <>
                = rechnerischer Bruttovergleichswert{v && <PayAsterisk variante={v} />}
                <span className="block text-[12px] font-normal text-slate-500">{eur2(z.qualifikation)} € + {eur2(z.vma!.vergleichBisZu)} €</span>
              </>
            )}
          </th>
          <td className="whitespace-nowrap border-t-2 border-slate-400 py-2 pl-3 text-right align-top font-bold tabular-nums text-slate-900">
            {eur2(s)}&nbsp;€{helfer && zahlStern(z) && <PayAsterisk variante={zahlStern(z)!} />}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

function Bausteine({ z, nrStart }: { z: Lohnzeile; nrStart: number }) {
  return (
    <>
      <ol className="mt-4 grid gap-[18px]" start={nrStart}>
        <Punkt nr={nrStart} titel="Tarifliche Grundvergütung" betrag={`${eur(z.tarif)} brutto pro Stunde`}>
          <p>Grundlage ist die GVP-Entgeltgruppe {z.tarifEG}.</p>
          <p className="text-[13px]">
            <a href={TARIF_QUELLE.href} target="_blank" rel="noopener" className="text-sky-700 underline underline-offset-2">
              Quelle: GVP-Entgelttabellen (Stand: {TARIF_QUELLE.stand})
            </a>
          </p>
        </Punkt>
        {istHelfer(z) ? (
          <Punkt nr={nrStart + 1} titel="Zulage nach Qualifikation und Berufserfahrung (außertariflich)" betrag={`Bis zu ${eur(z.qualifikation)} brutto pro Stunde`}>
            <p>Abhängig von Qualifikation, einschlägiger Berufserfahrung und individueller Vergütungsvereinbarung kommt eine Zulage von bis zu {eur(z.qualifikation)} pro Stunde zum Tariflohn hinzu.</p>
          </Punkt>
        ) : (
          <Punkt nr={nrStart + 1} titel="Vergütung nach Qualifikation und Berufserfahrung (außertariflich)" betrag={`Bis zu ${eur(z.qualifikation)} brutto pro Stunde`}>
            <p>Abhängig von Qualifikation, einschlägiger Berufserfahrung und individueller Vergütungsvereinbarung ist eine höhere reguläre Bruttovergütung möglich. Die {eur(z.qualifikation)} stellen die mögliche Gesamtvergütung dar und kommen nicht zusätzlich zum Tariflohn hinzu.</p>
          </Punkt>
        )}
      </ol>
    </>
  );
}

function NettoVorteilPunkt({ nr, z }: { nr: number; z: Lohnzeile }) {
  const v = z.vma!;
  return (
    <ol className="mt-5 grid gap-[18px]" start={nr}>
      {/* Owner 16.10.: Bedingungen ausformulieren, ohne Annahmen. Die 8 Stunden sind Gesetzestext (§ 9 Abs. 4a Satz 3 Nr. 3 EStG).
          Text 19.10.2026: die Woerter Verpflegungsmehraufwand/VMA/Pauschale stehen nicht auf der Seite. */}
      <Punkt nr={nr} titel="Zusätzlicher Netto-Vorteil" betrag={`Bis zu ${eur(nettoProStunde(z))} netto pro Stunde`}>
        <p>Den Netto-Vorteil gibt es nur, wenn bestimmte Bedingungen erfüllt sind, zum Beispiel eine beruflich veranlasste Tätigkeit außerhalb der Wohnung und der ersten Tätigkeitsstätte mit einer Abwesenheit von mehr als 8 Stunden am Tag{FREIGABE.PARAGRAF ? " (§ 9 Abs. 4a EStG)" : ""}.</p>
        <p>Er beträgt bis zu {eur(v.tagBisZu)} netto pro Arbeitstag, bei einem {NETTO_STUNDEN_PRO_TAG}-Stunden-Dienst also bis zu {eur(nettoProStunde(z))} netto pro Stunde. Ob und in welcher Höhe er entsteht, hängt vom konkreten Einsatz ab.</p>
        <p>Um ihn mit regulärem Bruttolohn vergleichbar zu machen, rechnen wir ihn mit dem Faktor {UMRECHNUNGSFAKTOR} in einen rechnerischen Bruttovergleichswert von bis zu {eur(v.vergleichBisZu)} pro Stunde um. Dieser Wert ist keine zusätzliche reguläre Bruttovergütung und kein garantierter Stundenanspruch.</p>
      </Punkt>
    </ol>
  );
}

/**
 * Lohnbausteine einer oder mehrerer Berufsgruppen.
 * @param gruppen Sheet-Zeilen (src/data/lohnbausteine.ts), Reihenfolge = Anzeige
 * @param namen   Anzeigename je Gruppe auf Uebersichtsseiten, z. B. { ks: "Fachweiterbildung" }
 */
export default function LohnbausteineAufklapper({
  gruppen,
  namen,
  id,
}: {
  gruppen: Lohngruppe[];
  namen?: Partial<Record<Lohngruppe, string>>;
  id?: string;
}) {
  const liste = gruppen.filter((g) => LOHN[g]).map((g) => [g, LOHN[g]] as const);
  if (!liste.length) return null;
  const einzeln = liste.length === 1;
  const [, erste] = liste[0];
  const mitVma = liste.find(([, z]) => z.vma)?.[1];
  const alleHelfer = liste.every(([, z]) => istHelfer(z));
  const alleMitVma = liste.every(([, z]) => z.vma);
  const titel = einzeln && alleHelfer ? "So setzt sich der Stundenlohn zusammen" : einzeln ? "So setzt sich der Vergleichswert zusammen" : "So setzen sich die Werte zusammen";

  return (
    <details id={id} className="group rounded-[20px] border border-slate-200 bg-white text-left shadow-[0_1px_2px_rgba(15,23,42,.05)] hover:border-slate-400">
      <summary className="flex min-h-[56px] cursor-pointer list-none flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[20px] px-5 py-3.5 font-heading text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 [&::-webkit-details-marker]:hidden">
        {/* Wie auf der Seite Pflegefachkraft: der Knopf nennt keine Zahl, die Zahl steht mit Einordnung in der Karte darueber. */}
        <span className="text-[16px] font-bold">
          <span className="group-open:hidden">Mehr zur Vergütung – die Lohnbausteine</span>
          <span className="hidden group-open:inline">Weniger anzeigen</span>
        </span>
        <ChevronDown aria-hidden="true" className="h-5 w-5 flex-none text-slate-500 transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
      </summary>

      <div className="max-w-[760px] px-5 pb-6 pt-1 text-[15px] leading-relaxed text-slate-700 md:px-8 md:pb-8">
        <h3 className="font-heading text-[20px] font-extrabold tracking-[-0.01em] text-slate-900">{titel}</h3>

        {liste.map(([g, z]) => (
          <section key={g} className={einzeln ? "" : "mt-6 border-t border-slate-200 pt-5 first-of-type:border-t-0 first-of-type:pt-0"}>
            {!einzeln && (
              <>
                <h4 className="mt-4 font-heading text-[17px] font-bold text-slate-900">{namen?.[g] ?? z.bezeichnung}</h4>
                <p className="mt-1 text-[15px]">
                  Bis zu <strong className="text-slate-900">{eurKurz(z.hoechstwert)}</strong>
                  {zahlStern(z) && <PayAsterisk variante={zahlStern(z)!} />} <Einordnung z={z} />
                </p>
              </>
            )}
            <Bausteine z={z} nrStart={1} />
          </section>
        ))}

        {mitVma && !einzeln && (
          <h4 className="mt-6 border-t border-slate-200 pt-5 font-heading text-[17px] font-bold text-slate-900">
            Für {alleMitVma ? "alle Werte" : "die Fachkraft-Werte"} gilt zusätzlich
          </h4>
        )}
        {mitVma && <NettoVorteilPunkt nr={3} z={mitVma} />}

        {/* Erst alle Bausteine erklaert (1–3), dann die Rechnung, die mit ihnen rechnet — wie auf der Seite Pflegefachkraft. */}
        <h4 className="mt-6 font-heading text-[16px] font-bold text-slate-900">{einzeln ? "Rechenbeispiel" : "Rechenbeispiele"}</h4>
        {liste.map(([g, z]) => (
          <div key={g} className={einzeln ? "" : "mt-4"}>
            {!einzeln && <p className="text-[14px] font-semibold text-slate-900">{namen?.[g] ?? z.bezeichnung}</p>}
            <Rechnung gruppe={g} z={z} />
          </div>
        ))}

        <p className="mt-4 text-[14px]">
          <strong className="text-slate-900">Wichtig:</strong>{" "}
          {mitVma
            ? `Die tatsächliche Gesamtvergütung kann abweichen. Der Netto-Vorteil entsteht nur bei Vorliegen der gesetzlichen Voraussetzungen und abhängig vom jeweiligen Einsatz. ${einzeln ? `Der rechnerische Bruttovergleichswert von ${eur2(erste.hoechstwert)} €/h ist` : "Die rechnerischen Bruttovergleichswerte sind"} daher weder ein garantierter Bruttostundenlohn noch eine Garantie, dass dieser Betrag bei jeder geleisteten Stunde erreicht wird.`
            : `Die tatsächliche Vergütung kann abweichen. ${einzeln ? `Der Wert von ${eur2(erste.hoechstwert)} €/h ist` : "Die Werte sind"} weder ein garantierter Bruttostundenlohn noch eine Garantie, dass dieser Betrag bei jeder geleisteten Stunde erreicht wird.`}{" "}
          {ZUSCHLAEGE}
        </p>
        {mitVma && (
          <p className="mt-4 text-[14px]">
            <strong className="text-slate-900">Weitere Benefits{alleHelfer ? "" : liste.some(([, z]) => istHelfer(z)) ? " (Fachkräfte)" : ""}:</strong>{" "}
            ÖPNV-Zuschüsse, Fahrtkostenzuschüsse oder Gutscheine bis zu {eurTag(typeof mitVma.oepnv === "object" ? mitVma.oepnv.euroMonat : 0)} im Monat können abhängig von der individuellen Vereinbarung und den jeweils geltenden Voraussetzungen zusätzlich gewährt werden. Sie sind in diesem Vergleichswert nicht eingerechnet.
          </p>
        )}
        {liste.some(([, z]) => istHelfer(z)) && (
          <p className="mt-4 text-[14px]">
            <strong className="text-slate-900">Weitere Benefits{alleHelfer ? "" : " (Pflegehilfe)"}:</strong>{" "}
            Ein ÖPNV-Zuschuss ist abhängig von der individuellen Vereinbarung möglich. Er ist in diesem Wert nicht eingerechnet.
          </p>
        )}
      </div>
    </details>
  );
}

const eurKurz = (n: number) => (Number.isInteger(n) ? `${n.toLocaleString("de-DE")} €` : eur(n));
