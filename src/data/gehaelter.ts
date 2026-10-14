// Tatsaechlicher Bruttostundenlohn je Stelle — die EINE Quelle fuer jede Lohnzahl der Website (WORTLAUT L-001).
// Quelle: Gehaltsliste der Geschaeftsfuehrung („Preise je Stelle"), bestaetigt von der Projektleitung am 14.10.2026.
// Erzeugt aus der bestaetigten Liste, keine Zahl von Hand. Stellen ohne Eintrag zeigen keinen Lohn und tragen
// kein baseSalary (Google erlaubt das Weglassen). Nie einen Vergleichswert hier eintragen (SEO S-022/S-026).
export type LohnAchse = "erfahrung" | "zusatzqualifikation" | "grundberuf";
export interface Stundenlohn { kurz: string; von: number; bis: number; achse: LohnAchse; basiskurs?: number }

export const STUNDENLOHN: Record<string, Stundenlohn> = {
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": { kurz: "FK / GKP", von: 28, bis: 30, achse: "zusatzqualifikation" },
  "job-als-krankenschwester-und-krankenpfleger": { kurz: "FK / KS", von: 30, bis: 32, achse: "zusatzqualifikation" },
  "job-als-examinierte-altenpfleger-in-ap": { kurz: "FK / AP", von: 26, bis: 28, achse: "zusatzqualifikation" },
  "fgkp-geriatrie": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-gerontopsychiatrie": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-imc": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-its": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-neurologie-rehabilitation": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-notfallpflege": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-onkologie": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-op-pflege": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-palliativ-hospiz": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-psychiatrie": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-rehabilitation-langzeit": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "fgkp-stroke-unit": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "job-als-imc-intensiv-kraft": { kurz: "FK mit Zusatzqual.", von: 27, bis: 32, achse: "grundberuf" },
  "job-als-ota-op-schwester": { kurz: "FK / OTA", von: 29, bis: 35, achse: "erfahrung" },
  "job-als-pflegehelfer-in-ph": { kurz: "PH · PH / PH 200", von: 15.67, bis: 17.8, achse: "erfahrung", basiskurs: 16.08 },
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": { kurz: "PH / APH · PH / KPH", von: 16.08, bis: 20.2, achse: "erfahrung" },
  "job-als-pflegefachassistent-in": { kurz: "PH / PfA", von: 16.08, bis: 20.2, achse: "erfahrung" },
  "job-als-rettungssanitaeter-in": { kurz: "PH / RS", von: 16.08, bis: 20.2, achse: "erfahrung" },
  "medizinische-fachangestellte-mfa": { kurz: "FK / MFA", von: 22, bis: 30, achse: "zusatzqualifikation" },
  "job-als-sozialassistent-in": { kurz: "PH / SozAssi", von: 16.08, bis: 20.2, achse: "erfahrung" },
};

/** Zeile „FK / PFK" der Liste (Pflegefachfrau/-mann, keine eigene Stelle). */
export const PFLEGEFACHKRAFT_PFK: Stundenlohn = { kurz: "FK / PFK", von: 25, bis: 27, achse: "zusatzqualifikation" };

// Verpflegungsmehraufwand 14,00 € je Dienst, 7,8 Std. Dienst, 49 % Nettoanteil → rund 3,66 € brutto pro Stunde
// (Rechenweg aus dem freigegebenen OTA-Text, Projektleitung 02.10.2026; fuer alle Stellen bestaetigt 14.10.2026).
export const VERPFLEGUNG_BRUTTO_PRO_STUNDE = 3.66;

/** Rechnerischer Bruttovergleichswert (nur sichtbar mit Hinweis, nie im Schema). */
export const vergleichswert = (lohn: number) => Math.round((lohn + VERPFLEGUNG_BRUTTO_PRO_STUNDE) * 100) / 100;

export const euro = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "\u00a0€";

export const ACHSE_TEXT: Record<LohnAchse, string> = {
  erfahrung: "je nach Berufserfahrung",
  zusatzqualifikation: "je nach Zusatzqualifikation",
  grundberuf: "je nach Grundberuf und Zusatzqualifikation",
};

export const lohnFuer = (slug: string): Stundenlohn | undefined => STUNDENLOHN[slug];
/** „28,00 € – 30,00 €" */
export const spanne = (l: Stundenlohn) => `${euro(l.von)} – ${euro(l.bis)}`;

/** Fließtext ohne Gedankenstrich (Hervorhebungen werden am „–" getrennt): „28,00 € bis 30,00 € brutto pro Stunde". */
export const lohnSatz = (slug: string): string | null => {
  const l = STUNDENLOHN[slug];
  return l ? `${euro(l.von)} bis ${euro(l.bis)} brutto pro Stunde` : null;
};
