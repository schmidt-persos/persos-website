import { ChevronDown } from "lucide-react";
import { LOHN, TARIF_QUELLE, summe, eur2, sternAbsaetze, rechenweg, rechnungDaten, nettoProStunde, ART_TEXT, UMRECHNUNGSFAKTOR, RECHNUNG_UNTERTITEL, GESAMT_TITEL, gesamtFormel, type Lohngruppe, type Lohnzeile } from "@/data/lohnbausteine";
import { ZUSCHLAEGE_ABSAETZE, ZUSCHLAEGE_TEXT, MEHR_TITEL, MEHR_TEXT, EINKOMMEN_TITEL, EINKOMMEN_TEXT } from "@/data/pflegefachkraft-stern";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import { Einordnung, zahlStern } from "@/components/shared/LohnZeile";
import "./verguetung-abschnitt.css";

// Goldene Regel (Owner 19.10.2026): Wo ein Hoechstwert mit Sternchen steht, steht auf derselben Seite seine
// Zusammensetzung. Dieser Aufklapper ist die eine Darstellung dafuer (Stellen, Startseite, Berlin, /links, Quiz, Blog).
// Owner 20.10.2026 (Vorgabe GF 14.10.): erst nach dem Klick die Erklaerung (Sternchentext Text 19.10., Wort fuer Wort
// aus derselben Quelle wie das Hinweis-Fenster), dann die Zusammensetzung; der Zuschlaege-Satz steht darin genau einmal.
// Wortlaut der Fachkraft-Gruppen = Text 16.10.2026 („Homepage: Verguetung transparent erklaert“, Beispiel 2), seit
// 19.10.2026 mit „zusaetzlicher Netto-Vorteil“ statt der alten Woerter und der Rechnung Schritt fuer Schritt (Text 19.10.,
// Punkt 3: brutto ausgezahlt · netto ausgezahlt · nur gerechnet). Die Betraege kommen aus dem Sheet.
// Natives <details>: ohne JavaScript bedienbar, der Text steht im HTML (Google indexiert ihn, Chrome/Firefox klappen ihn bei
// einem Sprung auf eine Textstelle selbst auf). Die data-lb-*-Werte an der Rechnung liest scripts/gate-lohn-alle-seiten.mjs.

const eur = (n: number) => `${eur2(n)} €`;

/** Absatz des Sternchentexts bzw. des Zuschlaege-Texts (Owner 28.10.2026: „Zusätzliche Leistungen – on top!“ + „Wichtig:“). */
function Absatz({ a, className = "mt-2" }: { a: { art: string; text: string }; className?: string }) {
  if (a.art === "beispiel") return <p className={className}><em>{a.text}</em></p>;
  if (a.art === "ueberschrift") return <p className={`${className} font-semibold text-slate-900`}>{a.text}</p>;
  if (a.art === "wichtig") return <p className={className}><strong className="text-slate-900">Wichtig:</strong> {a.text}</p>;
  return <p className={className}>{a.text}</p>;
}
const ART_FARBE = { brutto: "bg-sky-100 text-sky-800", netto: "bg-emerald-100 text-emerald-800", rechenwert: "bg-amber-100 text-amber-900" } as const;

const istHelfer = (z: Lohnzeile) => z.qualifikationArt === "zulage";

function Punkt({ nr, titel, betrag, zusatz, children }: { nr: number; titel: string; betrag: string; zusatz?: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3.5">
      <span aria-hidden="true" className="grid h-7 w-7 flex-none place-items-center rounded-[9px] bg-slate-700 text-[13px] font-bold text-white">{nr}</span>
      <div className="grid min-w-0 flex-1 gap-1.5">
        <p className="grid gap-0.5 md:grid-cols-[1fr_auto] md:items-baseline md:gap-4">
          <strong className="font-heading text-[16px] text-slate-900">{titel}</strong>
          <span className="font-bold tabular-nums text-slate-900 md:text-right">
            <span className="whitespace-nowrap">{betrag}</span>
            {zusatz && <span className="block text-[13px] font-normal text-slate-600">{zusatz}</span>}
          </span>
        </p>
        {children}
      </div>
    </li>
  );
}

function Rechnung({ gruppe, z }: { gruppe: Lohngruppe; z: Lohnzeile }) {
  const s = summe(z);
  const helfer = istHelfer(z);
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
              {r.art && <span className={`ml-1 inline-block whitespace-nowrap rounded-full px-2 py-px text-[11px] font-semibold ${ART_FARBE[r.art]}`}>{ART_TEXT[r.art]}</span>}
              {r.unterzeile && <span className="block text-[12px] font-normal text-slate-500">{r.unterzeile}</span>}
            </th>
            <td className={`whitespace-nowrap border-b border-slate-200 py-2 pl-3 text-right align-top tabular-nums ${r.zwischensumme ? "font-semibold text-slate-900" : ""}`}>{r.wertText ?? `${eur2(r.wert)}\u00a0€`}</td>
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
                {/* Owner 28.10.2026 (Foto 4): Schlusszeile wortgleich. */}
                {GESAMT_TITEL}
                <span className="block text-[12px] font-normal text-slate-500">{gesamtFormel(z)}</span>
              </>
            )}
          </th>
          <td className="whitespace-nowrap border-t-2 border-slate-400 py-2 pl-3 text-right align-top font-bold tabular-nums text-slate-900">
            {eur2(s)}&nbsp;€{helfer ? zahlStern(z) && <PayAsterisk variante={zahlStern(z)!} /> : " / Std."}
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
          // Owner 26.10.2026 (4-Augen): „(außertariflich)“ direkt neben 28,50 € las sich wie der Aufschlag; der Betrag ist Tarif + Aufschlag.
          <Punkt nr={nrStart + 1} titel="Vergütung nach Qualifikation und Berufserfahrung" betrag={`Bis zu ${eur(z.qualifikation)} brutto pro Stunde`} zusatz="(Tariflohn + außertariflicher Lohn)">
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
      {/* Owner 26.10.2026 (4-Augen): weder die Regel hinter dem Netto-Vorteil noch die Herkunft der 1,75 € stehen auf der Seite
          (Mitbewerber); sichtbar bleibt 1,75 € × 2. Die Saetze sind die vorhandenen, gekuerzt. */}
      <Punkt nr={nr} titel="Zusätzlicher Netto-Vorteil" betrag={`Bis zu ${eur(nettoProStunde(z))} netto pro Stunde`}>
        <p>Den Netto-Vorteil gibt es nur, wenn bestimmte Bedingungen erfüllt sind. Ob und in welcher Höhe er entsteht, hängt vom konkreten Einsatz ab.</p>
        <p>Um ihn mit regulärem Bruttolohn vergleichbar zu machen, rechnen wir ihn mit dem Faktor {UMRECHNUNGSFAKTOR} in einen rechnerischen Bruttovergleichswert von bis zu {eur(v.vergleichBisZu)} pro Stunde um. Dieser Wert ist keine zusätzliche reguläre Bruttovergütung und kein garantierter Stundenanspruch.</p>
      </Punkt>
    </ol>
  );
}

/**
 * Lohnbausteine einer oder mehrerer Berufsgruppen.
 * @param gruppen    Sheet-Zeilen (src/data/lohnbausteine.ts), Reihenfolge = Anzeige
 * @param namen      Anzeigename je Gruppe auf Uebersichtsseiten, z. B. { ks: "Fachweiterbildung" }
 * @param bezug      kleine Zeile ueber dem offenen Teil: wofuer der Wert gilt (z. B. „Höchster Wert: OTA, ATA (Funktionsdienst)“)
 * @param hinweis    Satz am Ende des offenen Teils (Stellen: Beschaeftigungsverhaeltnis)
 * @param angehaengt im Kasten unter einer Zahl-Zeile (VerguetungAbschnitt „zahl“): ohne eigenen Rahmen
 * @param zahlZeile  Hoechstwert mit Einordnung unter der Bezugszeile (Berlin-Reiter: die Zahl steht nur beim aktiven Reiter
 *                   darueber; so steht jeder Wert einmal im HTML)
 */
export default function LohnbausteineAufklapper({
  gruppen,
  namen,
  bezug,
  hinweis,
  angehaengt,
  zahlZeile,
  id,
}: {
  gruppen: Lohngruppe[];
  namen?: Partial<Record<Lohngruppe, string>>;
  bezug?: string;
  hinweis?: string;
  angehaengt?: boolean;
  zahlZeile?: boolean;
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
  // Erklaerung = Sternchentext der Fachkraefte (Text 19.10.2026). Helfer-Werte bekommen keinen eigenen Kasten: „16,08 € Tarif
  // plus bis zu 4,12 € Zulage“ steht wortgleich als Punkt 1 + 2 darunter (das Sternchen-Fenster an 20,20 €* zeigt ihn weiter).
  const [erklaerungTitel, ...erklaerung] = mitVma ? sternAbsaetze(mitVma) : [];
  const zuschlaegeErklaert = erklaerung.some((a) => a.text === ZUSCHLAEGE_TEXT);

  return (
    <>
    <details
      id={id}
      className={`lb-auf group scroll-mt-24 bg-white text-left ${angehaengt ? "border-t border-slate-200" : "max-w-[880px] rounded-[20px] border border-slate-200 shadow-[0_1px_2px_rgba(15,23,42,.05)] hover:border-slate-400"}`}
    >
      <summary className={`flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-x-4 px-5 py-3.5 font-heading text-slate-900 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-500 md:px-8 [&::-webkit-details-marker]:hidden ${angehaengt ? "" : "rounded-[20px]"}`}>
        {/* Wortlaut der GF-Vorlage 16.10.2026 („Link/Button: Mehr zur Vergütung – die Lohnbausteine“); die Zahl steht darueber. */}
        <span className="text-[16px] font-bold">
          <span className="group-open:hidden">Mehr zur Vergütung – die Lohnbausteine</span>
          <span className="hidden group-open:inline">Weniger anzeigen</span>
        </span>
        <ChevronDown aria-hidden="true" className="h-5 w-5 flex-none text-slate-500 transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none" />
      </summary>

      <div className="lb-inhalt px-5 pb-6 pt-1 text-[15px] leading-relaxed text-slate-700 md:px-8 md:pb-8">
        {bezug && <p className="text-[13px] font-semibold text-slate-500">{bezug}</p>}
        {zahlZeile && einzeln && (
          <p className="mt-1 font-heading text-[16px] text-slate-900">
            Bis zu <strong>{eurKurz(erste.hoechstwert)}</strong>
            {zahlStern(erste) && <PayAsterisk variante={zahlStern(erste)!} />} <Einordnung z={erste} />
          </p>
        )}

        {erklaerungTitel && (
          <div className={`rounded-2xl bg-slate-50 px-4 py-4 text-[14px] leading-relaxed md:px-5 ${bezug ? "mt-3" : ""}`}>
            <h3 className="font-heading text-[16px] font-bold text-slate-900"><span aria-hidden="true">*</span>{erklaerungTitel.text}</h3>
            {erklaerung.map((a) => <Absatz key={a.text} a={a} />)}
          </div>
        )}

        <h3 className={`font-heading text-[20px] font-extrabold tracking-[-0.01em] text-slate-900 ${erklaerungTitel || bezug ? "mt-6" : ""}`}>{titel}</h3>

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
        {mitVma && <p className="text-[13px] text-slate-500">{RECHNUNG_UNTERTITEL}</p>}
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
            : `Die tatsächliche Vergütung kann abweichen. ${einzeln ? `Der Wert von ${eur2(erste.hoechstwert)} €/h ist` : "Die Werte sind"} weder ein garantierter Bruttostundenlohn noch eine Garantie, dass dieser Betrag bei jeder geleisteten Stunde erreicht wird.`}
        </p>
        {/* Helfer (kein grauer Kasten): der Zuschlaege-Text steht hier, genau einmal (Owner 28.10.2026). */}
        {!zuschlaegeErklaert && ZUSCHLAEGE_ABSAETZE.map((a) => <Absatz key={a.text} a={a} className="mt-2 text-[14px]" />)}
        {/* Owner 26.10.2026: „Und es kommt noch mehr dazu:“ ersetzt „Weitere Benefits“ der Fachkraefte (ohne 50-€-Betrag). */}
        {mitVma && (
          <>
            <h4 className="mt-6 font-heading text-[16px] font-bold text-slate-900">{MEHR_TITEL}</h4>
            <p className="mt-2 text-[14px]">{MEHR_TEXT}</p>
          </>
        )}
        {liste.some(([, z]) => istHelfer(z)) && (
          <p className="mt-4 text-[14px]">
            <strong className="text-slate-900">Weitere Benefits{alleHelfer ? "" : " (Pflegehilfe)"}:</strong>{" "}
            Ein ÖPNV-Zuschuss ist abhängig von der individuellen Vereinbarung möglich. Er ist in diesem Wert nicht eingerechnet.
          </p>
        )}
        {/* Owner 26.10.2026: Abschluss jedes Aufklappers. */}
        <div className="mt-6 border-t border-slate-200 pt-5">
          <h4 className="font-heading text-[16px] font-bold text-slate-900">{EINKOMMEN_TITEL}</h4>
          <p className="mt-2 text-[14px]">{EINKOMMEN_TEXT}</p>
        </div>
        {hinweis && <p className="mt-4 text-[13px] text-slate-500">{hinweis}</p>}
      </div>
    </details>
    {/* #lohnbausteine in der Adresse oeffnet den Aufklapper (Sprung aus Anzeige, Suche oder Link), wie auf der Seite
        Pflegefachkraft. Inline, damit es auch vor dem Laden der Insel greift. */}
    {id && (
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){function o(){if(location.hash!=="#${id}")return;var d=document.getElementById("${id}");if(d&&!d.open){d.open=true;d.scrollIntoView({block:"start"});}}o();addEventListener("hashchange",o);document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href="#${id}"]');if(!a)return;var d=document.getElementById("${id}");if(!d)return;e.preventDefault();d.open=true;if(location.hash!=="#${id}")history.pushState(null,"","#${id}");d.scrollIntoView({block:"start"});});})();`,
        }}
      />
    )}
    </>
  );
}

const eurKurz = (n: number) => (Number.isInteger(n) ? `${n.toLocaleString("de-DE")} €` : eur(n));
