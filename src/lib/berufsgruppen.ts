// Zentrale Berufsgruppen-Liste — wird von allen Formularen importiert
// Änderungen hier wirken sich auf alle Formulare aus

export const BERUFSGRUPPEN = [
  "Pflegefachkraft (3-jährig)",
  "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "Funktionsfachkraft (ATA / OTA)",
  "Qualifizierte Pflegehilfskraft (1/1,5-jährig: APH / KPH / PFA u.a.)",
  "Pflegehelfer mit Basiskurs",
  "Pflegehelfer ohne Erfahrung (Quereinstieg)",
  "Interne Karriere bei Persos (Disponent / Buchhaltung / Sachbearbeitung)",
] as const;

export type Berufsgruppe = typeof BERUFSGRUPPEN[number];
