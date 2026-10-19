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
//   (28,50 + 3,50 VMA-Vergleichswert = 32,00; so steht es im Owner-Text 16.10.2026).
// Phase 1 zeigt nur den Hoechstwert (Sheet „mit Erfahrung“), keine Spannen (Owner 14.10.2026).

export type Lohngruppe = 'ph' | 'aph' | 'pfm' | 'gkp' | 'ap' | 'ks' | 'mfa' | 'ota';

export interface Lohnzeile {
  /** Zeilen im Sheet, die diese Werte tragen */
  bezeichnung: string;
  /** Sheet „mit Erfahrung“ = der beworbene Hoechstwert */
  hoechstwert: number;
  /** Im Sheet mit * gekennzeichnet */
  stern: boolean;
  tarif: number;
  tarifEG: '2a' | '2b' | '5';
  /** Sheet „Qualifikation: bis zu …“ */
  qualifikation: number;
  qualifikationArt: 'zulage' | 'gesamt';
  oepnv: 'moeglich' | { euroMonat: number; stundenMonat: number };
  /** Sheet „bis zu 14 EUR × 0,25 = 3,50 EUR/h“ — 3,50 € ist ein INTERNER Vergleichswert (Owner 16.10.2026), keine Steuerformel */
  vma?: { tagBisZu: number; vergleichBisZu: number };
}

const OEPNV_FK = { euroMonat: 50, stundenMonat: 151.67 } as const;
const VMA = { tagBisZu: 14, vergleichBisZu: 3.5 } as const;

export const LOHN: Record<Lohngruppe, Lohnzeile> = {
  ph: { bezeichnung: 'Pflegehelfer (PH), Pflegehelfer mit Pflegebasiskurs (PH200)', hoechstwert: 17.8, stern: false, tarif: 15.67, tarifEG: '2a', qualifikation: 2.13, qualifikationArt: 'zulage', oepnv: 'moeglich' },
  aph: { bezeichnung: 'Altenpflegehelfer (APH), Krankenpflegehelfer (KPH), Pflegeassistenz (PA), Pflegefachassistenz (PfA), Rettungssanitäter (RS), Sozialassistenz', hoechstwert: 20.2, stern: true, tarif: 16.08, tarifEG: '2b', qualifikation: 4.12, qualifikationArt: 'zulage', oepnv: 'moeglich' },
  pfm: { bezeichnung: 'Pflegefachmann / Pflegefachfrau (PFM/PFF)', hoechstwert: 27, stern: true, tarif: 20.27, tarifEG: '5', qualifikation: 23.5, qualifikationArt: 'gesamt', oepnv: OEPNV_FK, vma: VMA },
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

const runden = (n: number) => Math.round(n * 100) / 100;
/** Der Wert, den die Bausteine ergeben — muss der Hoechstwert sein (geprueft in gehaelter.ts beim Build). */
export const summe = (z: Lohnzeile) =>
  runden(z.qualifikationArt === 'zulage' ? z.tarif + z.qualifikation : z.qualifikation + (z.vma?.vergleichBisZu ?? 0));

for (const [g, z] of Object.entries(LOHN)) {
  if (summe(z) !== z.hoechstwert) throw new Error(`lohnbausteine.ts: ${g} ergibt ${summe(z)} statt ${z.hoechstwert} — Sheet pruefen`);
}

export const eur2 = (n: number) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * Gespeicherte Vorlage „echter Lohn, Sternchen mit eigenem Text“ (Owner 19.10.2026): fuer die Geschaeftsfuehrung
 * zum „go / kein go“. Wird NICHT gerendert — bis zum go wirbt die Seite mit dem Hoechstsatz (Wunsch des Inhabers).
 * Vorlage-Seite: ~/dev/persos-ideen/bau/lohn-alle-seiten/VORLAGE-2026-10-19-sternchen-echter-lohn.html
 */
const ZUSCHLAEGE = 'Zuschläge für Nacht-, Sonn- und Feiertagsarbeit kommen hinzu.';
export const VORLAGE_ECHTER_LOHN: Record<Lohngruppe, { zeile: string; sternText: string }> = Object.fromEntries(
  (Object.entries(LOHN) as Array<[Lohngruppe, Lohnzeile]>).map(([g, z]) => {
    if (z.qualifikationArt === 'zulage') {
      return [g, {
        zeile: `Bis zu ${eur2(z.hoechstwert)} € brutto pro Stunde${z.stern ? '*' : ''}`,
        sternText: `${eur2(z.tarif)} € Tarif (GVP-Entgeltgruppe ${z.tarifEG}) plus bis zu ${eur2(z.qualifikation)} € nach Qualifikation und Erfahrung. ${ZUSCHLAEGE}`,
      }];
    }
    return [g, {
      zeile: `Bis zu ${eur2(z.qualifikation)} € brutto pro Stunde*`,
      sternText: `Regulärer Bruttostundenlohn bei Erfahrung (Tarif ${eur2(z.tarif)} €, GVP-Entgeltgruppe ${z.tarifEG}, plus außertarifliche Vergütung nach Qualifikation). Zusätzlich bei gesetzlichen Voraussetzungen Verpflegungsmehraufwand bis zu ${z.vma?.tagBisZu} € pro Tag steuerfrei. ${ZUSCHLAEGE}`,
    }];
  }),
) as Record<Lohngruppe, { zeile: string; sternText: string }>;
