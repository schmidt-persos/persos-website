/**
 * Reine Helfer für die Google-Bewertungen. Build-time only — kein DOM, kein Browser-Code.
 * Portiert aus dem gelieferten Widget (persos-reviews-widget.html), auf Astro/TS gezogen.
 */

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  /** ISO-Datum, tagesgenau: "2026-07-18" */
  iso_date: string;
  text: string;
  /** Öffentliche Antwort von Persos, leer wenn keine */
  response: string;
}

export interface ReviewsFile {
  /** true = Platzhalterdaten aus dem Lieferpaket. Dann wird nichts gerendert. */
  placeholder?: boolean;
  place: {
    name: string;
    rating: number;
    total: number;
    profile_url: string;
    write_url: string;
  };
  updated: string;
  reviews: GoogleReview[];
}

/** "Melanie K." -> "MK" */
export function initials(name: string): string {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  const first = parts[0][0] ?? "?";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/** Sterneverteilung 5→1 mit Prozentwerten. */
export function distribution(reviews: GoogleReview[]) {
  const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let n = 0;
  for (const r of reviews) {
    const k = Math.round(r.rating);
    if (counts[k] !== undefined) {
      counts[k]++;
      n++;
    }
  }
  return [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: counts[stars],
    pct: n ? Math.round((counts[stars] / n) * 100) : 0,
  }));
}

const MONTHS_DE = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
];

/**
 * "2026-07-18" -> "Juli 2026".
 * Bewusst absolut statt relativ: die Seite wird zur Build-Zeit gerendert, ein
 * "vor 3 Tagen" würde beim Deploy einfrieren und still veralten.
 */
export function formatDeMonth(iso: string): string {
  const [y, m] = String(iso || '').split('-');
  const idx = Number(m) - 1;
  if (!y || !MONTHS_DE[idx]) return '';
  return `${MONTHS_DE[idx]} ${y}`;
}

/** "2026-07-26T08:00:00Z" -> "26. Juli 2026" */
export function formatDeDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getUTCDate()}. ${MONTHS_DE[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** Deutsche Schreibweise: 4.8 -> "4,8" */
export function ratingLabel(rating: number): string {
  return rating.toFixed(1).replace('.', ',');
}

/** Abwechselnde Avatar-Verläufe im Persos-Brand (Sky / Orange). */
export const AVATAR_TINTS = [
  'linear-gradient(135deg, hsl(198,93%,60%), hsl(217,91%,60%))',
  'linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))',
] as const;
