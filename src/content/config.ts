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
    /** Nennt der Artikel einen Persos-Hoechstwert, steht darunter dessen Zusammensetzung (Owner 19.10.2026). */
    lohngruppen: z.array(z.enum(['ph', 'aph', 'pfm', 'gkp', 'ap', 'ks', 'mfa', 'ota'])).optional(),
  }),
});

export const collections = { blog };
