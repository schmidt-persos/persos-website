// Lohnangaben der Stellenseiten — die EINE Quelle (WORTLAUT L-001).
// Quelle: Gehalts-Sheet der Geschaeftsfuehrung (Stand 13.10.2026), Abstimmung mit dem Team 14.10.2026:
// Phase 1 zeigt je Stelle EINEN festen Hoechstwert mit Sternchen (rechnerischer Bruttovergleichswert), keine
// Spannen und keinen eigenen Aufschlag. Die tatsaechlichen Bestandteile stehen erst im Aufklapper.
// Der Hoechstwert gehoert NIE in strukturierte Daten (SEO S-026); dort nur der tatsaechliche Lohn (S-022).

export interface Hoechstwert {
  /** Kuerzel im Sheet, z. B. "FK / GKP" */
  kurz: string;
  /** Hoechstwert pro Stunde laut Sheet (Spalte „mit") */
  wert: number;
  /** Im Sheet mit * gekennzeichnet = rechnerischer Bruttovergleichswert */
  stern: boolean;
  zusatz?: string;
}

export const HOECHSTWERT: Record<string, Hoechstwert> = {
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": { kurz: "FK / GKP", wert: 30, stern: true },
  "job-als-krankenschwester-und-krankenpfleger": { kurz: "FK / KS", wert: 32, stern: true },
  "job-als-examinierte-altenpfleger-in-ap": { kurz: "FK / AP", wert: 28, stern: true },
  "fgkp-geriatrie": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-gerontopsychiatrie": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-imc": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-its": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-neurologie-rehabilitation": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-notfallpflege": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-onkologie": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-op-pflege": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-palliativ-hospiz": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-psychiatrie": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-rehabilitation-langzeit": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-stroke-unit": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "job-als-imc-intensiv-kraft": { kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "job-als-ota-op-schwester": { kurz: "FK / OTA", wert: 35, stern: true },
  "job-als-pflegehelfer-in-ph": { kurz: "PH · PH / PH 200", wert: 17.8, stern: false },
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": { kurz: "PH / APH · PH / KPH", wert: 20.2, stern: true },
  "job-als-pflegefachassistent-in": { kurz: "PH / PfA", wert: 20.2, stern: true },
  "job-als-rettungssanitaeter-in": { kurz: "PH / RS", wert: 20.2, stern: true },
  "medizinische-fachangestellte-mfa": { kurz: "FK / MFA", wert: 30, stern: true },
  "job-als-sozialassistent-in": { kurz: "PH / SozAssi", wert: 20.2, stern: true },
};

/** Tatsaechlicher Bruttostundenlohn, nur wo belegt (Projektleitung 02.10.2026). Rest folgt mit der Detailansicht. */
export const TATSAECHLICH: Record<string, number> = {
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": 27.75,
  "job-als-krankenschwester-und-krankenpfleger": 27.75,
};

/** Tariflicher und aussertariflicher Bruttostundenlohn je Stelle — folgt mit der Detailansicht der Geschaeftsfuehrung. */
export const BESTANDTEILE: Record<string, { tarif: number; aussertariflich: number }> = {};

// Lohnbausteine laut Sheet („Lohnbausteine – Detailansicht (fuer die Homepage)") und Team-Text 14.10.2026.
export const VMA_JE_DIENST = 14;
export const GUTSCHEIN_MONAT = 50;

export const euro = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0€";
export const hoechstwertFuer = (slug: string): Hoechstwert | undefined => HOECHSTWERT[slug];
