import { LOHN, SAEULE, sternAbsaetze, sternVariante, type Lohngruppe } from "@/data/lohnbausteine";
import { Einordnung, zahlStern } from "@/components/shared/LohnZeile";
import { euroKurz } from "@/data/gehaelter";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import LohnbausteineAufklapper from "@/components/shared/LohnbausteineAufklapper";
import "./verguetung-abschnitt.css";

// „Dein Einkommen · So setzt sich deine Verguetung zusammen.“ — das Muster der Seite Pflegefachkraft (PfkVerguetung.astro,
// Owner 16.10.2026) fuer jede Seite mit Hoechstsatz (Owner 19.10.2026: „das Prinzip gilt fuer jede Seite …, auf den anderen
// Seiten vielleicht nicht ganz so dick“). Links die Karte mit Zahl, Einordnung und SICHTBAREM Sternchentext, rechts die Saeule
// (nur „gross“), darunter der Aufklapper mit allen Betraegen. Alle Werte aus src/data/lohnbausteine.ts (Sheet 18.10.2026).
// Kein „Dein Paket“: die Stellen- und Uebersichtsseiten haben ihre eigenen Vorteile.

export interface VerguetungAbschnittProps {
  /** Erste Gruppe traegt die Karte; der Aufklapper zeigt alle (z. B. Quiz-Option „GKP / Pflegefachmann/-frau“). */
  gruppen: Lohngruppe[];
  /** Kleine Zeile oben in der Karte, z. B. „Vergütung Altenpfleger/in (m/w/d)“. */
  karteKlein: string;
  groesse: "gross" | "kompakt";
  /** Anzeigenamen im Aufklapper bei mehreren Gruppen. */
  namen?: Partial<Record<Lohngruppe, string>>;
  /** Abweichende Ueberschrift, z. B. Startseite „So setzt sich der Höchstwert zusammen.“ */
  ueberschrift?: string;
  /** Zusatzsatz klein unter dem Sternchentext (Stellen: Beschaeftigungsverhaeltnis). */
  hinweis?: string;
  /** Auf dunklem Grund (Quiz): helle Ueberschrift. */
  dunkel?: boolean;
  /** Nur der erste Abschnitt einer Seite traegt id="verguetung" (Anker, Pruefer). */
  id?: string;
}

export default function VerguetungAbschnitt({ gruppen, karteKlein, groesse, namen, ueberschrift, hinweis, dunkel, id }: VerguetungAbschnittProps) {
  const z = LOHN[gruppen[0]];
  if (!z) return null;
  const v = sternVariante(z);
  const vZahl = zahlStern(z);
  const helfer = z.qualifikationArt === "zulage";
  const h2 = ueberschrift ?? (helfer && !z.stern ? "So setzt sich dein Stundenlohn zusammen." : "So setzt sich deine Vergütung zusammen.");
  const gross = groesse === "gross";
  const Ueberschrift = gross ? "h2" : "h3";

  return (
    <section id={id} className={`va ${gross ? "va--gross" : "va--kompakt"} ${dunkel ? "va--dunkel" : ""}`} aria-labelledby={id ? `${id}-titel` : undefined}>
      <div className="va__kopf">
        <p className="va__label">Dein Einkommen</p>
        <Ueberschrift id={id ? `${id}-titel` : undefined} className="va__titel">{h2}</Ueberschrift>
        {gross && <p className="va__unterzeile">Alle Werte stehen in den Lohnbausteinen.</p>}
      </div>

      <div className="va__raster">
        <div className="va__karte">
          <p className="va__klein">{karteKlein}</p>
          <p className="va__gross">
            Bis zu {euroKurz(z.hoechstwert)}
            {vZahl && <PayAsterisk variante={vZahl} className="va__stern" />}
          </p>
          <p className="va__einheit"><Einordnung z={z} sternClassName="va__stern" /></p>
          {/* Owner 16.10.2026: der Sternchentext steht direkt bei der Gehaltsangabe, nicht nur im Fenster.
              Text 19.10.2026: Fachkraefte mit Ueberschrift „Wie berechnet sich …?“ und kursivem Beispiel. */}
          <div className="va__stern-text">
            {sternAbsaetze(z).map((a, i) => (
              <p key={i} className={a.art === "titel" ? "va__stern-titel" : undefined}>
                {i === 0 && v ? "*" : ""}
                {a.art === "beispiel" ? <em>{a.text}</em> : a.text}
              </p>
            ))}
          </div>
          {hinweis && <p className="va__hinweis">{hinweis}</p>}
        </div>

        {gross && (
          <figure className="va__saeule" aria-label="Bausteine der Vergütung, schematische Darstellung">
            <ol className="va__stufen">
              {SAEULE[z.qualifikationArt].map((b, i) => (
                <li key={b.titel} className={`va__stufe va__stufe--${i + 1}`}>
                  <span className="va__nr" aria-hidden="true">{i + 1}</span>
                  <span className="va__stufe-text"><strong>{b.titel}</strong><span>{b.text}</span></span>
                </li>
              ))}
            </ol>
            <figcaption className="va__schema">Schematische Darstellung</figcaption>
          </figure>
        )}
      </div>

      <div className="va__lohnbausteine">
        <LohnbausteineAufklapper gruppen={gruppen} namen={namen} id={id ? "lohnbausteine" : undefined} />
      </div>
    </section>
  );
}
