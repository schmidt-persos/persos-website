import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  // image() liefert ImageMetadata statt eines rohen Strings: das Bild wird
  // dadurch gehasht, optimiert und immutable gecacht — vorher waren die
  // Hero-Bilder Hotlinks auf images.unsplash.com.
  schema: ({ image }) => z.object({
    title: z.string(),
    /**
     * Optionaler, kurzer Titel für <title> und SERP. Der redaktionelle `title`
     * darf lang und griffig bleiben (er steht als H1 und im og:title), Google
     * schneidet aber bei ~60 Zeichen ab.
     */
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.string(),
    updatedDate: z.string().optional(),
    heroImage: image().optional(),
    category: z.string(),
    readingTime: z.string().optional(),
    keywords: z.array(z.string()).optional(),
    // ── Editorial-Ratgeber (Dossier Pflegereform, Umsetzung §2, 28.09.2026) ──
    // Alle Felder optional bzw. mit Standard: die bestehenden Artikel validieren unveraendert.
    /** 'editorial' rendert src/components/blog/editorial/EditorialArtikel.astro statt des Standard-Layouts. */
    presentation: z.enum(['standard', 'editorial']).default('standard'),
    /** Alternativtext des Hero-Bilds (sonst title). */
    heroAlt: z.string().optional(),
    /** Titel und Text der Social-Vorschau, falls abweichend von title/description (Copy "OG-Titel"). */
    ogTitle: z.string().optional(),
    ogDescription: z.string().optional(),
    /** Einleitung unter der H1, getrennt von der Meta-Description (Abweichung vom Dossier, gemeldet 28.09.2026). */
    intro: z.string().optional(),
    /** Slugs verwandter Artikel; leer = gleiche Kategorie. */
    relatedSlugs: z.array(z.string()).default([]),
    /** Quellenregister. Kuerzel [Q04] im Text verweisen auf #q-Q04. */
    sources: z.array(z.object({
      id: z.string(),
      title: z.string(),
      url: z.string().url(),
      note: z.string().optional(),
    })).default([]),
  }),
});

export const collections = { blog };
