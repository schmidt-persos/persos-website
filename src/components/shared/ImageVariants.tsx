import { createContext, useContext, type ImgHTMLAttributes, type ReactNode } from "react";
import { brauchtKiHinweis, KI_HINWEIS } from "@/data/bildherkunft";

/** Original-URL (ImageMetadata.src) -> srcset-String. Erzeugt in src/lib/imageVariants.ts. */
export type ImageVariantMap = Record<string, string>;

const ImageVariantsContext = createContext<ImageVariantMap>({});

/**
 * Stellt die beim Build erzeugten Bildvarianten im Island-Baum bereit.
 * Ohne Provider liefert der Context ein leeres Objekt — ResponsiveImg rendert
 * dann exakt das, was vorher im Markup stand. Kein Aufrufer bricht.
 */
export const ImageVariantsProvider = ({
  value,
  children,
}: {
  value?: ImageVariantMap;
  children: ReactNode;
}) => (
  <ImageVariantsContext.Provider value={value ?? {}}>{children}</ImageVariantsContext.Provider>
);

export function useImageSrcSet(src: string): string | undefined {
  return useContext(ImageVariantsContext)[src];
}

type ResponsiveImgProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  /**
   * Breite, in der das Bild tatsächlich dargestellt wird (z. B. "56px" oder
   * "(min-width: 768px) 33vw, 100vw"). Wirkt nur, wenn ein srcset vorliegt.
   */
  sizes?: string;
};

/**
 * Der sichtbare Hinweis auf ein KI-erzeugtes Bild.
 *
 * Bewusst KEINE Hülle um das <img>: die Aufrufer geben dem Bild Klassen wie
 * `w-full h-full object-cover` innerhalb eines positionierten Containers. Ein
 * zusätzliches Wrapper-Element würde genau diese Layouts verändern. Der Hinweis
 * ist deshalb ein Geschwister und hängt sich an den nächsten positionierten
 * Vorfahren — in aller Regel der Bildcontainer selbst.
 *
 * `aria-hidden` steht bewusst NICHT dran: die Angabe ist eine Information für
 * alle, nicht Dekoration.
 */
export const KiHinweis = ({ className = "" }: { className?: string }) => (
  <span className={`ki-hinweis ${className}`}>{KI_HINWEIS}</span>
);

/**
 * Drop-in-Ersatz für <img>. Hängt srcset/sizes an, sobald für die Quelle
 * Varianten existieren, und verhält sich sonst wie ein normales <img>.
 *
 * Zusätzlich: Ist die Quelle in src/data/bildherkunft.ts als fotorealistisches
 * KI-Bild geführt, kommt der Hinweis automatisch mit. Damit sind alle Stellen
 * abgedeckt, die diese Komponente benutzen — ohne dass jemand daran denken muss.
 */
export const ResponsiveImg = ({ src, sizes, ...rest }: ResponsiveImgProps) => {
  const srcSet = useImageSrcSet(src);
  const bild = <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} {...rest} />;
  if (!brauchtKiHinweis(src)) return bild;
  return (
    <>
      {bild}
      <KiHinweis />
    </>
  );
};

export default ResponsiveImg;
