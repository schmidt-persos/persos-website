import ResponsiveImg from '@/components/shared/ImageVariants';
import { imgSrc } from '@/lib/imageHelper';
import sommerImg from '@/assets/trust/persos-benefit-summer.webp';
import winterImg from '@/assets/trust/persos-benefit-winter.webp';
import './trust-assets.css';

/**
 * U05 — zwei gekippte Rahmen fuer Urlaubs- und Weihnachtsgeld.
 *
 * Abweichung von der Lieferung: Dort kamen die Motive als Props herein, weil
 * A07/A08 beim Bau des Rahmens noch fehlten. Sie liegen inzwischen vor, also
 * stehen sie hier fest — ein Rahmen, der sein Bild erst zur Laufzeit erfaehrt,
 * kann leer ausgeliefert werden, und genau das soll nicht passieren.
 *
 * Der Hinweis "KI-generiert" haengt an ResponsiveImg und kommt von allein.
 */
const FRAMES = [
  { label: 'Urlaub', tone: 'summer', img: sommerImg, alt: 'Strand mit Duenengras' },
  { label: 'Weihnachten', tone: 'winter', img: winterImg, alt: 'Geschmueckter Weihnachtsbaum am Fenster' },
] as const;

export interface SeasonalFramesProps { className?: string; }

export default function SeasonalFrames({ className = '' }: SeasonalFramesProps) {
  return (
    <div className={`pt-asset pt-seasonal ${className}`}>
      <div className="pt-seasonal__layout">
        {FRAMES.map((frame) => (
          <figure key={frame.tone} className={`pt-seasonal__frame pt-seasonal__frame--${frame.tone}`}>
            <div className="pt-seasonal__image">
              <ResponsiveImg
                src={imgSrc(frame.img)}
                sizes="160px"
                alt={frame.alt}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption>{frame.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
