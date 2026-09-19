import MicroSymbol from './TrustIcons';
import './trust-assets.css';

export interface ShiftIllustrationProps { className?: string; }
/** U01: decorative only; no staffing status, names, times or live data. */
export default function ShiftIllustration({ className = '' }: ShiftIllustrationProps) {
  return <div className={`pt-asset pt-shifts ${className}`} aria-hidden="true">
    <p className="pt-shifts__title">Schichten im Pflegealltag</p>
    <ul className="pt-shifts__list">
      <li><MicroSymbol kind="sunrise"/><span>Frühdienst</span><i/></li>
      <li><MicroSymbol kind="sun"/><span>Spätdienst</span><i/></li>
      <li><MicroSymbol kind="moon"/><span>Nachtdienst</span><i/></li>
    </ul>
    <p className="pt-caption">Schematische Darstellung</p>
  </div>;
}
