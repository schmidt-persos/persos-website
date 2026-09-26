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
 * - Verguetung nur "bis zu 60 % ueber Tariflohn*" mit Sternchen, nie eine
 *   Monats- oder Stundenzahl (Owner-Entscheid 26.09.2026)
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
  /** 149 Zeichen, Grenze 155 (src/lib/seo.ts DESCRIPTION_MAX). Ohne Sternchen, weil im Suchergebnis keine Fussnote steht. */
  description:
    'Pflegefachfrau oder Pflegefachmann in Berlin: außertariflich bezahlt, Wunschdienstplan, jede Minute zählt. Bewirb dich in 2 Minuten ohne Anschreiben.',
  /** Fest, nie Build-Zeit: Google liest datePosted als Veroeffentlichung der Stelle. */
  datePosted: '2026-09-26',
  /** Bis zur Owner-Freigabe nicht im Index. */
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
  eyebrow: 'Für examinierte Pflegekräfte in Berlin',
  h1: ['Pflegefachmann &', 'Pflegefachfrau:', 'Jobs in Berlin.'],
  /** Kurz wie im Seitenstil (FachkraefteHero.tsx: eine Zeile). Der ausfuehrliche
   *  Antwort-Absatz fuer Suchmaschinen steht als Unterzeile in START. */
  lead: 'Wunschdienstplan, bis zu 60 % über Tariflohn* und jede Minute wird bezahlt.',
  ctaPrimaer: { text: 'Jetzt in 2 Minuten bewerben', href: '#bewerbung' },
  /** Wortgleich mit dem Seitenstil unter dem Hero-CTA. */
  mikro: 'Unverbindlich. Ohne Lebenslauf. Ohne Anschreiben.',
  /** "Antwort in 24 Stunden": adsFaqs, pflege-jobs-berlin.astro:27.
   *  Nur Desktop (Mockup-Zeile). Mobil stehen die Aussagen schon im CTA, in der
   *  Mikrozeile und im Badge von Schritt 2 (Runde 3: unter dem Foto entruempelt). */
  haekchen: ['Ohne Anschreiben', 'Ohne Lebenslauf', 'In 2 Minuten', 'Antwort in 24 Stunden'],
  handschrift: ['Pflege bewegt.', 'Wir auch.'],
  handschriftZusatz: 'Gemeinsam für eine starke Pflege in Berlin.',
  chip: 'Mehr Zeit für das, was zählt.',
  bildAlt: 'Lächelnde Pflegefachkraft in blauer Dienstkleidung mit Stethoskop im Stationsflur',
} as const;

export const NETZWERK = {
  label: 'Hier kannst du arbeiten',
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
  h2: 'Alles, was vor deinem Start wichtig ist.',
  /** Antwort in den ersten ~120 Woertern (AEO), vorher der Hero-Lead. */
  unterzeile:
    'Du bist Pflegefachfrau, Pflegefachmann oder examinierte/r Gesundheits- und Krankenpfleger/in? Bei Persos arbeitest du in Berliner Krankenhäusern, Pflegeheimen und ambulanten Diensten. Mit Wunschdienstplan, bis zu 60 % über Tariflohn* inklusive steuerfreier Zuschläge, und jede Minute wird bezahlt.',
  karten: [
    { icon: 'coins', titel: 'Vergütung', text: 'Bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge.' },
    { icon: 'calendar', titel: 'Dienstplanung', text: 'Du sagst, wann du arbeitest. Wir planen danach.' },
    { icon: 'map-pin', titel: 'Einsatzbereiche', text: 'Krankenhaus, Pflegeheim, ambulant oder Intensiv.' },
    /** "rund um die Uhr": trust.ts:80 (Disposition 24/7). */
    { icon: 'people', titel: 'Persönliche Betreuung', text: 'Eine feste Ansprechperson, rund um die Uhr erreichbar.' },
  ],
} as const;

export const BENTO = {
  eyebrow: 'Deine Vorteile bei Persos',
  h2: ['Mehr als nur ein Job.', 'Ein Arbeitsumfeld, das zu dir passt.'],
  dienstplan: {
    label: 'Wunschdienstplan',
    titel: 'Flexible Dienstplanung',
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
    titel: 'Jede Minute zählt.',
    text: 'Bezahlt wird ab der ersten Minute, nach TV GVP. Auch die Übergabe.',
    handschrift: ['Weil du so viel mehr', 'als ein Dienstplan bist.'],
  },
  cta: { text: 'Jetzt bewerben', href: '#bewerbung', zusatz: 'Dauert 2 Minuten. Ohne Lebenslauf.' },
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
  h2: 'Dein Gehalt. Baustein für Baustein.',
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
    { kicker: 'Und dazu', text: 'Mehr als Gehalt. Fünf Extras, die mit dir unterschreiben.' },
    /** Runde 5: der Text von Takt 5 wiederholt die Karte nicht, er ergaenzt sie. */
    { kicker: 'Deine Bewerbung', text: 'In 2 Minuten erledigt. Ohne Lebenslauf, ohne Anschreiben.' },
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
    text: 'Alles, was du hier gesehen hast, beginnt mit einer Bewerbung von 2 Minuten. Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation.',
    mikro: ['Ohne Lebenslauf', 'Ohne Anschreiben', 'Antwort in 24 Stunden'],
  },
  cta: { text: 'Jetzt bewerben', href: '#bewerbung' },
} as const;

export const AUFGABEN = {
  eyebrow: 'Deine Aufgaben',
  h2: ['Dein Beruf. Deine Verantwortung.', 'Unsere Unterstützung.'],
  unterzeile:
    'Als Pflegefachkraft steuerst du den Pflegeprozess, von der Einschätzung bis zur Evaluation. Wir sorgen dafür, dass du dich darauf konzentrieren kannst.',
  eintraege: [
    { icon: 'clipboard', titel: 'Pflegebedarf einschätzen', text: 'Du erhebst den individuellen Pflegebedarf.' },
    { icon: 'route', titel: 'Pflege planen und steuern', text: 'Du organisierst und gestaltest den Pflegeprozess.' },
    { icon: 'doc-check', titel: 'Durchführen und dokumentieren', text: 'Grund- und Behandlungspflege, lückenlos dokumentiert.' },
    { icon: 'seal', titel: 'Qualität sichern', text: 'Du evaluierst die Pflege und entwickelst sie weiter.' },
  ],
} as const;

export const EINSATZ = {
  eyebrow: 'Deine Möglichkeiten',
  h2: 'Vielfältige Einsatzbereiche in Berlin und Umgebung.',
  unterzeile: 'Ob Krankenhaus, Pflegeheim oder ambulante Pflege: Wir finden gemeinsam den Einsatz, der zu dir passt.',
  karten: [
    { bild: 'krankenhaus', titel: 'Krankenhaus', text: 'Stationen, Notaufnahme, Funktionsbereiche', alt: 'Modernes Klinikgebäude an einem sonnigen Tag' },
    { bild: 'pflegeheim', titel: 'Pflegeheim', text: 'Langzeitpflege mit festen Teams', alt: 'Pflegekraft hält die Hand einer lächelnden Bewohnerin im Aufenthaltsraum' },
    { bild: 'ambulant', titel: 'Ambulante Pflege', text: 'Versorgung zu Hause, planbare Touren', alt: 'Pfleger misst bei einem älteren Herrn zu Hause den Blutdruck' },
    { bild: 'intensiv', titel: 'Intensiv & Fachbereiche', text: 'ITS, Beatmung, OP, Onkologie', alt: 'Zwei Pflegekräfte kontrollieren Monitor und Infusionspumpe auf der Intensivstation' },
  ],
} as const;

export const BERLIN = {
  eyebrow: 'Berlin, deine Stadt',
  h2: 'Arbeiten, wo Berlin lebt.',
  text: 'Du sagst uns, in welchem Bezirk du arbeiten möchtest und wo lieber nicht. Wohnortnahe Einsätze haben Vorrang.',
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
} as const;

export const SCHRITTE = {
  eyebrow: 'Dein Weg zu Persos',
  h2: "So einfach geht's.",
  unterzeile: 'Vier Schritte bis zu deinem ersten Dienst. Du entscheidest bei jedem davon.',
  /** Zeitangaben: adsFaqs, pflege-jobs-berlin.astro:27. "2 Minuten": 4 Textfelder mit
   *  zusammen ~40 Zeichen, Berufsgruppe und Arbeitsmodell vorbelegt, eine Checkbox. */
  eintraege: [
    { icon: 'bewerbung', badge: '2 Minuten', titel: 'Bewerbung', text: 'In 2 Minuten online, ohne Anschreiben und ohne Lebenslauf.' },
    { icon: 'gespraech', badge: 'in 24 Stunden', titel: 'Persönliches Gespräch', text: 'Wir rufen dich an und klären deine Wünsche: Dienste, Bezirk, Stunden.' },
    { icon: 'einsatz', badge: 'gemeinsam', titel: 'Passender Einsatz', text: 'Du bekommst Einsätze, die zu deinem Wunschdienstplan passen. Du entscheidest.' },
    { icon: 'start', badge: 'oft in 48 Stunden', titel: 'Dein Start', text: 'Viele starten innerhalb von 48 Stunden nach dem Gespräch.' },
  ],
  cta: { text: 'Schritt 1 starten: jetzt bewerben', href: '#bewerbung' },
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
  handschrift: ['Dein Wissen', 'macht den Unterschied.'],
  bildAlt: 'Pfleger in blauer Dienstkleidung mit verschränkten Armen im Klinikflur',
} as const;

export interface FaqEintrag {
  frage: string;
  antwort: string;
  /** Sprungziel fuer Links von aussen (Kampagnen); auf der Seite selbst verlinkt nichts hierher. */
  id?: string;
}

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Häufige Fragen zum Job als Pflegefachkraft in Berlin.',
  unterzeile: 'Direkte Antworten auf das, was Pflegefachkräfte uns am häufigsten fragen.',
  eintraege: [
    {
      frage: 'Wie viel verdiene ich als Pflegefachkraft bei Persos?',
      antwort:
        'Du bekommst bis zu 60 % über Tariflohn*, inklusive steuerfreier Zuschläge. Dein Gehalt besteht aus einem Grundlohn nach TV GVP, außertariflichen Bestandteilen und Zuschlägen für Nacht-, Sonn- und Feiertagsarbeit. Die genaue Höhe hängt von Qualifikation, Einsatzbereich und Erfahrung ab. Vor der Unterschrift bekommst du eine klare Gehaltssimulation.',
    },
    {
      frage: 'Was ist der Unterschied zwischen Pflegefachfrau/-mann und Gesundheits- und Krankenpfleger/in?',
      antwort:
        'Seit 2020 heißt der Abschluss der generalistischen Pflegeausbildung Pflegefachfrau oder Pflegefachmann (Pflegeberufegesetz). Frühere Abschlüsse wie Gesundheits- und Krankenpfleger/in oder Altenpfleger/in bleiben voll gültig. Bei Persos zählen alle gleich.',
    },
    {
      frage: 'Welche Zuschläge werden bezahlt?',
      antwort:
        'Für Nacht-, Sonn- und Feiertagsdienste bekommst du Zuschläge zusätzlich zur Grundvergütung. Im gesetzlichen Rahmen sind sie steuerfrei (§ 3b EStG). Dazu kommen Urlaubs- und Weihnachtsgeld.',
    },
    {
      frage: 'Bin ich bei Persos fest angestellt?',
      /** "unbefristet ab Tag 1" bewusst nicht: widerspruechlich im Repo, Owner-Entscheid O4. */
      antwort:
        'Ja. Du bist bei Persos sozialversicherungspflichtig angestellt, mit Renten-, Kranken- und Arbeitslosenversicherung. Persos bleibt dein Arbeitgeber, auch wenn du in verschiedenen Einrichtungen arbeitest.',
    },
    {
      id: 'faq-wunschdienstplan',
      frage: 'Kann ich meine Dienstzeiten selbst bestimmen?',
      antwort:
        'Ja. Du sagst uns, ob du früh, spät oder nachts arbeiten möchtest, an Wochentagen oder am Wochenende, in Vollzeit oder Teilzeit. Wir planen danach. Einsätze, die dir nicht passen, lehnst du ohne Begründung ab. Kein Einspringen ohne deine ausdrückliche Zustimmung.',
    },
    {
      frage: 'In welchen Einrichtungen arbeite ich?',
      antwort:
        'In Berliner Krankenhäusern, Pflegeheimen, ambulanten Diensten und in der Intensivpflege. Wohnortnahe Einsätze haben Vorrang. Wenn du ein festes Team möchtest, sind auch Dauereinsätze über mehrere Monate möglich.',
    },
    {
      frage: 'Was passiert, wenn ich krank bin oder Urlaub möchte?',
      /** Bewusst NICHT "Lohnfortzahlung ab Tag 1": § 3 Abs. 3 EFZG, vier Wochen Wartezeit (Defekt D2). */
      antwort:
        'Du meldest dich bei uns, nicht bei der Einrichtung. Wir organisieren den Rest. Die Lohnfortzahlung im Krankheitsfall gilt nach dem Entgeltfortzahlungsgesetz, wie bei jedem Arbeitgeber. Deinen Urlaub planst du direkt mit uns.',
    },
    {
      frage: 'Ich habe meinen Abschluss im Ausland gemacht. Kann ich mich bewerben?',
      antwort:
        'Ja, sobald du eine Berufserlaubnis für Deutschland hast. In Berlin ist dafür das Landesamt für Gesundheit und Soziales (LAGeSo) zuständig. Außerdem brauchst du Deutschkenntnisse für den Stationsalltag.',
    },
    {
      frage: 'Kostet mich die Vermittlung etwas?',
      antwort: 'Nein. Für dich ist alles kostenlos. Wir werden von den Einrichtungen bezahlt.',
    },
    {
      frage: 'Wie schnell bekomme ich eine Rückmeldung?',
      antwort:
        'Innerhalb von 24 Stunden meldet sich dein Persos-Team. Viele Pflegekräfte haben ihren ersten Einsatz innerhalb von 48 Stunden nach dem Gespräch.',
    },
  ] satisfies FaqEintrag[],
} as const;

export const BEWERBUNG = {
  eyebrow: 'Jetzt bewerben',
  h2: ['Dein nächster Schritt wartet.', 'Bewirb dich in 2 Minuten.'],
  text: 'Ohne Anschreiben. Ohne Lebenslauf. Wir melden uns innerhalb von 24 Stunden.',
  chips: ['In 2 Minuten', 'Ohne Anschreiben', 'Vertraulich behandelt'],
  /** Muss exakt einem Wert aus src/lib/berufsgruppen.ts entsprechen, sonst verwirft HubSpot ihn. */
  berufsgruppe: 'Pflegefachkraft (3-jährig)',
  bildAlt: 'Freundliche Pflegefachkraft mit Stethoskop vor hellblauem Hintergrund',
} as const;

export const SCHLUSS = {
  h2: ['Gemeinsam für eine starke Pflege.', 'Werde Teil von Persos.'],
  cta: { text: 'Jetzt bewerben', href: '#bewerbung' },
  anruf: 'oder ruf uns an:',
  handschrift: ['Pflege bewegt.', 'Wir auch.'],
} as const;

/** Sternchen fuer das Schema entfernen: im JSON-LD gibt es keinen Knopf. */
const ohneStern = (s: string) => s.replace(/\*/g, '');

const BASIS = 'https://www.persos-personal.de';

export function strukturierteDaten() {
  const url = BASIS + SEITE.pfad;
  const beschreibung = [
    `<p>${ohneStern(HERO.lead)}</p>`,
    '<h3>Deine Aufgaben</h3><ul>',
    ...AUFGABEN.eintraege.map((a) => `<li>${a.titel}: ${a.text}</li>`),
    '</ul><h3>Das bringst du mit</h3><ul>',
    ...VORAUSSETZUNGEN.liste.map((l) => `<li>${l}</li>`),
    '</ul><h3>Das bieten wir</h3><ul>',
    ...VERGUETUNG.extras.map((e) => `<li>${e.titel}</li>`),
    '<li>Wunschdienstplan: kein Einspringen ohne deine Zustimmung</li>',
    '</ul>',
  ].join('');

  const jobPosting = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: 'Pflegefachkraft (m/w/d), Pflegefachfrau / Pflegefachmann',
    description: beschreibung,
    identifier: { '@type': 'PropertyValue', name: 'PERSOS Personal Services GmbH', value: 'pflegefachkraft-berlin' },
    directApply: true,
    datePosted: SEITE.datePosted,
    employmentType: ['FULL_TIME', 'PART_TIME'],
    // Kein baseSalary: es gibt keine belegte Zahl (Owner-Entscheid 26.09.2026).
    hiringOrganization: {
      '@type': 'Organization',
      name: 'PERSOS Personal Services GmbH',
      sameAs: BASIS,
      logo: `${BASIS}/og-persos.png`,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: KONTAKT.strasse,
        addressLocality: 'Berlin',
        addressRegion: 'Berlin',
        postalCode: '10719',
        addressCountry: 'DE',
      },
    },
    occupationalCategory: '29-1141.00 Registered Nurses',
    url,
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.eintraege.map((e) => ({
      '@type': 'Question',
      name: e.frage,
      acceptedAnswer: { '@type': 'Answer', text: ohneStern(e.antwort) },
    })),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: BASIS },
      { '@type': 'ListItem', position: 2, name: 'Pflegekräfte', item: `${BASIS}/pflegekraefte` },
      { '@type': 'ListItem', position: 3, name: 'Pflegefachkraft in Berlin', item: url },
    ],
  };

  return [jobPosting, faqPage, breadcrumb];
}
