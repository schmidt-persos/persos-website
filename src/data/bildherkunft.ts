// Woher kommt welches Bild? — die EINE Wahrheit dafuer.
//
// WARUM ES DIESE DATEI GIBT: In den Bilddateien selbst steht nichts. Gemessen
// am 06.09.2026: 80 von 82 Dateien haben KEINERLEI Metadaten — kein C2PA, kein
// XMP, keine Signatur eines Generators, kein Kamera-EXIF. Beim Konvertieren
// nach WebP wurde alles gestrippt, Originale gibt es auch in der Git-History
// nicht. Eine automatische Erkennung ist damit ausgeschlossen.
//
// Die Zuordnung stammt deshalb aus zwei Quellen:
//   1. sichtbare Artefakte (zerfliessende Namensschilder, verschmelzende Haende,
//      erfundene Monitorwerte) — jedes Bild dafuer einzeln angesehen
//   2. der Auskunft des Owners
//
// KEIN Rateschritt: Was nicht sicher zugeordnet ist, steht auf "unklar" und wird
// auf /bildnachweis auch so ausgewiesen. Lieber "in Klaerung" als eine falsche
// Behauptung in beide Richtungen — ein echtes Foto faelschlich als KI zu
// bezeichnen ist genauso falsch wie ein KI-Bild nicht zu kennzeichnen.
//
// Der Schluessel ist der DATEINAME OHNE Endung ("stem"), weil Astro beim Bauen
// einen Hash anhaengt (/_astro/fgkp-its.CSF9Kk1-.webp).
//
// scripts/gate-bildherkunft.mjs haelt diese Liste und src/assets/ deckungsgleich.

export type Herkunft =
  | "ki-foto"           // fotorealistisch erzeugt -> Hinweis AM BILD
  | "ki-illustration"   // erzeugt, aber offensichtlich Grafik -> nur im Bildnachweis
  | "gekauft"           // Lizenzfoto (Stock)
  | "eigenes-foto"      // selbst fotografiert, echte Menschen aus dem Team
  | "logo"              // Wort-/Bildmarke
  | "unklar";           // Herkunft noch nicht bestaetigt

export interface Bildeintrag {
  herkunft: Herkunft;
  /** Kurze Begruendung — steht auf /bildnachweis und macht die Zuordnung nachvollziehbar. */
  hinweis?: string;
}

/** Der Text am Bild. Bewusst nicht nur "KI" — das liest sich wie "wir arbeiten
 *  mit KI" und sagt nicht, dass DIESES Bild erzeugt wurde. */
export const KI_HINWEIS = "KI-generiert";

const ki = (hinweis: string): Bildeintrag => ({ herkunft: "ki-foto", hinweis });

export const BILDHERKUNFT: Record<string, Bildeintrag> = {
  // ── Danke-Seite ───────────────────────────────────────────────────────────
  // Aus derselben Bilderzeugung wie die Mockup-Vorlage. Kein Zweifelsfall.
  "danke-team-quer": ki("KI-erzeugt, aus der Mockup-Vorlage uebernommen"),
  "danke-team-hoch": ki("KI-erzeugt, aus der Mockup-Vorlage uebernommen"),
  "danke-welle": { herkunft: "ki-illustration", hinweis: "Wellen-Trenner aus der Mockup-Vorlage" },

  // ── Fachpflege-Serie: ein Batch, 1600x900, ein Commit ─────────────────────
  // Angesehen: erfundene Monitorwerte, unlesbare Namensschilder, unmoegliche
  // Geraete. Alle zwoelf einzeln geprueft, nicht hochgerechnet.
  "fgkp-geriatrie": ki("Wandpaneele und Bettgeometrie unmoeglich"),
  "fgkp-gerontopsychiatrie": ki("sitzende Patientin traegt Kasack und Stethoskop"),
  "fgkp-imc": ki("Monitorwerte und Beschriftung erfunden"),
  "fgkp-its": ki("Namensschild und Monitorkurven zerfliessen"),
  "fgkp-neurologie-rehabilitation": ki("Namensschild unlesbar, Raumgeometrie unstimmig"),
  "fgkp-notfallpflege": ki("Beschilderung teils erfunden, Personen im Hintergrund unlogisch"),
  "fgkp-onkologie": ki("Geraetebeschriftung erfunden, Handhaltung fehlerhaft"),
  "fgkp-op-pflege": ki("Instrumente verschmelzen, OP-Leuchte physikalisch falsch"),
  "fgkp-palliativ-hospiz": ki("Haende verschmelzen, Raumdetails unstimmig"),
  "fgkp-psychiatrie": ki("Beschriftung an der Wand erfunden, Stuhlgeometrie falsch"),
  "fgkp-rehabilitation-langzeit": ki("Gehhilfe unmoeglich konstruiert"),
  "fgkp-stroke-unit": ki("Monitorwerte Fantasie, Geraet in der Hand existiert nicht"),

  // ── Kinderkrankenpflege-Serie ────────────────────────────────────────────
  "gkkp-anaesthesie": ki("Wandbild und Geraeteaufbau erfunden, Namensschild unlesbar"),
  "gkkp-imc": ki("Monitorkurven dekorativ, Namensschild unlesbar"),
  "gkkp-its-erwachsene": ki("Badge verwaschen, Monitorbeschriftung erfunden"),

  // ── Weitere fotorealistische KI-Bilder ───────────────────────────────────
  "fachkraefte-gkp": ki("Namensschild zerfliesst"),
  "fachkraefte-station": ki("Namensschild zerfliesst"),
  "intensiv-beatmung": ki("Namensschild und Geraetebeschriftung zerfliessen"),
  "krankenpfleger": ki("Namensschild zerfliesst"),
  "pflegekraft-mappe": ki("Namensschild zerfliesst"),
  "pfleger-blau-klemmbrett": ki("Namensschild zerfliesst"),
  "station-schreibt": ki("Badge zeigt Buchstabensuppe"),
  "rettungssanitaeter": ki("Aermelabzeichen erfunden, Hauttextur artifiziell"),
  "einzelbetreuer-senior": ki(
    "KI-Bearbeitung von jobs/altenpflege.webp — dieselbe Aufnahme, Kasack umgefaerbt, Namensschild hinzugefuegt"
  ),

  // ── Prozess-Strecke (steht u. a. auf den fuenf Anzeigen-Landingpages) ────
  "process-step-1-bewerbung": ki("Raum und Licht artifiziell, Tablet-Inhalt erfunden"),
  "process-step-2-gespraech": ki("beim Haendedruck verschmelzen die Haende, vier Finger auf dem Tisch"),
  "process-step-3-einsatz": ki("Ausweis am Band ist ein Fleck, Flurbeleuchtung unmoeglich"),

  // ── Erzeugt, aber offensichtlich Grafik: kein Hinweis am Bild noetig ─────
  // Ein Gradient-Icon behauptet nie, ein Foto zu sein. Die Transparenzpflicht
  // zielt auf Bilder, die eine echte Person oder Situation vortaeuschen.
  // Vollstaendig aufgefuehrt werden sie trotzdem.
  "aktivierung-alltag": { herkunft: "ki-illustration" },
  "angehoerigenkommunikation": { herkunft: "ki-illustration" },
  "einsatzdokumentation": { herkunft: "ki-illustration" },
  "fahrzeug-geraetepflege": { herkunft: "ki-illustration" },
  "grundpflege-betreuung": { herkunft: "ki-illustration" },
  "hygiene-prophylaxe": { herkunft: "ki-illustration" },
  "hygiene": { herkunft: "ki-illustration" },
  "krankentransport": { herkunft: "ki-illustration" },
  "medikamente-altenpflege": { herkunft: "ki-illustration" },
  "medikamentenmanagement": { herkunft: "ki-illustration" },
  "notfalleinsatz": { herkunft: "ki-illustration" },
  "patientenversorgung": { herkunft: "ki-illustration" },
  "pflegedokumentation": { herkunft: "ki-illustration" },
  "pflegeplanung-dokumentation": { herkunft: "ki-illustration" },
  "teamarbeit-rettung": { herkunft: "ki-illustration" },
  "teamarbeit": { herkunft: "ki-illustration" },
  "vitalzeichen-rettung": { herkunft: "ki-illustration" },
  "vitalzeichen": { herkunft: "ki-illustration" },
  "berlin-map-persos": { herkunft: "ki-illustration", hinweis: "Karten-Composite" },

  // ── Gekaufte Lizenzfotos ─────────────────────────────────────────────────
  "office-admin": { herkunft: "gekauft", hinweis: "Owner-Auskunft: gekauft" },
  "personalmanagement-vertrag": { herkunft: "gekauft", hinweis: "Owner-Auskunft: gekauft" },
  "bewerbung-persos": { herkunft: "gekauft", hinweis: "identisch mit personalmanagement-vertrag" },
  "altenpflege": { herkunft: "gekauft", hinweis: "Stockfoto, keine Artefakte" },
  "krankenschwester": { herkunft: "gekauft", hinweis: "Stockfotografie" },
  "krankenschwester-1": { herkunft: "gekauft", hinweis: "Stockfotografie" },
  "pflegekraefte-outdoor": { herkunft: "gekauft", hinweis: "Stockfotografie" },
  "hero-nurse": { herkunft: "gekauft", hinweis: "ueber Canva exportiert (XMP CreatorTool)" },

  // ── Von Unsplash, jetzt lokal ────────────────────────────────────────────
  // Lagen frueher als Hotlink auf images.unsplash.com im Code: das ueber-
  // trug die IP jedes Besuchers an einen Dritten, auf einer Seite mit
  // Cookie-Banner ein eigenes Thema. Motive unveraendert, nur die Quelle ist
  // jetzt die eigene Domain. Unsplash-Lizenz.
  "krankenhaus-modern": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "beratungsgespraech": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "pflegeteam-bei-der-arbeit": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "pflegeteam-im-einsatz": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "teambesprechung": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "unternehmensplanung": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "berlin-wilmersdorf": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "pflegeheim-seniorenresidenz": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "ambulante-pflege": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "rehabilitationsklinik": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "intensivpflege-beatmung": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },
  "arztpraxis-mvz": { herkunft: "gekauft", hinweis: "Unsplash-Lizenz" },

  // ── Echte Menschen aus dem Team ──────────────────────────────────────────
  "angelina": { herkunft: "eigenes-foto" },
  "benjamin-haas": { herkunft: "eigenes-foto" },
  "benjamin-haas-16x9": { herkunft: "eigenes-foto" },
  "benjamin-haas-new": { herkunft: "eigenes-foto" },
  "bjoern": { herkunft: "eigenes-foto" },
  "daniel": { herkunft: "eigenes-foto" },
  "darius": { herkunft: "eigenes-foto" },
  "jacqueline": { herkunft: "eigenes-foto" },
  "lara": { herkunft: "eigenes-foto" },
  "maike": { herkunft: "eigenes-foto" },
  "marina": { herkunft: "eigenes-foto" },
  "prop-ed-med-team": { herkunft: "eigenes-foto" },

  // ── Vertrauens-Sektionen: Asset-Lieferung vom 19.09.2026 ─────────────────
  // Fuenf Motive, erzeugt nach den Einzelbriefs A01/A02/A06/A07/A08. Die
  // Herkunft steht hier nicht wegen sichtbarer Artefakte, sondern weil die
  // Lieferung selbst sie als erzeugt ausweist (asset_manifest.json) — das ist
  // die Auskunft des Owners, nicht eine Vermutung am Bild.
  "persos-trust-team-desktop": ki("KI-erzeugt nach Brief A01, Pflegeteam im Flur"),
  "persos-trust-team-mobile": ki("KI-erzeugt nach Brief A02, Hochformat derselben Szene"),
  "persos-benefit-night-shift": ki("KI-erzeugt nach Brief A06, Nachtdienst am Stuetzpunkt"),
  "persos-benefit-summer": ki("KI-erzeugt nach Brief A07, Strand als Urlaubsmotiv"),
  "persos-benefit-winter": ki("KI-erzeugt nach Brief A08, Weihnachtsbaum am Fenster"),

  // ── Seite Pflegefachkraft Berlin: erzeugt am 26.09.2026 ─────────────────
  // Higgsfield, Modell gpt_image_2_5, nach den Briefs A1-A6 im Konzept
  // docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md. Herkunft steht fest,
  // weil wir sie selbst erzeugt haben, nicht wegen sichtbarer Artefakte.
  "pfk-hero-quer": ki("KI-erzeugt nach Brief A1, Pflegerin im Stationsflur"),
  "pfk-hero-hoch": ki("KI-erzeugt nach Brief A1, Hochformat-Ausschnitt"),
  "pfk-pfleger": ki("KI-erzeugt nach Brief A2, Pfleger mit verschraenkten Armen"),
  "pfk-bewerbung": ki("KI-erzeugt nach Brief A3, Portraet vor hellblauem Grund"),
  "pfk-verguetung": ki("KI-erzeugt nach Brief A4, Pflegerin auf Station"),
  "pfk-skyline-quer": ki("KI-erzeugt nach Brief A5, Berlin zur blauen Stunde"),
  "pfk-skyline-mobil": ki("KI-erzeugt nach Brief A5, Ausschnitt mit Fernsehturm"),
  "pfk-einsatz-krankenhaus": ki("KI-erzeugt nach Brief A6, Klinikgebaeude"),
  "pfk-einsatz-pflegeheim": ki("KI-erzeugt nach Brief A6, Pflegeheim"),
  "pfk-einsatz-ambulant": ki("KI-erzeugt nach Brief A6, ambulante Pflege"),
  "pfk-einsatz-intensiv": ki("KI-erzeugt nach Brief A6, Intensivstation"),

  // ── Marken ───────────────────────────────────────────────────────────────
  "logo-persos": { herkunft: "logo", hinweis: "eigene Wortbildmarke" },
  "logo-persos-opt": { herkunft: "logo", hinweis: "eigene Wortbildmarke" },
  "persos-logo": { herkunft: "logo", hinweis: "eigene Wortbildmarke" },
  "charite": { herkunft: "logo", hinweis: "fremde Marke — derzeit nicht eingebunden" },
  "kursana": { herkunft: "logo", hinweis: "fremde Marke — derzeit nicht eingebunden" },
  "sana": { herkunft: "logo", hinweis: "fremde Marke — derzeit nicht eingebunden" },
  "ukb": { herkunft: "logo", hinweis: "fremde Marke — derzeit nicht eingebunden" },
  "vivantes": { herkunft: "logo", hinweis: "fremde Marke — derzeit nicht eingebunden" },

  // ── Noch nicht bestaetigt ────────────────────────────────────────────────
  // Sehen wie echte Fotografie aus: korrekte Haende, plausible Tiefenschaerfe,
  // keine Textartefakte. Sicher ist das ohne Auskunft aber nicht — und geraten
  // wird hier nicht.
  "op-chirurgie": { herkunft: "unklar", hinweis: "wirkt wie Stockfotografie" },
  "intensivpflege": { herkunft: "unklar", hinweis: "wirkt wie Stockfotografie" },
  "intensiv-pflege-frau": { herkunft: "unklar", hinweis: "wirkt wie Stockfotografie" },
  "personaldisposition-office": { herkunft: "unklar", hinweis: "Person wirkt echt, Bildschirminhalt eingesetzt" },
  "kinderkrankenpflege-hero": { herkunft: "unklar", hinweis: "wirkt echt, aber ungewoehnliches Format 1376x768" },
  "team-pflegekraefte": { herkunft: "unklar", hinweis: "freigestellte Gruppe, Stethoskope teils unstimmig" },
  "berlin-skyline": { herkunft: "unklar", hinweis: "Stadtansicht, nicht bestimmbar" },
};

/** Dateiname (auch mit Astro-Hash und Pfad) -> Eintrag. */
export function herkunftVon(quelle: string | undefined | null): Bildeintrag | undefined {
  if (!quelle) return undefined;
  const datei = quelle.split("?")[0].split("/").pop() || "";
  const stem = datei.split(".")[0];
  return BILDHERKUNFT[stem];
}

/** Bekommt dieses Bild den sichtbaren Hinweis? Nur fotorealistische KI-Bilder. */
export function brauchtKiHinweis(quelle: string | undefined | null): boolean {
  return herkunftVon(quelle)?.herkunft === "ki-foto";
}
