// Datum der letzten ECHTEN Inhaltsaenderung je Stellenseite — Quelle fuer <lastmod> in der Sitemap.
// Nie automatisch „heute" setzen: Google nutzt lastmod nur, solange es durchgehend stimmt
// (Search Central, „Sitemaps ping endpoint is going away", 26.06.2023). Bei einer echten
// Aenderung an einer Stelle hier den Slug mit neuem Datum eintragen.
// Eigene Datei ohne Importe, weil astro.config.mjs sie lesen muss.

/** 14.10.2026: Lohnangaben, Hero und JobPosting auf allen Stellenseiten neu. */
export const STELLEN_STAND_STANDARD = '2026-10-14';

/** Abweichendes Datum je Slug (spaeter geaenderte Stellen). */
export const STELLEN_STAND: Record<string, string> = {};

export const standFuer = (slug: string): string => STELLEN_STAND[slug] ?? STELLEN_STAND_STANDARD;
