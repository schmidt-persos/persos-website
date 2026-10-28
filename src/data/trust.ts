import { euroKurz, STARTSEITE_WERT } from './gehaelter';

/**
 * Die eine Quelle fuer die beiden Vertrauens-Sektionen der Startseite:
 * "Zahlen, die fuer sich sprechen" und "Was dich bei uns erwartet".
 *
 * WARUM DIESE DATEI: Bisher trugen StatsSection.tsx und TrustBadges.tsx ihre
 * Zahlen und Texte fest im Markup. "120.000" steht an acht Stellen im Repo,
 * "100+ Kooperationspartner" an zwei — und die beiden Stellen widersprechen
 * PERSOS_STANDARD.md:336 ("200+ Einrichtungen") sowie der FAQ auf
 * FuerFachkraeftePage.tsx:437 ("ueber 200 Partnereinrichtungen"). Wer eine Zahl
 * aendert, muss wissen, wo sie ueberall steht. Fuer diese zwei Sektionen ist
 * das ab hier eine Stelle.
 *
 * OFFEN (Owner): 100+ oder 200+? Hier steht bewusst der konservativere Wert,
 * bis das entschieden ist. Ebenso der Zeitbezug zu den 120.000 Schichten.
 *
 * WORTLAUT LOHN (Geschaeftsfuehrung 14.10.2026): keine Prozentangabe ("60 % ueber
 * Tarif" ist entfallen), sondern der hoechste Hoechstwert aus gehaelter.ts mit
 * Sternchen auf das Gesamtverguetungsmodell (PayAsterisk) — dieselbe Zahl wie im
 * Hero der Startseite.
 *
 * LINKZIELE: nur gemessene Anker. Auf /pflegekraefte existiert allein
 * id="bewerbung", auf /einrichtungen id="anfrage" / "arbeitnehmerueberlassung"
 * / "coaching". Kein Sprungziel wird erfunden.
 */

export interface TrustLink {
  /** Sprechend statt "Mehr erfahren" — acht gleichlautende Links sind unbrauchbar. */
  text: string;
  href: string;
}

export interface StatEintrag {
  id: string;
  /** Zielwert der Zaehlung. Fehlt er, steht `statisch` im Markup. */
  end?: number;
  statisch?: string;
  prefix?: string;
  suffix?: string;
  label: string;
  text: string;
  /** Fassung in der Sie-Form fuer die Einrichtungen-Seite (dort spricht die Seite ihre Leser mit Sie an). */
  textSie?: string;
  link?: TrustLink;
}

export const STATS_KOPF = {
  label: 'Persos in Zahlen',
  titel: 'Zahlen, die für sich sprechen',
  unterzeile: 'Mehr als nur Vermittlung – wir bringen Menschen in der Pflege zusammen.',
  notiz: ['Pflege bewegt', 'Menschen.'],
} as const;

export const STATS: readonly StatEintrag[] = [
  {
    id: 'schichten',
    end: 120000,
    suffix: '+',
    label: 'Schichten besetzt',
    text: 'Weil hinter jeder Schicht ein Mensch steht: Dank dir und unserem Netzwerk sorgen wir täglich für eine verlässliche Versorgung in Pflegeeinrichtungen und Kliniken.',
    textSie: 'Weil hinter jeder Schicht ein Mensch steht: Mit unserem Netzwerk sorgen wir täglich für eine verlässliche Versorgung in Pflegeeinrichtungen und Kliniken.',
  },
  {
    id: 'partner',
    end: 100,
    suffix: '+',
    label: 'Kooperationspartner',
    text: 'Wir arbeiten mit Pflegeeinrichtungen, Kliniken und sozialen Trägern in ganz Deutschland zusammen.',
    link: { text: 'Für Einrichtungen: so arbeiten wir zusammen', href: '/einrichtungen/' },
  },
  {
    id: 'besetzung',
    end: 48,
    prefix: '<',
    suffix: 'h',
    label: 'Besetzungszeit',
    text: 'Von der Anfrage bis zum Einsatz – wir kümmern uns schnell und unkompliziert.',
    link: { text: 'Einsatz anfragen', href: '/einrichtungen/#anfrage' },
  },
  {
    id: 'hotline',
    statisch: '24/7',
    label: 'Notfall-Hotline',
    text: 'Unsere Disposition ist rund um die Uhr erreichbar – auch an Wochenenden und Feiertagen.',
    link: { text: 'Kontakt und Erreichbarkeit', href: '/kontakt/' },
  },
];

/** Die vier Kategorien der großen Karte. Keine Einrichtungsnamen, keine Logos. */
export const NETZWERK = ['Pflegeeinrichtungen', 'Kliniken', 'Reha-Zentren', 'Ambulante Dienste'] as const;

export interface BenefitEintrag {
  id: string;
  /** Klein ueber der Zahl, z. B. "bis zu". Gehoert zur Aussage, nicht zur Zierde. */
  vorsatz?: string;
  highlight: string;
  /** Sternchen auf das Gesamtverguetungsmodell (PayAsterisk). */
  sternchen?: boolean;
  titel: string;
  text: string;
}

export const BENEFITS_KOPF = {
  label: 'Deine Benefits bei Persos',
  titel: 'Was dich bei uns erwartet',
  unterzeile:
    'Mehr als nur ein Job. Wir schaffen Rahmenbedingungen, in denen du dich fachlich, persönlich und finanziell weiterentwickeln kannst.',
  notiz: ['Mehr als ein Job.', 'Dein nächster Schritt.'],
  cta: { text: 'Alle Leistungen für Pflegekräfte', href: '/pflegekraefte/' },
} as const;

export const BENEFITS: readonly BenefitEintrag[] = [
  {
    id: 'verguetung',
    vorsatz: 'bis zu',
    highlight: `${euroKurz(STARTSEITE_WERT)} pro Stunde`,
    sternchen: true,
    titel: 'Top-Bezahlung',
    text: 'Du erhältst eine Vergütung deutlich über dem Marktdurchschnitt – für deine wertvolle Arbeit.',
  },
  {
    id: 'zuschlaege',
    highlight: 'Nacht, Sonntag & Feiertag',
    titel: 'Zuschläge',
    text: 'Du erhältst attraktive Nacht-, Sonntags- und Feiertagszuschläge – zusätzlich zur Grundvergütung.',
  },
  {
    id: 'dienstwahl',
    highlight: '100 % frei',
    titel: 'Dienstwahl',
    text: 'Du entscheidest selbst, wann, wo und wie viel du arbeitest – passend zu deinem Leben.',
  },
  {
    id: 'sonderzahlungen',
    highlight: '2×/Jahr',
    titel: 'Urlaubs- & Weihnachtsgeld',
    text: 'Du erhältst Urlaubs- und Weihnachtsgeld als Standard – kein Verhandeln nötig.',
  },
];
