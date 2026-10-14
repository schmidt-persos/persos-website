// Zentrale Berufsgruppen-Liste — wird von allen Formularen importiert
// Änderungen hier wirken sich auf alle Formulare aus

export const BERUFSGRUPPEN = [
  "Pflegefachkraft (3-jährig)",
  "Altenpflegefachkraft (Altenpfleger/in, AP)",
  "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "Funktionsfachkraft (ATA / OTA)",
  "Qualifizierte Pflegehilfskraft (APH, KPH, PFA u. a.)",
  "Pflegehilfskraft mit Basiskurs",
  "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  "Interne Karriere bei Persos (Disposition, Buchhaltung, Sachbearbeitung)",
] as const;

export type Berufsgruppe = typeof BERUFSGRUPPEN[number];

// ── Job-Slug → Berufsgruppe ──────────────────────────────────────────────────
// EINE Wahrheit, nicht zwei. Diese Zuordnung stand doppelt im Projekt — in
// JobDetailPage und in JobSidebarForm — und die zweite Kopie trug Kurzwerte
// ("GKP", "AP"), die HubSpot still verwirft. Der Werttyp ist `Berufsgruppe`,
// nicht `string`: ein Wert, den die Auswahlliste nicht kennt, bricht damit den
// Typecheck, statt erst im CRM als fehlende Angabe aufzufallen.
export const SLUG_ZU_BERUFSGRUPPE: Record<string, Berufsgruppe> = {
  // Pflegefachkraft (3-jährig)
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": "Pflegefachkraft (3-jährig)",
  "job-als-krankenschwester-und-krankenpfleger": "Pflegefachkraft (3-jährig)",
  // Altenpflegefachkraft
  "job-als-examinierte-altenpfleger-in-ap": "Altenpflegefachkraft (Altenpfleger/in, AP)",
  // Fachpflegekraft
  "job-als-ota-op-schwester": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-geriatrie": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-gerontopsychiatrie": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-imc": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-its": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-neurologie-rehabilitation": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-notfallpflege": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-onkologie": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-op-pflege": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-palliativ-hospiz": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-psychiatrie": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-rehabilitation-langzeit": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "fgkp-stroke-unit": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  // Qualifizierte Pflegehilfskraft
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": "Qualifizierte Pflegehilfskraft (APH, KPH, PFA u. a.)",
  "job-als-pflegefachassistent-in": "Qualifizierte Pflegehilfskraft (APH, KPH, PFA u. a.)",
  // Pflegehilfskraft mit Basiskurs
  "job-als-einzelbetreuer-in-sitzwache": "Pflegehilfskraft mit Basiskurs",
  "job-als-rettungssanitaeter-in": "Pflegehilfskraft mit Basiskurs",
  "medizinische-fachangestellte-mfa": "Pflegehilfskraft mit Basiskurs",
  "job-als-sozialassistent-in": "Pflegehilfskraft mit Basiskurs",
  // Pflegehilfskraft ohne Erfahrung
  "job-als-stationsassistent-in-stat": "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  "job-als-pflegehelfer-in-ph": "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
};
