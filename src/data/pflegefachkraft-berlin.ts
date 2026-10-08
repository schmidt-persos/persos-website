/**
 * Die EINE Quelle fuer die Seite /pflegekraefte/pflegefachkraft/berlin.
 *
 * Alles, was auf der Seite steht, steht hier: Texte, FAQ, Aufgaben, Checkliste
 * und die Eingaben fuer die strukturierten Daten. Die Komponenten unter
 * src/components/pflegefachkraft/ rendern nur. Wer einen Satz aendert, aendert
 * ihn hier, und FAQ-Schema und sichtbare FAQ bleiben automatisch gleich.
 *
 * Konzept mit Begruendung jeder Abweichung vom Owner-Mockup:
 * docs/KONZEPT-2026-09-26-pflegefachkraft-berlin.md
 *
 * WORTLAUT-REGELN (PERSOS_STANDARD.md:315-345), hier eingehalten:
 * - kein "fair", kein "wertschaetzend", keine Gedankenstriche als Satzzeichen
 * - Verguetung "bis zu 60 % ueber Tariflohn*" mit Sternchen (Owner 26.09.2026).
 *   Owner 08.10.2026: Hero-Pitch "Bis zu ca. 33,05 €" (rechnerischer
 *   Bruttovergleichswert, Sternchen `°`) und weiter unten der Aufklapper mit dem
 *   tatsaechlichen Bruttostundenlohn "bis zu 27,75 €" (VERGUETUNG_DETAILS).
 *   Keiner dieser Werte steht in den strukturierten Daten.
 * - Copy-Deck v2: docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md, Abschnitt 10.
 * - Du-Form, "Wunschdienstplan" in einem Wort
 *
 * Ein `*` im Text wird von <PfkText> durch den Knopf ersetzt, der das
 * bestehende Modal "Hinweis zur Gesamtverguetung" oeffnet.
 *
 * Belege der Fakten (Datei:Zeile) stehen am jeweiligen Eintrag.
 */
import type { OrtIconName, ExtraIconName } from '@/components/pflegefachkraft/pfk-icon-namen';

export const SEITE = {
  pfad: '/pflegekraefte/pflegefachkraft/berlin',
  /** 52 Zeichen, Grenze 60 (src/lib/seo.ts TITLE_MAX). */
  title: 'Pflegefachmann & Pflegefachfrau Jobs Berlin | PERSOS',
  /** 144 Zeichen, Grenze 155 (src/lib/seo.ts DESCRIPTION_MAX). Ohne Sternchen, weil im Suchergebnis keine Fussnote steht. */
  description:
    'Pflegefachfrau oder Pflegefachmann in Berlin: außertariflich bezahlt, Wunschdienstplan, kein Einspringen ohne dein Ja. Bewirb dich in 2 Minuten.',
  /** Bis zur Owner-Freigabe nicht im Index (Phase 4 des Auftrags schaltet frei). */
  noIndex: true,
} as const;

/** Werte, die mehrfach vorkommen. Quelle: Footer.astro, KontaktPage.tsx:520-522. */
export const KONTAKT = {
  telefon: '+49 30 208 475 040',
  telefonHref: 'tel:+4930208475040',
  whatsappHref: 'https://wa.me/4930208475040',
  email: 'bewerbung@persos-personal.de',
  strasse: 'Joachimsthaler Str. 17',
  ort: '10719 Berlin',
  zeiten: 'Mo – Fr, 9 – 17 Uhr',
  lage: "Wilmersdorf, direkt am Ku'damm",
} as const;

export const HERO = {
  brotkrumen: [
    { text: 'Start', href: '/' },
    { text: 'Pflegekräfte', href: '/pflegekraefte' },
    { text: 'Pflegefachkraft in Berlin' },
  ],
  eyebrow: 'Pflege-Zeitarbeit in Berlin',
  h1: ['Pflegefachmann &', 'Pflegefachfrau:', 'Jobs in Berlin.'],
  /** Owner-Text 08.10.2026, Wort fuer Wort ("Der sichtbare Pitch, ganz oben").
   *  `°` = Sternchen mit dem Hinweis zum rechnerischen Bruttovergleichswert. */
  pitch: {
    zahl: 'Bis zu ca. 33,05 €°',
    unterzeile: 'rechnerischer Bruttovergleichswert pro Stunde',
    zielgruppe: 'Für examinierte Pflegefachkräfte in Berlin',
    argumente: ['Außertarifliche Vergütung', 'steuerfreie Zusatzleistungen', 'attraktive Zuschläge'],
  },
  ctaPrimaer: { text: 'Jetzt als Pflegefachkraft bewerben', href: '#bewerbung' },
  /** Wortgleich mit dem Seitenstil unter dem Hero-CTA. */
  mikro: 'Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.',
  /** "Antwort in 24 Stunden": adsFaqs, pflege-jobs-berlin.astro:27.
   *  Nur Desktop (Mockup-Zeile). Mobil stehen die Aussagen schon im CTA, in der
   *  Mikrozeile und im Badge von Schritt 2 (Runde 3: unter dem Foto entruempelt). */
  /** Copy-Deck K1: der staerkste Wechselgrund oben. "Ohne Lebenslauf/Anschreiben" steht
   *  schon in der Mikrozeile. Beleg Einspringen: FAQ "Kein Einspringen ohne deine
   *  ausdrueckliche Zustimmung"; Minute: BENTO.navy. */
  haekchen: ['Kein Einspringen ohne dein Ja', 'Jede Minute bezahlt', 'Antwort in 24 Stunden'],
  handschrift: ['Pflege bewegt.', 'Wir auch.'],
  handschriftZusatz: 'Persos Personal, Berlin\u2011Wilmersdorf',
  chip: 'Dienste nach deinem Wunschplan',
  bildAlt: 'Lächelnde Pflegefachkraft in blauer Dienstkleidung mit Stethoskop im Stationsflur',
} as const;

export const NETZWERK = {
  /** "200+ Einrichtungen": dieselbe Zahl steht live auf /pflegekraefte
   *  (FuerFachkraeftePage.tsx), im Quiz und auf der Berlin-Seite (KlinikenTicker). */
  label: '200+ Einrichtungen in Berlin',
  eintraege: [
    { icon: 'krankenhaus', text: 'Krankenhäuser' },
    { icon: 'pflegeheim', text: 'Pflegeheime' },
    { icon: 'ambulant', text: 'Ambulante Dienste' },
    { icon: 'intensiv', text: 'Intensivpflege' },
    { icon: 'reha', text: 'Reha-Kliniken' },
  ] as { icon: OrtIconName; text: string }[],
} as const;

export const START = {
  eyebrow: 'Das Wichtigste zuerst',
  h2: 'So arbeitest du bei Persos.',
  /** Wer-ist-Persos-Satz (GEO/AEO): Firma, Art, Ort, Beruf in einem Absatz, frueh auf der Seite. */
  unterzeile:
    'Persos Personal ist ein Personaldienstleister für Pflege in Berlin. Als Pflegefachfrau, Pflegefachmann oder examinierte/r Gesundheits- und Krankenpfleger/in bist du bei uns angestellt und arbeitest in Krankenhäusern, Pflegeheimen und ambulanten Diensten. Du bestimmst deine Dienste, verdienst bis zu 60 % über Tariflohn* und jede Minute wird bezahlt.',
  karten: [
    { icon: 'coins', titel: 'Vergütung', text: 'Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge.' },
    { icon: 'calendar', titel: 'Wunschdienstplan', text: 'Du sagst, wann du arbeitest. Kein Einspringen ohne dein Ja.' },
    { icon: 'map-pin', titel: 'Einsatzorte', text: 'Krankenhaus, Pflegeheim, ambulant oder Intensiv, möglichst nah an deinem Zuhause.' },
    /** Disposition rund um die Uhr: Owner bestaetigt 08.10.2026. */
    { icon: 'people', titel: 'Feste Ansprechperson', text: 'Für alles, was deinen Einsatz betrifft. Die Disposition erreichst du rund um die Uhr.' },
  ],
} as const;

export const BENTO = {
  eyebrow: 'Deine Vorteile',
  h2: ['Dein freier Tag bleibt frei.', 'Deine Dienste planst du selbst.'],
  dienstplan: {
    label: 'Wunschdienstplan',
    titel: 'Dein Wunschdienstplan',
    tage: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
    aktiverTag: 'Fr',
    schichten: [
      { name: 'Frühdienst', zeit: '06:00 – 14:00', an: true },
      { name: 'Spätdienst', zeit: '14:00 – 22:00', an: true },
      { name: 'Nachtdienst', zeit: '22:00 – 06:00', an: false },
    ],
    hinweis: 'Beispiel, keine Dienstbuchung.',
    /** DreiWahrheiten.tsx:19, BerlinFAQ.tsx (Wunschdienstplan). */
    text: 'Früh, Spät oder Nacht, Wochentage oder Wochenende, Vollzeit oder Teilzeit. Was nicht in deinem Wunschdienstplan steht, wird nicht von dir erwartet.',
  },
  karten: [
    {
      id: 'verguetung',
      icon: 'coins',
      titel: 'Außertarifliche Vergütung',
      text: 'Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge für Nacht-, Sonn- und Feiertagsdienste.',
    },
    {
      id: 'einsatz',
      icon: 'hospital',
      titel: 'Vielfältige Einsatzbereiche',
      text: 'Krankenhaus, Pflegeheim, ambulante Pflege oder Intensivpflege. Wohnortnahe Einsätze haben Vorrang.',
      motiv: ['Krankenhaus', 'Pflegeheim', 'Ambulant', 'Intensiv'],
    },
    {
      id: 'betreuung',
      icon: 'headset',
      titel: 'Persönliche Betreuung',
      /** BerlinFAQ.tsx (Krankmeldung bei Persos, nicht bei der Einrichtung). */
      text: 'Eine feste Ansprechperson für alles, von der Einsatzplanung bis zur Krankmeldung. Du meldest dich bei uns, nicht bei der Einrichtung.',
      /** trust.ts:80: Disposition rund um die Uhr erreichbar. */
      motiv: ['Disposition 24/7 erreichbar', 'auch am Wochenende und an Feiertagen'],
    },
  ],
  /** Ersetzt "Wertschaetzung erleben" (verbotenes Wort). Beleg: DreiWahrheiten.tsx:9-12, TV GVP. */
  navy: {
    titel: 'Jede Minute wird bezahlt.',
    text: 'Ab der ersten Minute nach TV GVP, auch die Übergabe.',
  },
  cta: { text: 'Jetzt als Pflegefachkraft bewerben', href: '#bewerbung', zusatz: 'Dauert 2 Minuten.' },
} as const;

/**
 * S6 Verguetungs-Buehne (Runde 3, Owner 26.09.2026: "muss ein Banger werden").
 * Scrollytelling nach Immo Homies /denkmal: die Buehne klebt, der Text scrollt, der
 * Absatz an der Leselinie schaltet den Takt. Die Saeule baut sich Stein fuer Stein
 * bis zur Marke "bis zu +60 %" auf; dann zaehlt die Zahl, dann packt "Dein Paket"
 * Extra fuer Extra, am Ende wird das Paket zur Bewerbungskarte (Runde 4). Kein
 * Foto, kein Zitat in der Buehne.
 *
 * Belege: "bis zu 60 % ueber Tariflohn*" PERSOS_STANDARD.md:326 (nur mit Sternchen,
 * "inkl. steuerfreier Zuschlaege" immer dabei); "aussertariflich nur Fachkraefte"
 * PERSOS_STANDARD.md 6.1; § 3b EStG ist die Norm fuer steuerfreie Zuschlaege fuer
 * Sonntags-, Feiertags- und Nachtarbeit (NICHT § 3 Nr. 31, das steht falsch in
 * PERSOS_STANDARD.md:337, Owner-Entscheid O7). Die Saeule ist schematisch: keine
 * Eurobetraege, keine Anteile; nur Basis 100 und Marke +60.
 */
export const VERGUETUNG = {
  eyebrow: 'Dein Einkommen',
  h2: 'So setzt sich dein Gehalt zusammen.',
  unterzeile:
    'Dein Gehalt setzt sich aus drei Bausteinen zusammen. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Berufserfahrung ab.',
  karte: {
    klein: 'Vergütung Pflegefachkraft (m/w/d)',
    vor: 'bis zu',
    ziffer: 60,
    mittel: 'über Tariflohn*',
    zusatz: 'inklusive steuerfreier Zuschläge',
  },
  /** Von unten nach oben in der Saeule. */
  bausteine: [
    { kurz: 'Grundlohn', lang: 'Grundlohn nach TV\u00a0GVP' },
    { kurz: 'Außertariflich', lang: 'Außertarifliche Bestandteile' },
    { kurz: 'Zuschläge', lang: 'Steuerfreie Zuschläge (§ 3b EStG)' },
  ],
  marke: 'bis zu +60 %',
  basis: 'Tariflohn',
  schema: 'Schematische Darstellung',
  /** Ein Absatz je Takt; Takt 3 ist der Hoehepunkt, Takt 5 das Finale mit CTA. */
  takte: [
    { kicker: 'Das Fundament', text: 'Du startest auf dem Grundlohn nach TV GVP. Die Höhe hängt von Qualifikation, Einsatzbereich und Berufserfahrung ab.' },
    { kicker: 'Obendrauf', text: 'Als examinierte Pflegefachkraft bekommst du außertarifliche Bestandteile zusätzlich zum Tariflohn.' },
    { kicker: 'Steuerfrei', text: 'Für Nacht-, Sonn- und Feiertagsdienste gibt es Zuschläge, im gesetzlichen Rahmen steuerfrei nach § 3b EStG.' },
    { kicker: 'Zusammen', text: 'Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge.' },
    { kicker: 'Und dazu', text: 'Dazu kommen fünf Extras.' },
    /** Runde 5: der Text von Takt 5 wiederholt die Karte nicht, er ergaenzt sie. */
    { kicker: 'Deine Bewerbung', text: 'In 2 Minuten erledigt.' },
  ],
  /**
   * Takt 4 "Dein Paket" (Runde 4): jedes Extra eine Karte, eine nach der anderen.
   * Keine Betraege. Belege: jobsData.ts expandableBenefits (GKP), recruitingData.ts:104
   * (BVG-Abo), BENTO.navy + PERSOS_STANDARD.md:335 (jede Minute, TV GVP).
   */
  paketLabel: 'Dein Paket',
  extras: [
    { icon: 'minute', titel: 'Jede Minute bezahlt', text: 'Minutengenau nach TV\u00a0GVP. Auch die Übergabe.' },
    { icon: 'urlaub', titel: 'Urlaubs- und Weihnachtsgeld', text: 'Zusätzlich zum Monatsgehalt.' },
    { icon: 'ticket', titel: 'BVG-Abo bei Vollzeit', text: 'Bus und Bahn in Berlin, bei Vollzeit komplett übernommen.' },
    { icon: 'vorsorge', titel: 'Betriebliche Altersvorsorge', text: 'Vorsorge fürs Alter, direkt über deinen Arbeitgeber.' },
    { icon: 'kita', titel: 'Kita-Zuschuss möglich', text: 'Für Eltern: Zuschuss zu den Betreuungskosten möglich.' },
  ] as { icon: ExtraIconName; titel: string; text: string }[],
  /**
   * Takt 5 "Bewirb dich jetzt" (Runde 4). Ersetzt das KI-Foto mit der echten
   * Google-Bewertung (Owner 26.09.2026: KI-Foto + echte Person passt nicht zusammen).
   * Die Karte zeigt nur Feldnamen, keine Beispieldaten.
   */
  finale: {
    /** Karte in Takt 5: genau die drei Schritte des echten Formulars
     *  (KarriereBewerbung.tsx:48-50 "Basis", "Beruf", "Wünsche"). */
    karte: { kopf: 'Deine Bewerbung', dauer: 'ca. 2 Minuten', zeilen: ['Basis: Name und Kontakt', 'Beruf: Pflegefachkraft', 'Deine Wünsche'] },
    /** Finale-Block nach der Buehne (Runde 5): zentriert, mit Wortmarke. */
    logoAlt: 'Persos Personal',
    kicker: 'Dein nächster Schritt',
    gross: 'Bewirb dich jetzt.',
    text: 'Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation. So weißt du vorher, was du verdienst.',
    mikro: ['Antwort in 24 Stunden'],
  },
  cta: { text: 'Jetzt als Pflegefachkraft bewerben', href: '#bewerbung' },
} as const;

/**
 * Aufklapper "Wie setzt sich unsere Verguetung zusammen?" (Owner 08.10.2026, Rangfolge:
 * 1. 33,05 € gross im Hero, 2. Einordnung "Vergleichswert", 3. Sternchen erklaert,
 * 4. tatsaechlicher Lohn und Bestandteile weiter unten). Die 27,75 € stehen NUR hier,
 * in Fliesstextgroesse, nie im Schema. Bestandteile nur aus Angaben, die schon auf
 * der Seite belegt sind (VERGUETUNG.bausteine, VERGUETUNG.extras).
 */
export const VERGUETUNG_DETAILS = {
  anker: 'verguetung-details',
  h2: 'Wie setzt sich unsere Vergütung zusammen?',
  knopfZu: 'Mehr zur Vergütung',
  knopfOffen: 'Weniger anzeigen',
  /** Owner-Text 08.10.2026, Wort fuer Wort. */
  absatz:
    'Der tatsächliche Bruttostundenlohn kann bei entsprechender Qualifikation, Berufserfahrung, Zusatzqualifikation und Einsatzbereich bis zu 27,75 € pro Stunde betragen. Zusätzlich können steuerfreie bzw. steuerbegünstigte Leistungen und weitere Vergütungsbestandteile hinzukommen.',
  bestandteileTitel: 'Die Bestandteile',
  bestandteile: [
    'Grundlohn nach TV\u00a0GVP',
    'Außertarifliche Bestandteile',
    'Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste (§\u00a03b EStG)',
    'Urlaubs- und Weihnachtsgeld',
    'BVG-Abo bei Vollzeit · Betriebliche Altersvorsorge · Kita-Zuschuss möglich',
  ],
  vergleichTitel: 'Was bedeutet „rechnerischer Bruttovergleichswert“?',
  /** Owner-Text (OTA-Fussnote, allgemeiner Teil). */
  vergleichText:
    'Der rechnerische Bruttovergleichswert berücksichtigt neben der regulären Bruttovergütung zusätzliche steuerfreie bzw. steuerbegünstigte Vergütungsbestandteile und dient der besseren Vergleichbarkeit der Gesamtvergütung. Er stellt keinen tatsächlich ausgezahlten Bruttostundenlohn dar.',
  cta: { text: 'Jetzt als Pflegefachkraft bewerben', href: '#bewerbung' },
} as const;

/** Owner-Frage offen (Vorher/Nachher 2026-10): § 4 PflBG wieder nennen? Standard: nein (Owner 26.09.). */
const PARAGRAF4 = false;

export const AUFGABEN = {
  eyebrow: 'Deine Aufgaben',
  h2: ['Deine Aufgaben als Pflegefachkraft'],
  /** Owner 26.09.2026: Der Satz zu § 4 PflBG ist entfallen ("fuer Bewerber ohne Wert").
   *  Copy-Deck v2 schlaegt ihn wieder vor (Frage auf der Vorher/Nachher-Seite). Bei Ja:
   *  PARAGRAF4 = true setzen; der Waechter in pruefen-mobil-und-links.cjs muss dann mit. */
  unterzeile:
    'Als Pflegefachkraft steuerst du den Pflegeprozess, von der Einschätzung bis zur Evaluation. Planung, Abrechnung und Krankmeldung laufen über uns.',
  eintraege: [
    { icon: 'clipboard', titel: 'Pflegebedarf erheben', text: 'Du stellst fest, welche Pflege ein Mensch braucht, und planst sie.', vorbehalten: PARAGRAF4 },
    { icon: 'route', titel: 'Pflegeprozess steuern', text: 'Du organisierst und gestaltest die Pflege und passt sie an.', vorbehalten: PARAGRAF4 },
    { icon: 'doc-check', titel: 'Durchführen und dokumentieren', text: 'Grund- und Behandlungspflege, lückenlos dokumentiert.', vorbehalten: false },
    { icon: 'seal', titel: 'Qualität sichern', text: 'Du prüfst, ob die Pflege wirkt, und entwickelst sie weiter.', vorbehalten: PARAGRAF4 },
  ],
} as const;

export const EINSATZ = {
  eyebrow: 'Deine Möglichkeiten',
  h2: 'Wo du arbeitest: Krankenhaus, Pflegeheim, ambulant oder Intensiv.',
  /** Beleg "festes Team ueber Monate": FAQ "Dauereinsaetze ueber mehrere Monate moeglich". */
  unterzeile: 'Du sagst uns, welcher Bereich zu dir passt. Wechselnde Einsätze oder ein festes Team über Monate: Du entscheidest.',
  karten: [
    { bild: 'krankenhaus', titel: 'Krankenhaus', text: 'Stationen, Notaufnahme, Funktionsbereiche', alt: 'Modernes Klinikgebäude an einem sonnigen Tag' },
    { bild: 'pflegeheim', titel: 'Pflegeheim', text: 'Langzeitpflege mit festen Teams', alt: 'Pflegekraft hält die Hand einer lächelnden Bewohnerin im Aufenthaltsraum' },
    { bild: 'ambulant', titel: 'Ambulante Pflege', text: 'Versorgung zu Hause, planbare Touren', alt: 'Pfleger misst bei einem älteren Herrn zu Hause den Blutdruck' },
    { bild: 'intensiv', titel: 'Intensiv & Fachbereiche', text: 'ITS, Beatmung, OP, Onkologie', alt: 'Zwei Pflegekräfte kontrollieren Monitor und Infusionspumpe auf der Intensivstation' },
  ],
} as const;

export const BERLIN = {
  eyebrow: 'Berlin, deine Stadt',
  h2: 'Du wählst deinen Bezirk.',
  text: 'Sag uns, in welchem Bezirk du arbeiten möchtest und wo lieber nicht.',
  bezirke: [
    'Mitte', 'Friedrichshain-Kreuzberg', 'Pankow', 'Charlottenburg-Wilmersdorf',
    'Spandau', 'Steglitz-Zehlendorf', 'Tempelhof-Schöneberg', 'Neukölln',
    'Treptow-Köpenick', 'Marzahn-Hellersdorf', 'Lichtenberg', 'Reinickendorf',
  ],
  cta: { text: 'Wunschbezirk angeben', href: '#bewerbung' },
  bildAlt: 'Berliner Skyline mit Fernsehturm und Spree zur blauen Stunde',
} as const;

export const STIMMEN = {
  eyebrow: 'Echte Erfahrungen',
  h2: 'Das sagen Pflegekräfte über Persos.',
  /** Copy-Deck K4 (Bewertungen umsortieren) bewusst NICHT umgesetzt: Der Fuss der Bewertungen
   *  sagt zu "Wir zeigen jede Bewertung ... Wir koennen sie weder auswaehlen noch veraendern"
   *  (GoogleReviews.astro). Umsortieren waere Auswaehlen (§ 5b Abs. 3 UWG). 09.10.2026. */
} as const;

export const SCHRITTE = {
  eyebrow: 'Dein Weg zu Persos',
  h2: 'In vier Schritten zum ersten Dienst.',
  unterzeile: 'Bei jedem Schritt entscheidest du.',
  /** Zeitangaben: adsFaqs, pflege-jobs-berlin.astro:27. "2 Minuten": 4 Textfelder mit
   *  zusammen ~40 Zeichen, Berufsgruppe und Arbeitsmodell vorbelegt, eine Checkbox. */
  eintraege: [
    { icon: 'bewerbung', badge: '2 Minuten', titel: 'Bewerbung', text: 'In 2 Minuten online, ohne Anschreiben und ohne Lebenslauf.' },
    { icon: 'gespraech', badge: 'in 24 Stunden', titel: 'Persönliches Gespräch', text: 'Wir rufen dich an und klären deine Wünsche: Dienste, Bezirk, Stunden.' },
    { icon: 'einsatz', badge: 'gemeinsam', titel: 'Passender Einsatz', text: 'Du bekommst Einsätze, die zu deinem Wunschdienstplan passen. Du entscheidest.' },
    { icon: 'start', badge: 'oft in 48 Stunden', titel: 'Dein Start', text: 'Viele starten innerhalb von 48 Stunden nach dem Gespräch.' },
  ],
  cta: { text: 'Jetzt als Pflegefachkraft bewerben', href: '#bewerbung' },
} as const;

export const VORAUSSETZUNGEN = {
  eyebrow: 'Qualifikation',
  h2: 'Das bringst du mit.',
  unterzeile: 'Damit wir dich passend einsetzen können, brauchen wir:',
  liste: [
    'Abgeschlossene Ausbildung als Pflegefachfrau oder Pflegefachmann nach Pflegeberufegesetz oder als Gesundheits- und Krankenpfleger/in, Gesundheits- und Kinderkrankenpfleger/in oder Altenpfleger/in',
    'Gültige Berufserlaubnis. Bei einem Abschluss aus dem Ausland: Anerkennung durch das LAGeSo Berlin',
    'Deutschkenntnisse für den Stationsalltag',
    'Berufserfahrung von Vorteil, je nach Einsatzbereich',
    'Fachweiterbildung, z. B. Intensiv, Anästhesie oder OP, ist ein Plus',
  ],
  bildAlt: 'Pfleger in blauer Dienstkleidung mit verschränkten Armen im Klinikflur',
} as const;

export interface FaqEintrag {
  frage: string;
  antwort: string;
  /** Sprungziel fuer Links von aussen (Kampagnen); auf der Seite selbst verlinkt nichts hierher. */
  id?: string;
  /** Antwort im FAQ-Schema, wenn die sichtbare Antwort Lohnwerte traegt (die gehoeren nie ins Schema). */
  schemaAntwort?: string;
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Häufige Fragen zum Job als Pflegefachkraft in Berlin.',
  unterzeile: 'Direkte Antworten auf das, was Pflegefachkräfte uns am häufigsten fragen.',
  eintraege: [
    {
      frage: 'Wie viel verdiene ich als Pflegefachkraft bei Persos?',
      antwort:
        'Du bekommst bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge. Dein Gehalt besteht aus einem Grundlohn nach TV GVP, außertariflichen Bestandteilen und Zuschlägen für Nacht-, Sonn- und Feiertagsarbeit. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Erfahrung ab. Vor der Unterschrift bekommst du eine klare Gehaltssimulation. Wie sich deine Vergütung zusammensetzt, steht weiter oben unter „Mehr zur Vergütung“.',
      schemaAntwort:
        'Dein Gehalt besteht aus einem Grundlohn nach TV GVP, außertariflichen Bestandteilen und Zuschlägen für Nacht-, Sonn- und Feiertagsarbeit. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Erfahrung ab. Vor der Unterschrift bekommst du eine klare Gehaltssimulation.',
    },
    {
      id: 'faq-wunschdienstplan',
      frage: 'Kann ich meine Dienstzeiten selbst bestimmen?',
      antwort:
        'Ja. Du sagst uns, ob du früh, spät oder nachts arbeiten möchtest, an Wochentagen oder am Wochenende, in Vollzeit oder Teilzeit. Wir planen danach. Einsätze, die dir nicht passen, lehnst du ohne Begründung ab. Kein Einspringen ohne deine ausdrückliche Zustimmung.',
    },
    {
      frage: 'Bin ich bei Persos fest angestellt?',
      /** "unbefristet ab Tag 1" bewusst nicht: widerspruechlich im Repo, Owner-Entscheid O4. */
      antwort:
        'Ja. Du bist bei Persos sozialversicherungspflichtig angestellt, mit Renten-, Kranken- und Arbeitslosenversicherung. Persos bleibt dein Arbeitgeber, auch wenn du in verschiedenen Einrichtungen arbeitest. Das nennt man Arbeitnehmerüberlassung oder Zeitarbeit.',
    },
    {
      frage: 'Kostet mich das etwas?',
      antwort: 'Nein. Du zahlst nichts. Persos wird von den Einrichtungen bezahlt, in denen du arbeitest.',
    },
    {
      frage: 'Wie schnell bekomme ich eine Rückmeldung?',
      antwort:
        'Innerhalb von 24 Stunden meldet sich dein Persos-Team. Viele Pflegekräfte haben ihren ersten Einsatz innerhalb von 48 Stunden nach dem Gespräch.',
    },
    {
      frage: 'Welche Zuschläge werden bezahlt?',
      antwort:
        'Für Nacht-, Sonn- und Feiertagsdienste bekommst du Zuschläge zusätzlich zur Grundvergütung. Im gesetzlichen Rahmen sind sie steuerfrei (§ 3b EStG). Dazu kommen Urlaubs- und Weihnachtsgeld.',
    },
    {
      frage: 'Was ist der Unterschied zwischen Pflegefachfrau/-mann und Gesundheits- und Krankenpfleger/in?',
      antwort:
        'Seit 2020 heißt der Abschluss der generalistischen Pflegeausbildung Pflegefachfrau oder Pflegefachmann (Pflegeberufegesetz). Frühere Abschlüsse wie Gesundheits- und Krankenpfleger/in oder Altenpfleger/in bleiben voll gültig. Mit jedem dieser Abschlüsse kannst du dich bei Persos bewerben. Wo du eingesetzt wirst, besprechen wir im Gespräch.',
    },
    {
      frage: 'Was passiert, wenn ich krank bin oder Urlaub möchte?',
      /** Bewusst NICHT "Lohnfortzahlung ab Tag 1": § 3 Abs. 3 EFZG, vier Wochen Wartezeit (Defekt D2).
       *  Disposition rund um die Uhr: Owner 08.10.2026. */
      antwort:
        'Du meldest dich bei uns, nicht bei der Einrichtung. Wir organisieren den Rest. Die Lohnfortzahlung im Krankheitsfall gilt nach dem Entgeltfortzahlungsgesetz, wie bei jedem Arbeitgeber. Deinen Urlaub planst du direkt mit uns. Unser Büro ist Mo bis Fr von 9 bis 17 Uhr besetzt, die Disposition erreichst du rund um die Uhr.',
    },
    {
      frage: 'Ich habe meinen Abschluss im Ausland gemacht. Kann ich mich bewerben?',
      antwort:
        'Ja, sobald du eine Berufserlaubnis für Deutschland hast. In Berlin ist dafür das Landesamt für Gesundheit und Soziales (LAGeSo) zuständig. Außerdem brauchst du Deutschkenntnisse für den Stationsalltag.',
    },
    {
      frage: 'In welchen Einrichtungen arbeite ich?',
      antwort:
        'In Berliner Krankenhäusern, Pflegeheimen, ambulanten Diensten und in der Intensivpflege. Wohnortnahe Einsätze haben Vorrang. Wenn du ein festes Team möchtest, sind auch Dauereinsätze über mehrere Monate möglich.',
    },
    {
      frage: 'Was bedeutet „rechnerischer Bruttovergleichswert“?',
      antwort:
        'Er zeigt, was deine Vergütung im Vergleich wert ist, wenn man steuerfreie Bestandteile in Brutto umrechnet. Er ist kein ausgezahlter Stundenlohn. Wie sich deine Vergütung zusammensetzt, steht unter „Mehr zur Vergütung“.',
    },
  ] satisfies FaqEintrag[],
} as const;

export const BEWERBUNG = {
  eyebrow: 'Jetzt bewerben',
  h2: ['Bewirb dich in 2 Minuten.'],
  text: 'Ohne Anschreiben. Ohne Lebenslauf. Wir rufen dich innerhalb von 24 Stunden an.',
  chips: ['In 2 Minuten', 'Unverbindlich', 'Vertraulich behandelt'],
  /** Muss exakt einem Wert aus src/lib/berufsgruppen.ts entsprechen, sonst verwirft HubSpot ihn. */
  berufsgruppe: 'Pflegefachkraft (3-jährig)',
  bildAlt: 'Freundliche Pflegefachkraft mit Stethoskop vor hellblauem Hintergrund',
} as const;

export const SCHLUSS = {
  h2: ['Noch Fragen? Ruf uns an', 'oder bewirb dich direkt.'],
  cta: { text: 'Jetzt als Pflegefachkraft bewerben', href: '#bewerbung' },
  anruf: 'Ruf uns an:',
} as const;

/** Sternchen (`*`, `°`) fuer das Schema entfernen: im JSON-LD gibt es keinen Knopf. */
const ohneStern = (s: string) => s.replace(/[*°]/g, '');

/**
 * Strukturierte Daten der Seite: NUR FAQPage, wortgleich mit der sichtbaren FAQ.
 * - Kein JobPosting: Google erlaubt es nur auf Seiten mit genau einer Stelle; die Stelle
 *   steht unter /jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/ (Grundsatz G3).
 * - Kein BreadcrumbList: die Seite zeigt keine Brotkrumen (Funnel ohne Wege hinaus, G5).
 * - Keine Lohn- oder Vergleichswerte (G4): Antworten mit Zahlen haben eine `schemaAntwort`.
 * Der Flaggschiff-Pruefer (scripts/gate-seo.mjs) haelt das fest.
 */
export function strukturierteDaten() {
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.eintraege.map((e: FaqEintrag) => ({
      '@type': 'Question',
      name: e.frage,
      acceptedAnswer: { '@type': 'Answer', text: ohneStern(e.schemaAntwort ?? e.antwort) },
    })),
  };
  return [faqPage];
}
