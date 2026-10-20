import { LOHN, type Lohngruppe } from "@/data/lohnbausteine";
import LohnZeile from "@/components/shared/LohnZeile";
import LohnbausteineAufklapper from "@/components/shared/LohnbausteineAufklapper";
import "./verguetung-abschnitt.css";

// Owner 20.10.2026 (Vorgabe GF 14.10. + 16.10.): oben die Summe, darunter EIN Knopf „Mehr zur Vergütung – die Lohnbausteine“,
// erst nach dem Klick Erklaerung (Sternchentext) und Zusammensetzung. Kein offener Block daneben — die alte Fassung mit Karte,
// offenem Sternchentext und Saeule ① ② ③ ist gesichert (Markierung lohn-runde3-block,
// ~/dev/persos-ideen/bau/lohn-alle-seiten/sicherung-runde3-block/).
// „knopf“: die Zahl steht direkt darueber (Hero, Reiter, Karte) → nur der Knopf.
// „zahl“: keine Zahl darueber (Blog) → schmale Zahl-Zeile, der Knopf haengt darunter im selben Kasten.

export interface VerguetungAbschnittProps {
  /** Erste Gruppe traegt die Zahl-Zeile; der Aufklapper zeigt alle (z. B. /links: GKP, AP, Helfer). */
  gruppen: Lohngruppe[];
  /** Wofuer der Wert gilt, z. B. „Vergütung Altenpfleger/in (m/w/d)“ — Zahl-Zeile („zahl“) bzw. kleine Zeile im Aufklapper. */
  karteKlein: string;
  variante?: "knopf" | "zahl";
  /** Anzeigenamen im Aufklapper bei mehreren Gruppen. */
  namen?: Partial<Record<Lohngruppe, string>>;
  /** Satz am Ende des offenen Teils (Stellen: Beschaeftigungsverhaeltnis). */
  hinweis?: string;
  /** Reiter (Berlin): die Zahl steht nur beim aktiven Reiter darueber — im Aufklapper jedes Reiters steht sein Wert,
   *  damit jeder Hoechstwert im HTML steht (Google, Preissperre). */
  zahlImAufklapper?: boolean;
  /** Nur der erste Abschnitt einer Seite traegt id="verguetung" (Anker, Pruefer) und #lohnbausteine. */
  id?: string;
}

export default function VerguetungAbschnitt({ gruppen, karteKlein, variante = "knopf", namen, hinweis, zahlImAufklapper, id }: VerguetungAbschnittProps) {
  if (!LOHN[gruppen[0]]) return null;
  const zahl = variante === "zahl";
  const aufklapper = (
    <LohnbausteineAufklapper
      gruppen={gruppen}
      namen={namen}
      bezug={zahl ? undefined : karteKlein}
      hinweis={hinweis}
      angehaengt={zahl}
      zahlZeile={zahlImAufklapper}
      id={id ? "lohnbausteine" : undefined}
    />
  );

  return (
    <div id={id} className={`va va--${variante}`}>
      {zahl ? (
        <div className="va__kasten">
          <div className="va__zahl">
            <p className="va__klein">{karteKlein}</p>
            <LohnZeile gruppe={gruppen[0]} className="va__zeile" betragClassName="va__betrag" />
          </div>
          {aufklapper}
        </div>
      ) : (
        aufklapper
      )}
    </div>
  );
}
