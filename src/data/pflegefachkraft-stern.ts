// Eigene kleine Datei: PayDisclaimerProvider laeuft auf JEDER Seite (client:load) und soll nur diese
// wenigen Saetze laden, nicht die ganze Textdatei der Seite Pflegefachkraft.

/**
 * Offene Freigabe-Punkte (Freigabe-Seite 19.10.2026). Bis zur Antwort stehen sie auf der Empfehlung; jeder Punkt
 * wird hier und nur hier umgestellt.
 * - SATZSTELLUNG A: 'klammer' = „Bis zu 32,00 € pro Stunde (rechnerischer Bruttovergleichswert*)“ (Satz wie 16.10.),
 *   'benjamin' = „Bis zu 32,00 € rechnerischer Bruttovergleichswert* pro Stunde“.
 * - ZUSCHLAEGE_SATZ B: der Satz zu den Zuschlaegen bleibt im Sternchentext (Benjamins Text erwaehnt sie nicht).
 * - PARAGRAF C: „(§ 9 Abs. 4a EStG)“ bleibt an den Bedingungen im Aufklapper.
 */
export const FREIGABE = { SATZSTELLUNG: 'klammer' as 'klammer' | 'benjamin', ZUSCHLAEGE_SATZ: true, PARAGRAF: true };

/** Sternchentext der Fachkraefte (Text 19.10.2026, Formulierungsvorschlag Benjamin Haass), Wort fuer Wort.
 *  Im Aufklapper (erst nach dem Klick, Owner 20.10.2026) und im Hinweis-Fenster. Die Woerter VMA/Verpflegungsmehraufwand stehen nirgends. */
export const STERN_TITEL = 'Wie berechnet sich der rechnerische Bruttovergleichswert?';
export const STERN_TEXT =
  'Neben der regulären Bruttovergütung können zusätzliche Netto-Vorteile entstehen. Um diese mit regulärem Bruttolohn vergleichbar zu machen, wird ihr Wert anhand einer beispielhaften Brutto-Netto-Modellrechnung in einen rechnerischen Bruttovergleichswert umgerechnet.';
/** Kursiv. Die Betraege prueft lohnbausteine.ts beim Build gegen 14 € ÷ 8 × 2. */
export const STERN_BEISPIEL =
  'Beispiel: Ein zusätzlicher Netto-Vorteil von 1,75 € pro Stunde entspricht bei einem angenommenen Umrechnungsfaktor von 2 einem rechnerischen Bruttovergleichswert von 3,50 € pro Stunde. Der Faktor beruht auf einer vereinfachten Modellannahme für eine Musterperson (Steuerklasse I, kinderlos, gesetzlich sozialversichert; Berechnungsstand 2026).';
export const STERN_SCHLUSS =
  'Der rechnerische Bruttovergleichswert ist kein tatsächlich ausgezahlter Bruttolohn. Die tatsächlichen Nettoeffekte hängen von den individuellen steuerlichen und sozialversicherungsrechtlichen Verhältnissen ab.';
export const ZUSCHLAEGE_NICHT_ENTHALTEN =
  'Zuschläge für Nacht-, Sonn- und Feiertagsarbeit sowie Urlaubs- und Weihnachtsgeld gemäß den geltenden tariflichen Regelungen sind nicht enthalten und können unter den jeweiligen Voraussetzungen zusätzlich hinzukommen.';

/** Die Absaetze in Lesereihenfolge; `beispiel` wird kursiv gesetzt. */
export const STERN_ABSAETZE: Array<{ art: 'text' | 'beispiel'; text: string }> = [
  { art: 'text', text: STERN_TEXT },
  { art: 'beispiel', text: STERN_BEISPIEL },
  { art: 'text', text: STERN_SCHLUSS },
  ...(FREIGABE.ZUSCHLAEGE_SATZ ? [{ art: 'text' as const, text: ZUSCHLAEGE_NICHT_ENTHALTEN }] : []),
];
