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
 * - LOHN (Owner 16.10.2026, „Homepage: Vergütung transparent erklärt“, Beispiel 2 Pflegefachkraft):
 *   "Bis zu 32,00 €" = reguläre Bruttoverguetung bis zu 28,50 € + zusaetzlicher Netto-Vorteil als rechnerischer
 *   Bruttovergleichswert bis zu 3,50 € (14 € ÷ 8 Std. = 1,75 € netto × 2; Text 19.10.2026, Woerter VMA/
 *   Verpflegungsmehraufwand nie sichtbar). Direkt an JEDER Zahl steht "rechnerischer Bruttovergleichswert*" — das
 *   Sternchen am Begriff, nicht an der Zahl (Text 19.10.2026; Blickfang, § 5 UWG),
 *   die Lohnbausteine mit allen Werten stehen im Aufklapper (LOHNBAUSTEINE). Ersetzt "Bis zu ca. 33,05 €°"
 *   (Owner 08.10.) und Bens Nein zum Aufklapper (09.10.). Gutschein/OePNV sind NICHT eingerechnet.
 *   Keiner dieser Werte steht in den strukturierten Daten (scripts/gate-pfk-lohn.mjs, gate-seo.mjs).
 * - Copy-Deck v2: docs/AUFTRAG-2026-10-08-flaggschiff-pflegefachkraft.md, Abschnitt 10.
 * - Du-Form, "Wunschdienstplan" in einem Wort
 *
 * Ein `*` im Text wird von <PfkText> durch den Knopf ersetzt, der das Hinweis-Fenster
 * "Hinweis zum Bruttovergleichswert" (Variante vergleichswert-pfk) oeffnet.
 *
 * Belege der Fakten (Datei:Zeile) stehen am jeweiligen Eintrag.
 */
import type { OrtIconName, ExtraIconName } from '@/components/pflegefachkraft/pfk-icon-namen';
import { FREIGABE, STERN_TITEL, STERN_TEXT, STERN_BEISPIEL, STERN_SCHLUSS, ZUSCHLAEGE_NICHT_ENTHALTEN } from './pflegefachkraft-stern';
import { LOHN, TARIF_QUELLE, sternAbsaetze, nettoProStunde, EINORDNUNG_FACHKRAFT_STERN, NETTO_STUNDEN_PRO_TAG, UMRECHNUNGSFAKTOR } from './lohnbausteine';

export const SEITE = {
  pfad: '/pflegekraefte/pflegefachkraft/berlin',
  /** 36 Zeichen, Grenze 60 (src/lib/seo.ts TITLE_MAX). Owner 16.10.2026: „Pflegefachkraft“ statt „Pflegefachmann & Pflegefachfrau“. */
  title: 'Pflegefachkraft Jobs Berlin | PERSOS',
  /** 144 Zeichen, Grenze 155 (src/lib/seo.ts DESCRIPTION_MAX). Ohne Sternchen, weil im Suchergebnis keine Fussnote steht. */
  description:
    'Pflegefachfrau oder Pflegefachmann in Berlin: außertariflich bezahlt, Wunschdienstplan, kein Einspringen ohne dein Ja. Bewirb dich in 2 Minuten.',
  /** Freigegeben: Ben 09.10.2026 (Vorher/Nachher), Auftrag 2026-10-08 Phase 4. */
  noIndex: false,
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

/** Betrag deutsch: 32 -> "32,00 €"; ganze Tagespauschalen (14) ohne Nachkommastellen, wie im Owner-Text. */
const eur = (n: number, ganz = false) =>
  (ganz && Number.isInteger(n) ? n.toLocaleString('de-DE') : n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + ' €';

/**
 * Lohnbausteine (Owner 16.10.2026, Beispiel 2 Pflegefachkraft), Wort fuer Wort; Gedankenstriche als
 * Satzzeichen durch Kommas ersetzt (PERSOS_STANDARD 6.1).
 * Tarif: GVP-Entgelttabelle des Tarifverbands, EG 5 = 20,27 €, gueltig 01.09.2026 bis 31.03.2027
 * (gelesen 16.10.2026, Quelle unten). Werte seit 19.10.2026 aus src/data/lohnbausteine.ts (Sheet-Zeile KS/KP). Die 3,50 € sind ein INTERNER Vergleichswert von Persos, keine
 * Steuerformel (Owner-Hinweis 16.10.). Vor dem Livegang stimmt die Lohnbuchhaltung die Darstellung ab.
 */
export const LOHNBAUSTEINE = {
  tarif: LOHN.ks.tarif,
  tarifEG: LOHN.ks.tarifEG,
  tarifStand: TARIF_QUELLE.stand,
  tarifQuelle: TARIF_QUELLE.href,
  regulaerBisZu: LOHN.ks.qualifikation,
  vmaTagBisZu: LOHN.ks.vma!.tagBisZu,
  vmaVergleichBisZu: LOHN.ks.vma!.vergleichBisZu,
} as const;

/** Der rechnerische Bruttovergleichswert: jede "32,00 €" der Seite entsteht hier. */
export const VERGLEICHSWERT = Math.round((LOHNBAUSTEINE.regulaerBisZu + LOHNBAUSTEINE.vmaVergleichBisZu) * 100) / 100;
const BIS_ZU = `bis zu ${eur(VERGLEICHSWERT)}`;
/** Einordnung in der Karte (Reihenfolge wie 16.10.), Sternchen am Begriff (Text 19.10.2026). */
const EINORDNUNG = 'rechnerischer Bruttovergleichswert* pro Stunde';

/** Inhalt des Aufklappers "Mehr zur Vergütung – die Lohnbausteine" (Owner 16.10.2026, Beispiel 2). */
export const LOHNBAUSTEINE_TEXT = {
  anker: 'lohnbausteine',
  knopfZu: 'Mehr zur Vergütung – die Lohnbausteine',
  knopfOffen: 'Weniger anzeigen',
  titel: 'So setzt sich der Vergleichswert zusammen',
  punkte: [
    {
      titel: 'Tarifliche Grundvergütung',
      betrag: `${eur(LOHNBAUSTEINE.tarif)} brutto pro Stunde`,
      absaetze: [`Grundlage ist die GVP-Entgeltgruppe ${LOHNBAUSTEINE.tarifEG}.`],
      quelle: { text: `Quelle: GVP-Entgelttabellen (Stand: ${LOHNBAUSTEINE.tarifStand})`, href: LOHNBAUSTEINE.tarifQuelle },
    },
    {
      titel: 'Vergütung nach Qualifikation und Berufserfahrung (außertariflich)',
      betrag: `Bis zu ${eur(LOHNBAUSTEINE.regulaerBisZu)} brutto pro Stunde`,
      absaetze: [
        `Abhängig von Qualifikation, einschlägiger Berufserfahrung und individueller Vergütungsvereinbarung ist eine höhere reguläre Bruttovergütung möglich. Die ${eur(LOHNBAUSTEINE.regulaerBisZu)} stellen die mögliche Gesamtvergütung dar und kommen nicht zusätzlich zum Tariflohn hinzu.`,
      ],
    },
    {
      /** Text 19.10.2026: „zusätzlicher Netto-Vorteil“ statt Verpflegungsmehraufwand/VMA/Pauschale.
       *  Owner 16.10.: Bedingungen ausformulieren, ohne Annahmen; die 8 Stunden sind Gesetzestext (§ 9 Abs. 4a Satz 3 Nr. 3 EStG). */
      titel: 'Zusätzlicher Netto-Vorteil',
      betrag: `Bis zu ${eur(nettoProStunde(LOHN.ks))} netto pro Stunde`,
      absaetze: [
        `Den Netto-Vorteil gibt es nur, wenn bestimmte Bedingungen erfüllt sind, zum Beispiel eine beruflich veranlasste Tätigkeit außerhalb der Wohnung und der ersten Tätigkeitsstätte mit einer Abwesenheit von mehr als 8 Stunden am Tag${FREIGABE.PARAGRAF ? ' (§ 9 Abs. 4a EStG)' : ''}.`,
        `Er beträgt bis zu ${eur(LOHNBAUSTEINE.vmaTagBisZu)} netto pro Arbeitstag, bei einem ${NETTO_STUNDEN_PRO_TAG}-Stunden-Dienst also bis zu ${eur(nettoProStunde(LOHN.ks))} netto pro Stunde. Ob und in welcher Höhe er entsteht, hängt vom konkreten Einsatz ab.`,
        `Um ihn mit regulärem Bruttolohn vergleichbar zu machen, rechnen wir ihn mit dem Faktor ${UMRECHNUNGSFAKTOR} in einen rechnerischen Bruttovergleichswert von bis zu ${eur(LOHNBAUSTEINE.vmaVergleichBisZu)} pro Stunde um. Dieser Wert ist keine zusätzliche reguläre Bruttovergütung und kein garantierter Stundenanspruch.`,
      ],
    },
  ],
  /** Rechnung Schritt fuer Schritt: rechenweg(LOHN.ks) aus lohnbausteine.ts (eine Quelle mit allen anderen Seiten). */
  rechnungTitel: 'Rechenbeispiel',
  wichtig: `Die tatsächliche Gesamtvergütung kann abweichen. Der Netto-Vorteil entsteht nur bei Vorliegen der gesetzlichen Voraussetzungen und abhängig vom jeweiligen Einsatz. Der rechnerische Bruttovergleichswert von ${eur(VERGLEICHSWERT)}/h ist daher weder ein garantierter Bruttostundenlohn noch eine Garantie, dass dieser Betrag bei jeder geleisteten Stunde erreicht wird.`,
  benefitsTitel: 'Weitere Benefits',
  benefits:
    'ÖPNV-Zuschüsse, Fahrtkostenzuschüsse oder Gutscheine können abhängig von der individuellen Vereinbarung und den jeweils geltenden Voraussetzungen zusätzlich gewährt werden. Sie sind in diesem Vergleichswert nicht eingerechnet.',
  eur,
} as const;

export const HERO = {
  brotkrumen: [
    { text: 'Start', href: '/' },
    { text: 'Pflegekräfte', href: '/pflegekraefte/' },
    { text: 'Pflegefachkraft in Berlin' },
  ],
  eyebrow: 'Pflege-Zeitarbeit in Berlin',
  /** Owner 16.10.2026: „Pflegefachkraft“ statt „Pflegefachmann & Pflegefachfrau“. Letzte Zeile in Akzentfarbe. */
  h1: ['Pflegefachkraft:', 'Jobs in Berlin.'],
  /** Owner 16.10.2026 (Runde 2, Hierarchie): unter dem Titel EIN Satz in einer Groesse, nur der Betrag fett.
   *  Die Einordnung steht direkt an der Zahl (Blickfang, § 5 UWG); "in Berlin" steht schon im Titel.
   *  `*` = Sternchen mit dem Hinweis zum rechnerischen Bruttovergleichswert. */
  pitch: {
    /** Text 19.10.2026: kein Sternchen an der Zahl; es steht im Satz am Begriff „Bruttovergleichswert“. */
    betrag: `Bis zu ${eur(VERGLEICHSWERT)}`,
    wert: VERGLEICHSWERT,
    satz: `${EINORDNUNG_FACHKRAFT_STERN} für examinierte Pflegefachkräfte.`,
    /** Text 19.10.2026: „zusätzlicher Netto-Vorteil“ statt „steuerfreie Zusatzleistungen“ (gleicher Baustein, ein Wort). */
    argumente: ['Außertarifliche Vergütung', 'zusätzlicher Netto-Vorteil', 'attraktive Zuschläge'],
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
  /* Haekchen-Reihe (Einspringen · Minute · 24 h): Owner 16.10.2026 entfernt ("komplett ueberladen");
     die Aussagen stehen in "So arbeitest du bei Persos" und bei den Vorteilen. */
  /* Handschrift "Pflege bewegt. Wir auch." + Zusatz: Owner 09.10.2026 entfernt ("sieht nicht gut aus"). */
  chip: 'Dienste nach deinem Wunschplan',
  bildAlt: 'Lächelnde Pflegefachkraft in blauer Dienstkleidung mit Stethoskop im Stationsflur',
} as const;

export const NETZWERK = {
  /** Ben 09.10.2026, Punkt 3: Nein ("200+ Einrichtungen" nicht uebernommen). */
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
  /** Owner 16.10.2026: Abschnitt steht jetzt hinter der Verguetung, "Das Wichtigste zuerst" passt nicht mehr. */
  eyebrow: 'Dein Arbeitsalltag',
  h2: 'So arbeitest du bei Persos.',
  /** Wer-ist-Persos-Satz (GEO/AEO): Firma, Art, Ort, Beruf in einem Absatz, frueh auf der Seite. */
  unterzeile:
    `Persos Personal ist ein Personaldienstleister für Pflege in Berlin. Als Pflegefachfrau, Pflegefachmann oder examinierte/r Gesundheits- und Krankenpfleger/in bist du bei uns angestellt und arbeitest in Krankenhäusern, Pflegeheimen und ambulanten Diensten. Du sagst uns, wann du arbeiten möchtest, wir planen danach, und jede Minute wird bezahlt. Dazu ${BIS_ZU} pro Stunde als rechnerischer Bruttovergleichswert*.`,
  karten: [
    { icon: 'coins', titel: 'Vergütung', text: `B${BIS_ZU.slice(1)} pro Stunde, rechnerischer Bruttovergleichswert*.` },
    { icon: 'calendar', titel: 'Wunschdienstplan', text: 'Du sagst, wann du arbeitest. Kein Einspringen ohne dein Ja.' },
    { icon: 'map-pin', titel: 'Einsatzorte', text: 'Krankenhaus, Pflegeheim, ambulant oder Intensiv, möglichst nah an deinem Zuhause.' },
    /** Disposition rund um die Uhr: Owner bestaetigt 08.10.2026. */
    { icon: 'people', titel: 'Feste Ansprechperson', text: 'Für alles, was deinen Einsatz betrifft. Die Disposition erreichst du rund um die Uhr.' },
  ],
} as const;

export const BENTO = {
  eyebrow: 'Deine Vorteile',
  /** Ben 09.10.2026, Punkt 3: Nein ("Deine Dienste planst du selbst ist nicht korrekt"). Alte Ueberschrift. */
  h2: ['Mehr als nur ein Job.', 'Ein Arbeitsumfeld, das zu dir passt.'],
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
      /** Owner 16.10.: Zuschlaege sind im Vergleichswert NICHT enthalten, deshalb "zusaetzlich" statt "mit". */
      text: `B${BIS_ZU.slice(1)} pro Stunde als rechnerischer Bruttovergleichswert*. Zuschläge für Nacht-, Sonn- und Feiertagsdienste kommen zusätzlich dazu.`,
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
  /* Eigener Knopf entfaellt (Owner 16.10.2026): der grosse Abschluss (VERGUETUNG.finale) steht jetzt am Ende der Vorteile. */
} as const;

/**
 * S6 „Dein Einkommen" (Owner 14.10.2026): ruhiger Abschnitt statt der Scroll-Buehne vom 26.09./09.10.
 * Links die Zahl mit Einordnung und dem SICHTBAREN Sternchentext (Owner 16.10.: „direkt bei der
 * Gehaltsangabe"), rechts die Saeule mit den drei Bausteinen des Vergleichswerts (ohne Betraege),
 * darunter der Aufklapper „Mehr zur Vergütung – die Lohnbausteine" mit allen Werten, dann „Dein Paket"
 * und der Abschluss mit Wortmarke.
 */
export const VERGUETUNG = {
  eyebrow: 'Dein Einkommen',
  h2: 'So setzt sich deine Vergütung zusammen.',
  unterzeile: 'Alle Werte stehen in den Lohnbausteinen.',
  karte: {
    klein: 'Vergütung Pflegefachkraft (m/w/d)',
    zahl: HERO.pitch.betrag,
    einheit: EINORDNUNG,
  },
  /** Text 19.10.2026: Ueberschrift „Wie berechnet sich …?“, Text, kursives Beispiel (sichtbar unter der Zahl). */
  sternAbsaetze: sternAbsaetze(LOHN.ks),
  /** Von unten nach oben in der Saeule (Owner-Modell 16.10.); Zuschlaege sind KEIN Baustein, sie kommen zusaetzlich. */
  bausteine: [
    { kurz: 'Reguläre Vergütung', lang: 'Reguläre Bruttovergütung', text: 'Tariflohn nach GVP plus außertarifliche Vergütung nach Qualifikation und Berufserfahrung.' },
    { kurz: 'Netto-Vorteil', lang: 'Zusätzlicher Netto-Vorteil', text: 'Als rechnerischer Bruttovergleichswert eingerechnet. Nur bei Vorliegen der gesetzlichen Voraussetzungen.' },
    { kurz: 'Weitere Leistungen', lang: 'Weitere Leistungen', text: 'ÖPNV-Zuschuss oder Gutscheine möglich, nicht eingerechnet.' },
  ],
  schema: 'Schematische Darstellung',
  /**
   * „Dein Paket" (Runde 4): jedes Extra eine Karte. Keine Betraege. Belege: jobsData.ts
   * expandableBenefits (GKP), BVG-Abo, BENTO.navy + PERSOS_STANDARD.md:335 (jede Minute, TV GVP).
   */
  paketLabel: 'Dein Paket',
  paketText: 'Dazu kommen fünf Extras.',
  extras: [
    { icon: 'minute', titel: 'Jede Minute bezahlt', text: 'Minutengenau nach TV\u00a0GVP. Auch die Übergabe.' },
    { icon: 'urlaub', titel: 'Urlaubs- und Weihnachtsgeld', text: 'Zusätzlich zum Monatsgehalt.' },
    /** Owner 16.10.: OePNV-Leistungen „können … gewährt werden“; „komplett übernommen“ widersprach dem. */
    { icon: 'ticket', titel: 'ÖPNV-Zuschuss möglich', text: 'Abhängig von deiner Vereinbarung.' },
    { icon: 'vorsorge', titel: 'Betriebliche Altersvorsorge', text: 'Vorsorge fürs Alter, direkt über deinen Arbeitgeber.' },
    { icon: 'kita', titel: 'Kita-Zuschuss möglich', text: 'Für Eltern: Zuschuss zu den Betreuungskosten möglich.' },
  ] as { icon: ExtraIconName; titel: string; text: string }[],
  /** Abschluss mit Wortmarke (Runde 5, Ben 09.10.2026 abgesegnet). Steht seit 16.10.2026 am Ende der Vorteile (PfkAbschluss). */
  finale: {
    logoAlt: 'Persos Personal',
    kicker: 'Dein nächster Schritt',
    gross: 'Bewirb dich jetzt.',
    text: 'Vor der Unterschrift bekommst du deine persönliche Gehaltssimulation. So weißt du vorher, was du verdienst.',
    mikro: ['Antwort in 24 Stunden'],
  },
  cta: { text: 'Jetzt als Pflegefachkraft bewerben', href: '#bewerbung' },
} as const;

/** Form des Gehaltsabschnitts, damit eine andere Berufsseite ihn mit EIGENEN belegten Fakten fuellen kann. */
export type VerguetungDaten = typeof VERGUETUNG;

/** § 4 PflBG nennen: Owner 26.09. gestrichen, Ben 09.10.2026 (Punkt 7): Ja. */
const PARAGRAF4 = true;

export const AUFGABEN = {
  eyebrow: 'Deine Aufgaben',
  h2: ['Deine Aufgaben als Pflegefachkraft'],
  /** § 4 Abs. 2 PflBG (gesetze-im-internet.de, gelesen 09.10.2026): Pflegebedarf erheben
   *  und Pflege planen · Pflegeprozess organisieren, gestalten, steuern · Qualitaet
   *  analysieren, evaluieren, sichern, entwickeln. Ben 09.10.2026: Ja. */
  unterzeile: PARAGRAF4
    ? 'Drei Aufgaben sind laut § 4 Pflegeberufegesetz nur Pflegefachkräften vorbehalten. Planung, Abrechnung und Krankmeldung laufen über uns.'
    : 'Als Pflegefachkraft steuerst du den Pflegeprozess, von der Einschätzung bis zur Evaluation. Planung, Abrechnung und Krankmeldung laufen über uns.',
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
      /** Text 19.10.2026 (Formulierungsvorschlag Benjamin Haass), wörtlich; Beträge aus dem Sheet. */
      antwort:
        `B${BIS_ZU.slice(1)} rechnerischer Bruttovergleichswert* pro Stunde. Dieser setzt sich aus einer regulären Bruttovergütung von bis zu ${eur(LOHNBAUSTEINE.regulaerBisZu)} und einem zusätzlichen Netto-Vorteil zusammen, dessen rechnerischer Bruttovergleichswert bis zu ${eur(LOHNBAUSTEINE.vmaVergleichBisZu)} pro Stunde beträgt. Nacht-, Sonntags- und Feiertagszuschläge sowie Urlaubs- und Weihnachtsgeld kommen zusätzlich hinzu. Alle Vergütungsbestandteile werden im Abschnitt „Dein Einkommen“ erläutert. Vor der Unterschrift erhältst du eine individuelle Gehaltssimulation.`,
      schemaAntwort:
        'Deine reguläre Vergütung besteht aus der tariflichen Grundvergütung nach GVP und einer außertariflichen Vergütung nach Qualifikation und Berufserfahrung. Bei Vorliegen der gesetzlichen Voraussetzungen kann ein zusätzlicher Netto-Vorteil hinzukommen, außerdem Zuschläge für Nacht-, Sonn- und Feiertagsarbeit sowie Urlaubs- und Weihnachtsgeld. Vor der Unterschrift erhältst du eine individuelle Gehaltssimulation.',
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
        'Für Nacht-, Sonn- und Feiertagsdienste bekommst du Zuschläge zusätzlich zur Grundvergütung. Im gesetzlichen Rahmen sind sie steuerfrei (§ 3b EStG). Dazu kommen Urlaubs- und Weihnachtsgeld. Beides ist im rechnerischen Bruttovergleichswert nicht enthalten.',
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
      /** Text 19.10.2026: ersetzt „Was bedeutet …?“, Antwort = Sternchentext. */
      frage: STERN_TITEL,
      antwort: [STERN_TEXT, STERN_BEISPIEL, STERN_SCHLUSS, ...(FREIGABE.ZUSCHLAEGE_SATZ ? [ZUSCHLAEGE_NICHT_ENTHALTEN] : [])].join(' '),
      schemaAntwort: [STERN_TEXT, STERN_SCHLUSS].join(' '),
    },
  ] satisfies FaqEintrag[],
} as const;

export const BEWERBUNG = {
  eyebrow: 'Jetzt bewerben',
  /** Owner 09.10.2026: auf dieser Seite immer "als Pflegefachkraft". */
  h2: ['Bewirb dich jetzt als Pflegefachkraft.'],
  /** Knopf im Formular (KarriereBewerbung, nur Variante landing dieser Seite). */
  absenden: 'Jetzt als Pflegefachkraft bewerben',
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
