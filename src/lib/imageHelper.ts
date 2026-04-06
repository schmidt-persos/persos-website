// Astro gibt importierte Bilder als ImageMetadata-Objekt zurück ({src, width, height, format})
// Diese Funktion normalisiert beide Fälle: string (externe URLs) und ImageMetadata
export function imgSrc(img: string | { src: string }): string {
  if (typeof img === "string") return img;
  return img.src;
}
