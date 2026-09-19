import { getImage } from 'astro:assets';

/**
 * NUR serverseitig verwenden (Astro-Frontmatter). `astro:assets` existiert im
 * Browser nicht — dieses Modul darf niemals aus einer React-Komponente importiert
 * werden. Die React-Seite konsumiert das Ergebnis über den ImageVariantsContext.
 *
 * Hintergrund: Die Job- und Team-Fotos werden von React-Islands gerendert
 * (BerufsgruppenTabs, LaraSection, …). React kann getImage() nicht aufrufen,
 * deshalb entstehen die Varianten hier beim Build und werden als ein Prop
 * in den Island-Baum gereicht.
 */

export type ImageVariantMap = Record<string, string>;

/** Job-Thumbnails laufen mit 56px, Kategorie-Karten mit ~500px, Hero-Karten ~960px. */
const DEFAULT_WIDTHS = [160, 480, 960];

/**
 * Alle Fotos, die in Islands klein gerendert werden. Bewusst als Glob und nicht
 * als Liste: neue Dateien in diesen Ordnern sind damit automatisch abgedeckt.
 */
const SOURCES = {
  ...import.meta.glob<{ default: ImageMetadata }>('/src/assets/jobs/*.webp', { eager: true }),
  ...import.meta.glob<{ default: ImageMetadata }>('/src/assets/team/*.webp', { eager: true }),
  ...import.meta.glob<{ default: ImageMetadata }>('/src/assets/process-step-*.webp', { eager: true }),
  ...import.meta.glob<{ default: ImageMetadata }>('/src/assets/danke/*.webp', { eager: true }),
  ...import.meta.glob<{ default: ImageMetadata }>('/src/assets/trust/*.webp', { eager: true }),
};

let cache: ImageVariantMap | null = null;

async function srcSetFor(image: ImageMetadata, widths: number[]): Promise<string | null> {
  // Nie hochskalieren: Kandidaten oberhalb der Quellbreite bringen nur Bytes.
  const usable = widths.filter((w) => w < image.width);
  if (usable.length === 0) return null;

  const candidates = [...usable, image.width];
  const variants = await Promise.all(
    candidates.map((width) => getImage({ src: image, width, format: 'webp', quality: 74 }))
  );
  return variants.map((v, i) => `${v.src} ${candidates[i]}w`).join(', ');
}

/**
 * Baut die Map einmal pro Build und liefert sie danach aus dem Cache.
 * Schlüssel ist die gehashte Original-URL (`ImageMetadata.src`) — genau das,
 * was die React-Komponenten über imgSrc() ohnehin schon in der Hand haben.
 */
export async function getImageVariants(widths: number[] = DEFAULT_WIDTHS): Promise<ImageVariantMap> {
  if (cache) return cache;

  const entries = await Promise.all(
    Object.values(SOURCES).map(async (mod) => {
      const image = mod.default;
      const srcSet = await srcSetFor(image, widths);
      return srcSet ? ([image.src, srcSet] as const) : null;
    })
  );

  cache = Object.fromEntries(entries.filter((e): e is readonly [string, string] => e !== null));
  return cache;
}
