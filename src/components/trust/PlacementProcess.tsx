import MicroSymbol, { CareTeamIcon } from './TrustIcons';
import './trust-assets.css';

export interface PlacementProcessProps { className?: string; }
/** U02: explanatory sequence, not a live progress bar or interactive control. */
export default function PlacementProcess({ className = '' }: PlacementProcessProps) {
  return <div className={`pt-asset pt-process ${className}`}>
    <ol className="pt-process__list" aria-label="Ablauf einer Besetzung">
      <li><span className="pt-process__disc"><MicroSymbol kind="document"/></span><span>Anfrage</span></li>
      <li><span className="pt-process__disc"><CareTeamIcon width={25} height={25}/></span><span>Abstimmung</span></li>
      <li><span className="pt-process__disc pt-process__disc--end"><MicroSymbol kind="check"/></span><span>Besetzung</span></li>
    </ol>
  </div>;
}
