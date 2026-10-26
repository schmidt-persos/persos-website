// Eigene kleine Datei: PayDisclaimerProvider laeuft auf JEDER Seite (client:load) und soll nur diese
// wenigen Saetze laden, nicht die ganze Textdatei der Seite Pflegefachkraft.

/**
 * Offene Freigabe-Punkte (Freigabe-Seite 19.10.2026). Bis zur Antwort stehen sie auf der Empfehlung; jeder Punkt
 * wird hier und nur hier umgestellt.
 * - SATZSTELLUNG A: 'klammer' = „Bis zu 32,00 € pro Stunde (rechnerischer Bruttovergleichswert*)“ (Satz wie 16.10.),
 *   'benjamin' = „Bis zu 32,00 € rechnerischer Bruttovergleichswert* pro Stunde“.
 * Punkt B (Zuschlaege-Satz) ist mit dem Text 26.10.2026 entschieden: der Satz steht im Sternchentext.
 * Punkt C (Paragraf) ist am 26.10.2026 entschieden: die Regel steht nicht auf der Seite (Owner, 4-Augen-Check).
 */
export const FREIGABE = { SATZSTELLUNG: 'klammer' as 'klammer' | 'benjamin' };

/** Sternchentext der Fachkraefte, Wort fuer Wort: Text 19.10.2026 (Formulierungsvorschlag Benjamin Haass), ergaenzt um den
 *  Text 26.10.2026 (Schluss, Zuschlaege-Satz, „Und es kommt noch mehr dazu:“, „Dein Einkommen …:“). Abweichungen nur die
 *  Tippfehler der Vorlage (Anfuehrungszeichen, doppeltes Leerzeichen). Im Aufklapper (erst nach dem Klick, Owner 20.10.2026)
 *  und im Hinweis-Fenster. Die Woerter VMA/Verpflegungsmehraufwand stehen nirgends. */
export const STERN_TITEL = 'Wie berechnet sich der rechnerische Bruttovergleichswert?';
export const STERN_TEXT =
  'Neben der regulären Bruttovergütung können zusätzliche Netto-Vorteile entstehen. Um diese mit regulärem Bruttolohn vergleichbar zu machen, wird ihr Wert anhand einer beispielhaften Brutto-Netto-Modellrechnung in einen rechnerischen Bruttovergleichswert umgerechnet.';
/** Kursiv. Die Betraege prueft lohnbausteine.ts beim Build gegen 1,75 € × 2. */
export const STERN_BEISPIEL =
  'Beispiel: Ein zusätzlicher Netto-Vorteil von 1,75 € pro Stunde entspricht bei einem angenommenen Umrechnungsfaktor von 2 einem rechnerischen Bruttovergleichswert von 3,50 € pro Stunde. Der Faktor beruht auf einer vereinfachten Modellannahme für eine Musterperson (Steuerklasse I, kinderlos, gesetzlich sozialversichert; Berechnungsstand 2026).';
export const STERN_SCHLUSS =
  'Der rechnerische Bruttovergleichswert ist kein tatsächlich ausgezahlter Bruttolohn und stellt keine Garantie für einen bestimmten individuellen Netto-Vorteil dar. Die tatsächlichen Nettoeffekte hängen von den individuellen steuerlichen und sozialversicherungsrechtlichen Verhältnissen sowie den Voraussetzungen der jeweiligen Leistungen ab.';
/** Owner 26.10.2026: derselbe Satz auch bei den Helfern (dort im Hinweis und unter „Wichtig“). */
export const ZUSCHLAEGE_NICHT_ENTHALTEN =
  'Zuschläge für Nacht-, Sonn- und Feiertagsarbeit sowie Urlaubs- und Weihnachtsgeld sind im dargestellten Vergleichswert nicht enthalten und können nach Maßgabe der geltenden tariflichen Regelungen und der jeweiligen Voraussetzungen zusätzlich hinzukommen.';

/** Owner 26.10.2026: ersetzt „Weitere Benefits“ der Fachkraefte (der 50-€-Betrag steht nicht mehr). Gedankenstriche = Owner-Wortlaut. */
export const MEHR_TITEL = 'Und es kommt noch mehr dazu:';
export const MEHR_TEXT =
  'Weitere mögliche Zusatzleistungen, beispielsweise Zuschüsse zu öffentlichen Verkehrsmitteln oder Sachgutscheine, sind ebenfalls nicht im rechnerischen Bruttovergleichswert enthalten und können – sofern die jeweiligen Voraussetzungen erfüllt sind und die Leistungen vereinbart werden – zusätzlich gewährt werden.';
/** Owner 26.10.2026: Abschluss jedes Aufklappers und des Hinweis-Fensters. */
export const EINKOMMEN_TITEL = 'Dein Einkommen, transparent und individuell:';
export const EINKOMMEN_TEXT =
  'Damit du genau weißt, was für dich möglich ist, erhältst du eine persönliche Gehaltssimulation mit einer übersichtlichen Darstellung deiner vorgesehenen Vergütungsbestandteile und der zugrunde gelegten Berechnungsannahmen. So kannst du dir ein konkretes Bild von deinem individuellen Vergütungspaket machen.';

/** Die Absaetze in Lesereihenfolge; `beispiel` wird kursiv gesetzt. Grauer Kasten im Aufklapper, Hinweis-Fenster, FAQ. */
export const STERN_ABSAETZE: Array<{ art: 'text' | 'beispiel'; text: string }> = [
  { art: 'text', text: STERN_TEXT },
  { art: 'beispiel', text: STERN_BEISPIEL },
  { art: 'text', text: STERN_SCHLUSS },
  { art: 'text', text: ZUSCHLAEGE_NICHT_ENTHALTEN },
];
/** Nur im Hinweis-Fenster nach STERN_ABSAETZE; im Aufklapper stehen beide Abschnitte unten (Owner 26.10.2026). */
export const STERN_ERGAENZUNG: Array<{ art: 'ueberschrift' | 'text'; text: string }> = [
  { art: 'ueberschrift', text: MEHR_TITEL },
  { art: 'text', text: MEHR_TEXT },
  { art: 'ueberschrift', text: EINKOMMEN_TITEL },
  { art: 'text', text: EINKOMMEN_TEXT },
];
export const EINKOMMEN_ABSAETZE: Array<{ art: 'ueberschrift' | 'text'; text: string }> = STERN_ERGAENZUNG.slice(2);
