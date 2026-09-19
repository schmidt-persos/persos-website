import MicroSymbol from './TrustIcons';
import './trust-assets.css';

/**
 * U03 — die Dienstwahl als Bild, nicht als Formular.
 *
 * Abweichung von der Lieferung, bewusst: Dort gab es hinter `allowExample` ein
 * <details> mit Radio-Knoepfen. Auf einer Uebersichtsseite ist das eine
 * Bedienoberflaeche, die nichts bedient — sie sieht aus wie eine Dienstbuchung
 * und ist keine. Hier steht deshalb nur der geschlossene Zustand; er braucht
 * kein JavaScript und kann nichts versprechen, was er nicht haelt.
 */
const OPTIONS = [
  { value: 'early', short: 'Früh', time: '06–14' },
  { value: 'late', short: 'Spät', time: '14–22' },
  { value: 'night', short: 'Nacht', time: '22–06' },
] as const;

const CHOSEN = 'late';

export interface WishRosterPreviewProps { className?: string; }

export default function WishRosterPreview({ className = '' }: WishRosterPreviewProps) {
  return (
    <div className={`pt-asset pt-roster ${className}`}>
      <div className="pt-roster__panel" aria-hidden="true">
        <div className="pt-roster__head">
          <MicroSymbol kind="calendar" />
          <span>Beispiel</span>
        </div>
        <div className="pt-roster__grid">
          {OPTIONS.map((option) => (
            <div className="pt-roster__column" key={option.value}>
              <span className="pt-roster__label">{option.short}</span>
              <span className="pt-roster__time">{option.time}</span>
              {[0, 1, 2].map((row) => (
                <span
                  key={row}
                  className={`pt-roster__slot ${CHOSEN === option.value && row === 1 ? 'pt-roster__slot--chosen' : ''}`}
                >
                  {CHOSEN === option.value && row === 1 && <MicroSymbol kind="check" size={16} />}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="pt-caption">Beispiel, keine Dienstbuchung.</p>
    </div>
  );
}
