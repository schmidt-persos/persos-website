import MicroSymbol from './TrustIcons';
import './trust-assets.css';

export interface PremiumChipsProps { className?: string; horizontal?: boolean; }
/** U04: information chips, deliberately not tabs, buttons or checkboxes. */
export default function PremiumChips({ className = '', horizontal = false }: PremiumChipsProps) {
  return <ul className={`pt-asset pt-premiums ${horizontal ? 'pt-premiums--horizontal' : ''} ${className}`} aria-label="Zuschlagsarten">
    <li><MicroSymbol kind="moon"/><span>Nacht</span></li>
    <li><MicroSymbol kind="calendar"/><span>Sonntag</span></li>
    <li><MicroSymbol kind="sun"/><span>Feiertag</span></li>
  </ul>;
}
