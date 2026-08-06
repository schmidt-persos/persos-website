/**
 * SEO-Titel und -Beschreibungen mit harter Längenbegrenzung.
 *
 * Hintergrund: Google schneidet Titel bei ~580px (praktisch ~60 Zeichen) und
 * Descriptions bei ~155 Zeichen ab. Vorher lagen alle 34 Job-Seiten bei 91–115
 * bzw. 210–238 Zeichen — jeder Titel und jede Description wurden gekürzt
 * angezeigt, inklusive des Markennamens am Ende.
 */

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;

/** Kürzt an der Wortgrenze und hängt nur dann ein Auslassungszeichen an, wenn wirklich gekürzt wurde. */
export function clamp(text: string, max: number, ellipsis = "…"): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - ellipsis.length);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:–-]+$/, "") + ellipsis;
}

/**
 * Verdichtet die langen Berufsbezeichnungen auf die Form, nach der auch gesucht
 * wird. "Fachgesundheits- und Krankenpfleger/in für Intensivstation (ITS) (m/w/d)"
 * ist als Titel unbrauchbar — "FGKP Intensivstation (ITS)" passt und trägt das
 * Keyword vorne.
 */
export function shortenJobTitle(title: string): string {
  return title
    .replace(/\s*\(m\/w\/d\)\s*/gi, "")
    .replace(/^Fachgesundheits-\s*und\s*Krankenpfleger\/in\s*für\s*/i, "FGKP ")
    .replace(/^Gesundheits-\s*und\s*Kinderkrankenpfleger\/in\s*mit\s*Erfahrung\s*/i, "GKKP ")
    .replace(/^Gesundheits-\s*und\s*Kinderkrankenpfleger\/in/i, "GKKP")
    .replace(/^Examinierte\/r\s*Gesundheits-\s*und\s*Krankenpfleger\/in/i, "GKP")
    .replace(/^Examinierte\/r\s*/i, "")
    .replace(/^Alten-\s*und\s*Krankenpflegehelfer\/in/i, "Pflegehelfer/in (APH/KPH)")
    .replace(/\s+/g, " ")
    .trim();
}

/** Titel einer Job-Seite: "<Beruf> Jobs Berlin | PERSOS", garantiert ≤ 60 Zeichen. */
export function jobSeoTitle(title: string): string {
  const brand = " | PERSOS";
  const suffix = " Jobs Berlin";
  const short = shortenJobTitle(title);
  const budget = TITLE_MAX - brand.length - suffix.length;
  return clamp(short, budget) + suffix + brand;
}

/**
 * Description einer Job-Seite. Nutzt die Tagline als Aufhänger und füllt mit dem
 * Intro-Text auf, bleibt aber immer unter dem Google-Limit.
 */
export function jobSeoDescription(heroTagline: string, introText: string): string {
  const tagline = heroTagline.replace(/\s*•\s*/g, " · ").trim();
  const head = clamp(tagline, DESCRIPTION_MAX);
  if (head.length >= DESCRIPTION_MAX - 25) return head;

  const rest = introText.replace(/\s+/g, " ").trim();
  return clamp(`${head}. ${rest}`, DESCRIPTION_MAX);
}
