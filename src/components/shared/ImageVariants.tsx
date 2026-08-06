import { createContext, useContext, type ImgHTMLAttributes, type ReactNode } from "react";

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
 * Drop-in-Ersatz für <img>. Hängt srcset/sizes an, sobald für die Quelle
 * Varianten existieren, und verhält sich sonst wie ein normales <img>.
 */
export const ResponsiveImg = ({ src, sizes, ...rest }: ResponsiveImgProps) => {
  const srcSet = useImageSrcSet(src);
  return <img src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined} {...rest} />;
};

export default ResponsiveImg;
