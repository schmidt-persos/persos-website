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
  "job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp": "Pflegefachkraft (3-jährig)",
  // Altenpflegefachkraft
  "job-als-examinierte-altenpfleger-in-ap": "Altenpflegefachkraft (Altenpfleger/in, AP)",
  // Fachpflegekraft
  "job-als-ota-op-schwester": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "job-als-imc-intensiv-kraft": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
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
  "gkkp-anaesthesie": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "gkkp-imc": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  "gkkp-its-erwachsene": "Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)",
  // Funktionsfachkraft
  "job-als-einzelbetreuer-in-sitzwache": "Funktionsfachkraft (ATA / OTA)",
  "job-als-stationsassistent-in-stat": "Funktionsfachkraft (ATA / OTA)",
  // Qualifizierte Pflegehilfskraft
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": "Qualifizierte Pflegehilfskraft (APH, KPH, PFA u. a.)",
  "job-als-pflegefachassistent-in": "Qualifizierte Pflegehilfskraft (APH, KPH, PFA u. a.)",
  // Pflegehilfskraft mit Basiskurs
  "job-als-rettungssanitaeter-in": "Pflegehilfskraft mit Basiskurs",
  "job-als-rettungsassistent-in-bzw-notfallsanitaeter-in": "Pflegehilfskraft mit Basiskurs",
  "medizinische-fachangestellte-mfa": "Pflegehilfskraft mit Basiskurs",
  "job-als-sozialassistent-in": "Pflegehilfskraft mit Basiskurs",
  // Pflegehilfskraft ohne Erfahrung
  "job-als-pflegehelfer-in-ph": "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  "job-in-wachkoma-beatmung": "Pflegehilfskraft ohne Erfahrung (Quereinstieg willkommen)",
  // Interne Karriere
  "buchhaltung-sachbearbeitung": "Interne Karriere bei Persos (Disposition, Buchhaltung, Sachbearbeitung)",
  "intern-bei-persos-personalmanagement": "Interne Karriere bei Persos (Disposition, Buchhaltung, Sachbearbeitung)",
};

// ── Recruiting-Seite → Berufsgruppe ─────────────────────────────────────────
// JEDE Recruiting-Seite braucht hier einen Eintrag. Der Kommentar an dieser
// Stelle begruendete frueher das Gegenteil: der Rettungsdienst solle leer
// bleiben, weil ein unpassender Wert schlimmer sei als keiner. Das stimmt fuer
// ein OPTIONALES Auswahlfeld — `berufsgruppe` ist in Form C aber ein
// PFLICHTFELD (required: true, aus der HubSpot-API ausgelesen).
//
// Gemessen, nicht vermutet — research/healthcheck/data/pflichtfeld-beweis.json:
//   berufsgruppe: ""                          -> HTTP 400  REQUIRED_FIELD
//   berufsgruppe: "rettungssanitaeter"        -> HTTP 200
//   berufsgruppe: "Pflegehilfskraft mit Basiskurs" -> HTTP 200
//
// Leer heisst also nicht "Angabe fehlt", sondern "Bewerbung abgewiesen":
// Fehlerbanner statt Danke-Seite, keine Conversion. Die Zuordnung unten ist
// dieselbe, die SLUG_ZU_BERUFSGRUPPE fuer den Rettungssanitaeter-Job seit jeher
// verwendet — zwei Wahrheiten fuer denselben Beruf waren der eigentliche Fehler.
// Die genaue Berufsbezeichnung steht zusaetzlich im Klartext in `message`.
export const BERUF_SLUG_ZU_BERUFSGRUPPE: Record<string, Berufsgruppe> = {
  "gesundheits-und-krankenpfleger": "Pflegefachkraft (3-jährig)",
  "altenpfleger": "Altenpflegefachkraft (Altenpfleger/in, AP)",
  "rettungssanitaeter": "Pflegehilfskraft mit Basiskurs",
};
