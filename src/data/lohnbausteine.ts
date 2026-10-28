// Lohnbausteine je Berufsgruppe — die EINE Quelle fuer jede sichtbare Zusammensetzung eines Hoechstwerts.
//
// Quelle: Owner-Sheet „Lohnbausteine – Detailansicht (fuer die Homepage) – mehr zur Verguetung“
// (Bildschirmfoto des Owners 18.10.2026), Spalten Tariflohn · Qualifikation · OePNV · Verpflegungsmehraufwand.
// Tarif gegengeprueft an der GVP-Entgelttabelle ab 01.09.2026 (gelesen 19.10.2026): EG 2a 15,67 · EG 2b 16,08 · EG 5 20,27.
//
// Goldene Regel (Owner 19.10.2026): Wo ein Hoechstwert mit Sternchen steht, steht auf derselben Seite diese
// Zusammensetzung (LohnbausteineAufklapper). scripts/gate-lohn-alle-seiten.mjs prueft das gegen eine eigene Kopie des Sheets.
//
// Zwei Arten „Qualifikation“, aus der Rechnung des Sheets belegt:
// - Helfer ("zulage"): kommt zum Tarif hinzu (15,67 + 2,13 = 17,80; 16,08 + 4,12 = 20,20).
// - Fachkraefte ("gesamt"): moegliche regulaere Gesamtverguetung, NICHT zusaetzlich zum Tarif
//   (28,50 + 3,50 = 32,00; so steht es im Text 16.10.2026). Die 3,50 € sind der zusaetzliche Netto-Vorteil als
//   rechnerischer Bruttovergleichswert: bis zu 14 € pro Arbeitstag ÷ 8 Stunden = 1,75 € netto × Faktor 2
//   (Sheet-Spalte „14 EUR × 0,25 = 3,50 EUR/h (1,75 EUR/h)“, Text 19.10.2026). Sichtbar heisst das nur noch
//   „zusaetzlicher Netto-Vorteil“ (Text 19.10.2026); die Feldnamen `vma` bleiben intern.
//   Owner 26.10.2026 (4-Augen): die Herkunft der 1,75 € und die Regel dahinter stehen nirgends auf der Seite, auch nicht
//   im Quelltext oder in den JS-Dateien. Deshalb liegt hier nur der Stundenwert; die Herleitung steht nur in diesem Kommentar.
// Hoechstwert = Sheet-Spalte „mit Zusatzqual.“ (Fachkraefte, Funktionsdienst) bzw. „mit Erfahrung“ (Pflegehelfer).
// Phase 1 zeigt nur den Hoechstwert, keine Spannen (Owner 14.10.2026).

export type Lohngruppe = 'ph' | 'aph' | 'pfm' | 'gkp' | 'ap' | 'ks' | 'mfa' | 'ota';

export interface Lohnzeile {
  /** Zeilen im Sheet, die diese Werte tragen */
  bezeichnung: string;
  /** Sheet „mit Zusatzqual.“ (Fachkraefte) bzw. „mit Erfahrung“ (Helfer) = der beworbene Hoechstwert */
  hoechstwert: number;
  /** Im Sheet mit * gekennzeichnet */
  stern: boolean;
  tarif: number;
  tarifEG: '2a' | '2b' | '5';
  /** Sheet „Qualifikation: bis zu …“ */
  qualifikation: number;
  qualifikationArt: 'zulage' | 'gesamt';
  oepnv: 'moeglich' | { euroMonat: number; stundenMonat: number };
  /** Netto-Vorteil pro Stunde (netto) und sein rechnerischer Bruttovergleichswert pro Stunde (Sheet „… = 3,50 EUR/h (1,75 EUR/h)“) */
  vma?: { nettoProStunde: number; vergleichBisZu: number };
}

const OEPNV_FK = { euroMonat: 50, stundenMonat: 151.67 } as const;
const VMA = { nettoProStunde: 1.75, vergleichBisZu: 3.5 } as const;

export const LOHN: Record<Lohngruppe, Lohnzeile> = {
  ph: { bezeichnung: 'Pflegehelfer (PH), Pflegehelfer mit Pflegebasiskurs (PH200)', hoechstwert: 17.8, stern: false, tarif: 15.67, tarifEG: '2a', qualifikation: 2.13, qualifikationArt: 'zulage', oepnv: 'moeglich' },
  aph: { bezeichnung: 'Altenpflegehelfer (APH), Krankenpflegehelfer (KPH), Pflegeassistenz (PA), Pflegefachassistenz (PfA), Rettungssanitäter (RS), Sozialassistenz', hoechstwert: 20.2, stern: true, tarif: 16.08, tarifEG: '2b', qualifikation: 4.12, qualifikationArt: 'zulage', oepnv: 'moeglich' },
  // Sheet 28.10.2026 14:19 (Owner): Qualifikation 24,50 €, Endlohn 28 € (vorher 23,50 € / 27 €).
  pfm: { bezeichnung: 'Pflegefachmann / Pflegefachfrau (PFM/PFF)', hoechstwert: 28, stern: true, tarif: 20.27, tarifEG: '5', qualifikation: 24.5, qualifikationArt: 'gesamt', oepnv: OEPNV_FK, vma: VMA },
  gkp: { bezeichnung: 'Gesundheits- und Krankenpfleger/in (GKP)', hoechstwert: 30, stern: true, tarif: 20.27, tarifEG: '5', qualifikation: 26.5, qualifikationArt: 'gesamt', oepnv: OEPNV_FK, vma: VMA },
  ap: { bezeichnung: 'Altenpfleger/in (AP)', hoechstwert: 28, stern: true, tarif: 20.27, tarifEG: '5', qualifikation: 24.5, qualifikationArt: 'gesamt', oepnv: OEPNV_FK, vma: VMA },
  ks: { bezeichnung: 'Krankenschwester / Krankenpfleger (KS/KP)', hoechstwert: 32, stern: true, tarif: 20.27, tarifEG: '5', qualifikation: 28.5, qualifikationArt: 'gesamt', oepnv: OEPNV_FK, vma: VMA },
  mfa: { bezeichnung: 'Medizinische Fachangestellte (MFA)', hoechstwert: 30, stern: true, tarif: 20.27, tarifEG: '5', qualifikation: 26.5, qualifikationArt: 'gesamt', oepnv: OEPNV_FK, vma: VMA },
  ota: { bezeichnung: 'OTA, ATA (Funktionsdienst)', hoechstwert: 35, stern: true, tarif: 20.27, tarifEG: '5', qualifikation: 31.5, qualifikationArt: 'gesamt', oepnv: OEPNV_FK, vma: VMA },
};

export const TARIF_QUELLE = {
  href: 'https://personaldienstleister.de/personaldienstleistungen/zeitarbeit/tarif/entgelttabellen/',
  stand: '01.09.2026',
} as const;

import { FREIGABE, STERN_TITEL, STERN_ABSAETZE, STERN_BEISPIEL, ZUSCHLAEGE_ABSAETZE, alsFliesstext, type SternAbsatz } from './pflegefachkraft-stern';

/** Netto-Vorteil (Text 19.10.2026): 1,75 € netto pro Stunde × Faktor 2 (Modellannahme Musterperson) = 3,50 €
 *  rechnerischer Bruttovergleichswert. */
export const UMRECHNUNGSFAKTOR = 2;

const runden = (n: number) => Math.round(n * 100) / 100;
/** Der Wert, den die Bausteine ergeben — muss der Hoechstwert sein (geprueft in gehaelter.ts beim Build). */
export const summe = (z: Lohnzeile) =>
  runden(z.qualifikationArt === 'zulage' ? z.tarif + z.qualifikation : z.qualifikation + (z.vma?.vergleichBisZu ?? 0));

/** Aussertariflicher Anteil der Fachkraefte = regulaere Bruttoverguetung („Qualifikation bis zu“) − Tarif. */
export const ausser = (z: Lohnzeile) => runden(z.qualifikation - z.tarif);
/** Netto-Vorteil pro Stunde (netto ausgezahlt). */
export const nettoProStunde = (z: Lohnzeile) => z.vma?.nettoProStunde ?? 0;

for (const [g, z] of Object.entries(LOHN)) {
  if (summe(z) !== z.hoechstwert) throw new Error(`lohnbausteine.ts: ${g} ergibt ${summe(z)} statt ${z.hoechstwert} — Sheet pruefen`);
  if (z.vma && runden(nettoProStunde(z) * UMRECHNUNGSFAKTOR) !== z.vma.vergleichBisZu)
    throw new Error(`lohnbausteine.ts: ${g} Netto-Vorteil ${z.vma.nettoProStunde} × ${UMRECHNUNGSFAKTOR} ≠ ${z.vma.vergleichBisZu}`);
  if (z.vma && runden(z.tarif + ausser(z)) !== z.qualifikation) throw new Error(`lohnbausteine.ts: ${g} Tarif + außertariflich ≠ ${z.qualifikation}`);
}

export const eur2 = (n: number) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Das Beispiel im Sternchentext nennt dieselben Betraege wie die Rechnung.
if (!STERN_BEISPIEL.includes(`${eur2(nettoProStunde(LOHN.ks))} €`) || !STERN_BEISPIEL.includes(`${eur2(LOHN.ks.vma!.vergleichBisZu)} €`))
  throw new Error('pflegefachkraft-stern.ts: Beispiel passt nicht zu 1,75 € × 2');

/** Einordnung direkt an der Zahl (Owner 16.10.2026, Wortlaut Commit 44ee3ce). Helfer-Werte sind echter Lohn
 *  (Tarif + Zulage, kein Netto-Vorteil) — Owner 19.10.2026: „Echter Lohn, Text stimmt“.
 *  Text 19.10.2026: das Sternchen der Fachkraefte steht am Begriff „Bruttovergleichswert“, nicht an der Zahl. */
const KLAMMER = FREIGABE.SATZSTELLUNG === 'klammer';
export const EINORDNUNG_FACHKRAFT = KLAMMER ? 'pro Stunde (rechnerischer Bruttovergleichswert)' : 'rechnerischer Bruttovergleichswert pro Stunde';
/** Dieselbe Einordnung mit „*“ am Begriff, fuer MitSternen/PfkText. */
export const EINORDNUNG_FACHKRAFT_STERN = KLAMMER ? 'pro Stunde (rechnerischer Bruttovergleichswert*)' : 'rechnerischer Bruttovergleichswert* pro Stunde';
export const EINORDNUNG_HELFER = 'brutto pro Stunde';
export const einordnung = (z: Lohnzeile) => (z.qualifikationArt === 'gesamt' ? EINORDNUNG_FACHKRAFT : EINORDNUNG_HELFER);
/** Einordnung als Text mit „*“ am Begriff (Fachkraefte) bzw. ohne Sternchen (Helfer: das Sternchen steht an der Zahl). */
export const einordnungMitStern = (z: Lohnzeile) => (z.qualifikationArt === 'gesamt' ? EINORDNUNG_FACHKRAFT_STERN : EINORDNUNG_HELFER);
/** Lohnsatz mit dem Sternchen an der richtigen Stelle: Fachkraefte am Begriff, Helfer (echter Lohn) an der Zahl.
 *  „Bis zu 30 € pro Stunde (rechnerischer Bruttovergleichswert*)“ · „Bis zu 20,20 €* brutto pro Stunde“ · PH ohne „*“. */
export const lohnSatz = (z: Lohnzeile, betrag: string) =>
  z.qualifikationArt === 'gesamt' ? `${betrag} ${EINORDNUNG_FACHKRAFT_STERN}` : `${betrag}${z.stern ? '*' : ''} ${EINORDNUNG_HELFER}`;

/** Welches Hinweis-Fenster das Sternchen an dieser Zahl oeffnet (PayDisclaimerProvider). Ohne Sternchen: null. */
export type LohnSternVariante = 'vergleichswert-pfk' | 'lohn-helfer';
export const sternVariante = (z: Lohnzeile): LohnSternVariante | null => (!z.stern ? null : z.vma ? 'vergleichswert-pfk' : 'lohn-helfer');

/** Erklaerung eines Helfer-Werts aus seinen Bausteinen (Owner 19.10.2026), z. B. „16,08 € Tarif (GVP-Entgeltgruppe 2b) plus …“. */
export const helferText = (z: Lohnzeile) =>
  `${eur2(z.tarif)} € Tarif (GVP-Entgeltgruppe ${z.tarifEG}) plus bis zu ${eur2(z.qualifikation)} € Zulage nach Qualifikation und Berufserfahrung.`;
/** Helfer-Hinweis mit dem Zuschlaege-Text (Owner 28.10.2026: derselbe Text wie bei den Fachkraeften). */
export const helferAbsaetze = (z: Lohnzeile): SternAbsatz[] => [{ art: 'text', text: helferText(z) }, ...ZUSCHLAEGE_ABSAETZE];
/** Sternchentext: Fachkraefte Text 19.10.2026 (Ueberschrift, Text, kursives Beispiel), Helfer aus den Bausteinen
 *  (Owner 19.10.2026). Steht im Aufklapper (erst nach dem Klick, Owner 20.10.2026) und im Hinweis-Fenster am Sternchen. */
export const sternAbsaetze = (z: Lohnzeile): Array<{ art: 'titel' | SternAbsatz['art']; text: string }> =>
  z.vma ? [{ art: 'titel', text: STERN_TITEL }, ...STERN_ABSAETZE] : helferAbsaetze(z);

/** Rechenweg Schritt fuer Schritt (Text 19.10.2026, Punkt 3): was brutto ausgezahlt wird, was netto, was nur gerechnet.
 *  Eine Quelle fuer den Aufklapper auf jeder Seite und auf der Seite Pflegefachkraft. */
export type Rechenschritt = {
  text: string;
  /** Schild „brutto / netto / nur gerechnet“; ohne Schild (Umrechnungsfaktor) fehlt es. */
  art?: 'brutto' | 'netto' | 'rechenwert';
  wert: number;
  /** Anzeige statt „<wert> €“, z. B. „bis zu 1,75 €“ oder „× 2“ (Owner 28.10.2026, Foto 4). */
  wertText?: string;
  /** Graue Zeile unter dem Text (Owner 28.10.2026, Foto 4). */
  unterzeile?: string;
  block?: string;
  zwischensumme?: boolean;
};
/** Ueberschrift-Zusatz und Schlusszeile der Fachkraft-Rechnung (Owner 28.10.2026, Foto 1/2/4, wortgleich). */
export const RECHNUNG_UNTERTITEL = 'Vergütung pro Stunde';
export const GESAMT_TITEL = 'Rechnerischer Gesamtvergleichswert';
export const gesamtFormel = (z: Lohnzeile) =>
  `${eur2(z.qualifikation)} € reguläre Bruttovergütung + ${eur2(z.vma!.vergleichBisZu)} € rechnerischer Bruttovergleichswert des Netto-Vorteils`;
export const rechenweg = (z: Lohnzeile): Rechenschritt[] =>
  z.qualifikationArt === 'zulage'
    ? [
        { text: `Tariflohn (GVP-Entgeltgruppe ${z.tarifEG})`, art: 'brutto', wert: z.tarif },
        { text: '+ Zulage nach Qualifikation und Berufserfahrung', art: 'brutto', wert: z.qualifikation },
      ]
    : [
        // Owner 28.10.2026 (Fotos 1/2/4): Inhalt wortgleich, Layout (Tabelle, Schilder) bleibt.
        { block: 'Reguläre Bruttovergütung', text: `Tariflohn (GVP-Entgeltgruppe ${z.tarifEG})`, art: 'brutto', wert: z.tarif },
        { text: 'Außertarifliche Vergütung nach Qualifikation und Berufserfahrung', art: 'brutto', wert: ausser(z) },
        { text: 'Reguläre Bruttovergütung', unterzeile: 'Tatsächlicher Bruttolohn pro Stunde', art: 'brutto', wert: z.qualifikation, zwischensumme: true },
        { block: 'Zusätzlicher Netto-Vorteil', text: 'Möglicher Netto-Vorteil', unterzeile: 'Abhängig von den gesetzlichen Voraussetzungen', art: 'netto', wert: nettoProStunde(z), wertText: `bis zu ${eur2(nettoProStunde(z))} €` },
        { text: 'Umrechnungsfaktor', unterzeile: 'Vereinfachte rechnerische Vergleichsgröße', wert: UMRECHNUNGSFAKTOR, wertText: `× ${UMRECHNUNGSFAKTOR}` },
        { text: 'Rechnerischer Bruttovergleichswert des Netto-Vorteils', unterzeile: 'Keine zusätzliche Bruttoauszahlung', art: 'rechenwert', wert: z.vma!.vergleichBisZu },
      ];
/** Daten fuer scripts/gate-lohn-alle-seiten.mjs an der Rechnungstabelle. */
export const rechnungDaten = (gruppe: Lohngruppe, z: Lohnzeile) => ({
  'data-lb-gruppe': gruppe,
  'data-lb-tarif': eur2(z.tarif),
  'data-lb-qualifikation': eur2(z.qualifikation),
  ...(z.vma
    ? { 'data-lb-ausser': eur2(ausser(z)), 'data-lb-netto': eur2(nettoProStunde(z)), 'data-lb-faktor': String(UMRECHNUNGSFAKTOR), 'data-lb-vergleich': eur2(z.vma.vergleichBisZu) }
    : {}),
  'data-lb-summe': eur2(summe(z)),
});
/** Beschriftung der Ausgezahlt-Spalte. */
export const ART_TEXT: Record<NonNullable<Rechenschritt['art']>, string> = { brutto: 'brutto', netto: 'netto', rechenwert: 'nur gerechnet' };

/**
 * Gespeicherte Vorlage „echter Lohn, Sternchen mit eigenem Text“ (Owner 19.10.2026) fuer die Fachkraefte: fuer die
 * Geschaeftsfuehrung zum „go / kein go“. Wird NICHT gerendert — bis zum go wirbt die Seite mit dem Hoechstsatz.
 * Die Helfer zeigen seit 19.10.2026 schon den echten Lohn (Owner-Entscheidung), ihre Zeile steht hier nur vollstaendig.
 * Vorlage-Seite: ~/dev/persos-ideen/bau/lohn-alle-seiten/VORLAGE-2026-10-19-sternchen-echter-lohn.html
 */
export const VORLAGE_ECHTER_LOHN: Record<Lohngruppe, { zeile: string; sternText: string }> = Object.fromEntries(
  (Object.entries(LOHN) as Array<[Lohngruppe, Lohnzeile]>).map(([g, z]) => {
    if (z.qualifikationArt === 'zulage') {
      return [g, { zeile: `Bis zu ${eur2(z.hoechstwert)} € brutto pro Stunde${z.stern ? '*' : ''}`, sternText: `${helferText(z)} ${alsFliesstext(ZUSCHLAEGE_ABSAETZE)}` }];
    }
    return [g, {
      zeile: `Bis zu ${eur2(z.qualifikation)} € brutto pro Stunde*`,
      sternText: `Regulärer Bruttostundenlohn mit Zusatzqualifikation (Tarif ${eur2(z.tarif)} €, GVP-Entgeltgruppe ${z.tarifEG}, plus außertarifliche Vergütung nach Qualifikation). Zusätzlich bei gesetzlichen Voraussetzungen ein Netto-Vorteil von bis zu ${eur2(nettoProStunde(z))} € netto pro Stunde. Zuschläge für Nacht-, Sonn- und Feiertagsarbeit kommen hinzu.`,
    }];
  }),
) as Record<Lohngruppe, { zeile: string; sternText: string }>;
