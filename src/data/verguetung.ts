// Vergütungs-Pitch je Stelle. Schlüssel = Stellen-Slug. Block rendert nur, wenn
// für den Slug ein Eintrag existiert. Wortlaut ist Owner-Text (Rosa -> „du").
export interface VerguetungRechnung {
  label: string;
  wert: string;
}

export interface VerguetungData {
  /** Große Zahl, z. B. „Bis zu ca. 36,66 €" (das Sternchen setzt die Komponente). */
  zahl: string;
  unterzeile: string;
  zielgruppe: string;
  argumente: string[];
  buttonText: string;
  fussnote: string;
  aufklapperTitel: string;
  erklaerung: string[]; // Absätze vor der Rechnung
  rechnung: VerguetungRechnung[]; // letzte Zeile = Ergebnis
  rechnungEinleitung: string;
  wichtig: string;
}

export const verguetungBySlug: Record<string, VerguetungData> = {
  "job-als-ota-op-schwester": {
    zahl: "Bis zu ca. 36,66 €",
    unterzeile: "Rechnerischer Bruttovergleichswert pro Stunde",
    zielgruppe: "Für Operationstechnische Assistenten (OTA) in Berlin",
    argumente: ["OTA-Zulage", "außertarifliche Vergütung", "steuerfreie Zusatzleistungen", "Zuschläge"],
    buttonText: "Jetzt als OTA bewerben",
    fussnote:
      "* Der rechnerische Bruttovergleichswert berücksichtigt neben der regulären Bruttovergütung zusätzliche steuerfreie bzw. steuerbegünstigte Vergütungsbestandteile und dient der besseren Vergleichbarkeit der Gesamtvergütung. Er stellt keinen tatsächlich ausgezahlten Bruttostundenlohn dar. In dem ausgewiesenen Vergleichswert sind Zuschläge für Nacht-, Sonn- und Feiertagsarbeit sowie das Urlaubs- und Weihnachtsgeld gemäß GVP noch nicht berücksichtigt. Diese zusätzlichen Vergütungsbestandteile können – abhängig von Einsatz, Arbeitszeit und individuellen Voraussetzungen – zusätzlich hinzukommen.",
    aufklapperTitel: "Wie setzt sich unsere Vergütung zusammen?",
    erklaerung: [
      "Dieser Vergleichswert setzt sich aus einem tatsächlichen Bruttostundenlohn von 33,00 € sowie zusätzlichen steuerfreien bzw. steuerbegünstigten Vergütungsbestandteilen zusammen.",
      "Der tatsächliche Bruttostundenlohn setzt sich aus 20,27 € Tariflohn und einer OTA-Zulage von 12,73 € zusammen.",
      "Zusätzlich erhältst du einen Verpflegungsmehraufwand von 14,00 € pro Dienst. Bei einer angenommenen Dienstzeit von 7,8 Stunden entspricht dies einem zusätzlichen Vorteil von rund 1,79 € pro Stunde. Zur besseren Vergleichbarkeit wird dieser steuerfreie Vorteil in einen rechnerischen Bruttowert umgerechnet. Unter Zugrundelegung eines angenommenen Nettoanteils von 49 % entspricht dies einem rechnerischen Bruttoäquivalent von rund 3,66 € pro Stunde.",
    ],
    rechnungEinleitung: "Damit ergibt sich:",
    rechnung: [
      { label: "Tatsächlicher Bruttostundenlohn", wert: "33,00 €" },
      { label: "+ Rechnerischer Bruttovergleichswert der zusätzlichen Leistung", wert: "3,66 €" },
      { label: "= Rechnerischer Bruttovergleichswert pro Stunde", wert: "36,66 €" },
    ],
    wichtig:
      "Wichtig: Der rechnerische Bruttovergleichswert stellt keinen tatsächlich ausgezahlten Bruttostundenlohn dar. Der tatsächlich vereinbarte und abgerechnete Bruttostundenlohn beträgt 33,00 €. Der zusätzliche Betrag bildet den rechnerischen Gegenwert der steuerfreien bzw. steuerbegünstigten Leistung ab und dient ausschließlich der besseren Vergleichbarkeit der Gesamtvergütung. Die tatsächliche Höhe der Gesamtvergütung kann abhängig von Einsatz, Arbeitszeit und individuellen Voraussetzungen variieren.",
  },
};
