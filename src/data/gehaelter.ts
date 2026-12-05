// Lohnangaben der Stellenseiten — die EINE Quelle (WORTLAUT L-001).
// Quelle: Gehalts-Sheet der Geschaeftsfuehrung (Stand 13.10.2026), Abstimmung mit dem Team 14.10.2026:
// Phase 1 zeigt je Stelle EINEN festen Hoechstwert mit Sternchen (rechnerischer Bruttovergleichswert), keine
// Spannen und keinen eigenen Aufschlag. Die tatsaechlichen Bestandteile stehen erst im Aufklapper.
// Der Hoechstwert gehoert NIE in strukturierte Daten (SEO S-026); dort nur der tatsaechliche Lohn (S-022).
// Die Zusammensetzung jedes Hoechstwerts steht in src/data/lohnbausteine.ts (Owner-Sheet 18.10.2026).
import { LOHN, summe, type Lohngruppe } from "./lohnbausteine";

export interface Hoechstwert {
  /** Zeile im Lohnbausteine-Sheet (src/data/lohnbausteine.ts); fgkp-* = KS-Zeile, die einzige mit 32 € */
  gruppe: Lohngruppe;
  /** Kuerzel im Sheet, z. B. "FK / GKP" */
  kurz: string;
  /** Hoechstwert pro Stunde laut Sheet (Spalte „mit") */
  wert: number;
  /** Im Sheet mit * gekennzeichnet = rechnerischer Bruttovergleichswert */
  stern: boolean;
  zusatz?: string;
}

export const HOECHSTWERT: Record<string, Hoechstwert> = {
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": { gruppe: "gkp", kurz: "FK / GKP", wert: 30, stern: true },
  "job-als-krankenschwester-und-krankenpfleger": { gruppe: "ks", kurz: "FK / KS", wert: 32, stern: true },
  "job-als-examinierte-altenpfleger-in-ap": { gruppe: "ap", kurz: "FK / AP", wert: 28, stern: true },
  "fgkp-geriatrie": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-gerontopsychiatrie": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-imc": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-its": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-neurologie-rehabilitation": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-notfallpflege": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-onkologie": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-op-pflege": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-palliativ-hospiz": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-psychiatrie": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-rehabilitation-langzeit": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "fgkp-stroke-unit": { gruppe: "ks", kurz: "FK mit Zusatzqual.", wert: 32, stern: true, zusatz: "mit Zusatzqualifikation" },
  "job-als-ota-op-schwester": { gruppe: "ota", kurz: "FK / OTA", wert: 35, stern: true },
  "job-als-pflegehelfer-in-ph": { gruppe: "ph", kurz: "PH · PH / PH 200", wert: 17.8, stern: false },
  // Owner 14.10.2026: Sitzwache wie Pflegehelfer, Stationsassistenz wie APH/KPH (Pflegehelfer-Verguetung).
  "job-als-einzelbetreuer-in-sitzwache": { gruppe: "ph", kurz: "PH", wert: 17.8, stern: false },
  "job-als-stationsassistent-in-stat": { gruppe: "aph", kurz: "PH", wert: 20.2, stern: true },
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": { gruppe: "aph", kurz: "PH / APH · PH / KPH", wert: 20.2, stern: true },
  "job-als-pflegefachassistent-in": { gruppe: "aph", kurz: "PH / PfA", wert: 20.2, stern: true },
  "job-als-rettungssanitaeter-in": { gruppe: "aph", kurz: "PH / RS", wert: 20.2, stern: true },
  "medizinische-fachangestellte-mfa": { gruppe: "mfa", kurz: "FK / MFA", wert: 30, stern: true },
  "job-als-sozialassistent-in": { gruppe: "aph", kurz: "PH / SozAssi", wert: 20.2, stern: true },
};

/** Stellen, deren Google-Stellendaten (JobPosting baseSalary) einen Lohn tragen. Bis 19.10.2026 stand hier
 *  27,75 € (Projektleitung 02.10.2026); das Owner-Sheet vom 18.10.2026 ist neuer und ersetzt den Wert.
 *  Ins Schema geht nur der tatsaechliche Bruttostundenlohn (S-022): von Tarif bis regulaer „bis zu“ der
 *  Sheet-Zeile — beide Betraege stehen sichtbar im Aufklapper. Der Hoechstwert mit Sternchen nie (S-026). */
const SCHEMA_LOHN_STELLEN = [
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp",
  "job-als-krankenschwester-und-krankenpfleger",
];
export const schemaLohn = (slug: string): { min: number; max: number } | undefined => {
  const h = HOECHSTWERT[slug];
  if (!h || !SCHEMA_LOHN_STELLEN.includes(slug)) return undefined;
  const z = LOHN[h.gruppe];
  return { min: z.tarif, max: z.qualifikationArt === "zulage" ? summe(z) : z.qualifikation };
};

// Jeder Hoechstwert muss genau die Summe seiner Lohnbausteine sein — sonst bricht der Build.
for (const [slug, h] of Object.entries(HOECHSTWERT)) {
  if (summe(LOHN[h.gruppe]) !== h.wert || LOHN[h.gruppe].stern !== h.stern) {
    throw new Error(`gehaelter.ts: ${slug} wirbt mit ${h.wert} €, die Bausteine (${h.gruppe}) ergeben ${summe(LOHN[h.gruppe])} €`);
  }
}

export const euro = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0€";
/** Höchstwerte ohne „,00": „30 €", krumme Werte genau („20,20 €"). Für Lohn im Schema und im Aufklapper bleibt `euro`. */
export const euroKurz = (n: number) => (Number.isInteger(n) ? n.toLocaleString("de-DE") + "\u00a0€" : euro(n));
export const hoechstwertFuer = (slug: string): Hoechstwert | undefined => HOECHSTWERT[slug];

/** Einordnung an der Zahl: `einordnung()` in lohnbausteine.ts (Fachkraefte „pro Stunde (rechnerischer
 *  Bruttovergleichswert)“, Helfer „brutto pro Stunde“; Owner 16.10. und 19.10.2026). */
/** „Bis zu 30 €" — das Sternchen setzt die Seite (immer PayAsterisk: Klick öffnet das Hinweis-Fenster, nie Sprung zu einer Fußnote). */
export const bisZu = (wert: number) => `Bis zu ${euroKurz(wert)}`;
/** Höchster Höchstwert aller Stellen (für Startseite, Quiz, Ratgeber). */
export const HOECHSTER_WERT = Math.max(...Object.values(HOECHSTWERT).map((h) => h.wert));
/** Gruppe, deren Bausteine den hoechsten Hoechstwert ergeben (Startseite, Anzeigen). */
export const HOECHSTE_GRUPPE: Lohngruppe = Object.values(HOECHSTWERT).find((h) => h.wert === HOECHSTER_WERT)!.gruppe;
/** Owner 28.10.2026: die Startseite rechnet mit Krankenschwester/Krankenpfleger (28,50 € + 3,50 € = 32 €), nicht mit dem
 *  hoechsten Wert (OTA 35 €). Hero, Karte „Top-Bezahlung“ und Aufklapper lesen diesen Wert. */
export const STARTSEITE_GRUPPE: Lohngruppe = HOECHSTWERT["job-als-krankenschwester-und-krankenpfleger"].gruppe;
export const STARTSEITE_WERT = HOECHSTWERT["job-als-krankenschwester-und-krankenpfleger"].wert;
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
/** Dieselben Berufe wie WERT, als Lohnbausteine-Gruppe — fuer die Aufklapper auf Uebersichtsseiten. */
export const GRUPPE = {
  gkp: HOECHSTWERT["job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp"].gruppe,
  ks: HOECHSTWERT["job-als-krankenschwester-und-krankenpfleger"].gruppe,
  ap: HOECHSTWERT["job-als-examinierte-altenpfleger-in-ap"].gruppe,
  fwb: HOECHSTWERT["fgkp-its"].gruppe,
  ota: HOECHSTWERT["job-als-ota-op-schwester"].gruppe,
  rettung: HOECHSTWERT["job-als-rettungssanitaeter-in"].gruppe,
  hilfe: HOECHSTWERT["job-als-alten-und-krankenpflegehelfer-in-aph-kph"].gruppe,
} satisfies Record<keyof typeof WERT, Lohngruppe>;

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
