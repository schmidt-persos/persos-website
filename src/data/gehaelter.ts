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
  "job-als-ota-op-schwester": { kurz: "FK / OTA", wert: 35, stern: true },
  "job-als-pflegehelfer-in-ph": { kurz: "PH · PH / PH 200", wert: 17.8, stern: false },
  // Owner 14.10.2026: Sitzwache wie Pflegehelfer, Stationsassistenz wie APH/KPH (Pflegehelfer-Verguetung).
  "job-als-einzelbetreuer-in-sitzwache": { kurz: "PH", wert: 17.8, stern: false },
  "job-als-stationsassistent-in-stat": { kurz: "PH", wert: 20.2, stern: true },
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
/** Höchstwerte ohne „,00": „30 €", krumme Werte genau („20,20 €"). Für Lohn im Schema und im Aufklapper bleibt `euro`. */
export const euroKurz = (n: number) => (Number.isInteger(n) ? n.toLocaleString("de-DE") + "\u00a0€" : euro(n));
export const hoechstwertFuer = (slug: string): Hoechstwert | undefined => HOECHSTWERT[slug];

/** Einordnung, wörtlich auf jeder Seite unter dem Höchstwert (Rangordnung Ben: Zahl · Einordnung · Sternchen). */
export const EINORDNUNG = "rechnerischer Bruttovergleichswert pro Stunde";
/** Kurz-Fußnote zum Sternchen; der volle Wortlaut der Geschäftsführung steht im Aufklapper der Stellenseiten. */
export const KURZ_FUSSNOTE = "Rechnerischer Bruttovergleichswert: tatsächlicher Lohn plus Brutto-Gegenwert steuerfreier Leistungen (Modellrechnung, Faktor 2). Kein ausgezahlter Lohn.";
/** „Bis zu 30 €" — das Sternchen setzt die Seite (als Link/Knopf). */
export const bisZu = (wert: number) => `Bis zu ${euroKurz(wert)}`;
/** Höchster Höchstwert aller Stellen (für Startseite, Quiz, Ratgeber). */
export const HOECHSTER_WERT = Math.max(...Object.values(HOECHSTWERT).map((h) => h.wert));
/** Höchstwert je Beruf für Übersichtsseiten (Berlin-Reiter, Berufsseiten, Link-Seite) — aus den Stellen abgeleitet. */
export const WERT = {
  gkp: HOECHSTWERT["job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp"].wert,
  ks: HOECHSTWERT["job-als-krankenschwester-und-krankenpfleger"].wert,
  ap: HOECHSTWERT["job-als-examinierte-altenpfleger-in-ap"].wert,
  fwb: HOECHSTWERT["fgkp-its"].wert,
  ota: HOECHSTWERT["job-als-ota-op-schwester"].wert,
  rettung: HOECHSTWERT["job-als-rettungssanitaeter-in"].wert,
  hilfe: HOECHSTWERT["job-als-alten-und-krankenpflegehelfer-in-aph-kph"].wert,
};

/** Höchstwerte der Google-Ads-Gruppen (Nachricht der Geschäftsführung 13.10./14.10.2026, Sheet FK-Zeilen):
 *  Pflegefachkraft ohne Zusatzqualifikation bis zu 30 €* (FK / KS ohne), mit Zusatzqualifikation bis zu 32 €* (FK / KS mit), OTA bis zu 35 €*.
 *  Anzeige und Landingpage nennen dieselbe Zahl (WORTLAUT L-003). */
export const ANZEIGENGRUPPE = {
  pflegefachkraftOhneZq: 30,
  pflegefachkraftMitZq: HOECHSTWERT["job-als-krankenschwester-und-krankenpfleger"].wert,
  ota: HOECHSTWERT["job-als-ota-op-schwester"].wert,
};
/** Zahl im Hero ALLER Anzeigen-Seiten: der höchste Höchstwert (heute 35 €*, OTA), wie auf der Startseite.
 *  Owner 14.10.2026: „mit dem Höchstsatz werben" — ersetzt die vorläufige Zuordnung je Anzeigengruppe.
 *  Die Anzeigen im Ads-Konto müssen dieselbe Zahl nennen (WORTLAUT L-003). */
export const ANZEIGEN_HOECHSTWERT = HOECHSTER_WERT;
/** „bis zu 30 €" — klein, für die Mitte eines Satzes. */
export const bisZuKlein = (wert: number) => `bis zu ${euroKurz(wert)}`;
