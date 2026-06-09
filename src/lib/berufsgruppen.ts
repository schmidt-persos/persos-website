// Zentrale Berufsgruppen-Liste — wird von allen Formularen importiert
// Änderungen hier wirken sich auf alle Formulare aus

export const BERUFSGRUPPEN = [
  "Pflegefachkraft (3-jährig)",
  "Altenpflegefachkraft",
  "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  "Funktionsfachkraft (ATA / OTA)",
  "Qualifizierte Pflegehilfskraft (APH / KPH / PFA u.a.)",
  "Pflegehilfskraft mit Basiskurs",
  "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  "Interne Karriere bei Persos (Disposition / Buchhaltung / Sachbearbeitung)",
] as const;

export type Berufsgruppe = typeof BERUFSGRUPPEN[number];
