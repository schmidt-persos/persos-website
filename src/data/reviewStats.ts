/**
 * Single Source of Truth für jede Bewertungs-Angabe auf der Website.
 *
 * Speist: die Bewertungs-Sektion, das Review-/AggregateRating-Schema, die Hero-Stats
 * und die Google-Zeile in allen Job-Seiten. Damit können die Zahlen nie wieder
 * auseinanderlaufen — und die Seite wirbt nie mit einer Note, die Google nicht zeigt
 * (§ 5 UWG).
 *
 * Datenquelle: src/data/reviews.json, geschrieben von scripts/fetch-reviews.cjs.
 */

import raw from './reviews.json';
import { ratingLabel, type GoogleReview, type ReviewsFile } from '@/lib/reviews';

/**
 * NOT-AUS. Auf false setzen → Bewertungs-Sektion und Review-Schema verschwinden,
 * der Rest der Seite bleibt unberührt. Ein Einzeiler statt eines Rückbaus.
 * Siehe docs/ROLLBACK.md, Ebene 2.
 */
export const REVIEWS_ENABLED = true;

const file = raw as ReviewsFile;

/**
 * true, solange src/data/reviews.json die Platzhalterdaten aus dem Lieferpaket
 * enthält. Dann werden weder Bewertungen noch Zahlen aus dieser Datei veröffentlicht.
 * Der erste echte Abruf entfernt das Feld und schaltet alles automatisch scharf.
 */
export const isPlaceholder = file.placeholder === true;

/**
 * Fallback für die Zeit vor dem ersten echten Abruf: exakt die Werte, die heute
 * schon auf der Seite stehen. So entsteht durch diesen Umbau keine neue Aussage —
 * er korrigiert sich beim ersten Live-Abruf von selbst.
 */
const FALLBACK = { rating: 4.9, count: 37 };

const rating = isPlaceholder ? FALLBACK.rating : file.place.rating;
/** Googles Gesamtzahl inkl. Bewertungen ohne Text — nicht die Zahl der geholten Karten. */
const count = isPlaceholder ? FALLBACK.count : (file.place.total ?? file.reviews.length);

/**
 * Bewertungen, die tatsächlich gerendert werden. Kein Sterne-Filter: § 5b Abs. 3 UWG.
 * Die Obergrenze ist bewusst hoch genug, dass alle abgerufenen Bewertungen mit Text
 * erscheinen — ein knapper Schnitt wäre eine Auswahl und widerspräche der
 * Transparenzangabe im Fuß der Sektion.
 */
const MAX_CARDS = 16;
export const featuredReviews: GoogleReview[] =
  isPlaceholder || !REVIEWS_ENABLED ? [] : file.reviews.slice(0, MAX_CARDS);

export const reviewStats = {
  /** numerisch, für Schema.org und Counter-Animationen */
  rating,
  /** deutsche Schreibweise, für sichtbaren Text: "4,9" */
  ratingLabel: ratingLabel(rating),
  count,
  updated: file.updated,
  profileUrl: file.place.profile_url,
  writeUrl: file.place.write_url,
} as const;

/**
 * Die vier Google-Zeilen, die bisher wörtlich in jobsData.ts standen (31 Stellen,
 * vier Wortlaute). Zahlen kommen jetzt aus einer Quelle statt aus 31 Literalen.
 */
export const googleRatingClaim =
  `⭐ ${reviewStats.ratingLabel} bei Google – basierend auf ${reviewStats.count} Bewertungen`;
export const googleRatingClaimShort =
  `⭐ ${reviewStats.ratingLabel} bei Google – ${reviewStats.count} echte Bewertungen`;
export const googleRatingClaimTeam =
  `⭐ ${reviewStats.ratingLabel} bei Google – ${reviewStats.count} echte Bewertungen von Mitarbeitenden`;
export const googleRatingClaimYou =
  `⭐ ${reviewStats.ratingLabel} bei Google – ${reviewStats.count} echte Bewertungen von Mitarbeitenden wie dir`;

/**
 * Reichert ein LocalBusiness-/Organization-Objekt um AggregateRating + Review[] an.
 *
 * Wichtig: nur dort einsetzen, wo die Bewertungen auch sichtbar sind (Startseite).
 * Google wertet selbstbezogene aggregateRating ohne zugehörige Review-Items nicht
 * für Rich Results aus — falsche Zahlen können aber eine manuelle Maßnahme auslösen.
 * Bei Platzhalterdaten oder abgeschaltetem Not-Aus gibt die Funktion das Basis-Objekt
 * unverändert zurück.
 */
export function buildReviewSchema<T extends Record<string, unknown>>(base: T) {
  if (!featuredReviews.length) return base;

  return {
    ...base,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(reviewStats.rating),
      reviewCount: String(reviewStats.count),
      bestRating: '5',
      worstRating: '1',
    },
    review: featuredReviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      datePublished: r.iso_date,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(r.rating),
        bestRating: '5',
        worstRating: '1',
      },
      reviewBody: r.text,
    })),
  };
}
