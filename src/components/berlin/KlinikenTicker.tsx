// Marquee-Ticker – läuft endlos von rechts nach links, kein JS nötig
const KLINIKEN = [
  "🏥 Charité – Universitätsmedizin",
  "🏥 Vivantes Klinikum Neukölln",
  "🏥 Vivantes Friedrichshain",
  "🏥 DRK Kliniken Westend",
  "🏥 Helios Klinikum Berlin-Buch",
  "🏥 Vivantes Klinikum Spandau",
  "🏥 DRK Kliniken Köpenick",
  "🏥 Park-Klinik Weißensee",
  "🏥 Caritas-Klinik St. Anna",
  "🏥 Vivantes Auguste-Viktoria",
  "🏥 Helios Emil von Behring",
  "🏥 Ev. Waldkrankenhaus Spandau",
  "🏥 Martin Luther Krankenhaus",
  "🏥 Unfallkrankenhaus Berlin",
  "🏥 Sana Klinikum Lichtenberg",
  "🏥 Franziskus-Krankenhaus",
];

// Double for seamless loop
const DOUBLE = [...KLINIKEN, ...KLINIKEN];

const KlinikenTicker = () => (
  <div className="marquee-container bg-slate-900 border-y border-white/8 py-3 overflow-hidden relative">
    {/* Edge fades */}
    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

    {/* Label */}
    <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20">
      <span className="bg-orange-500 text-white text-[10px] font-heading font-bold uppercase tracking-widest px-2.5 py-1 rounded-full whitespace-nowrap">
        200+ Partner
      </span>
    </div>

    <div
      className="flex gap-8 whitespace-nowrap pl-36"
      style={{
        animation: "ticker 40s linear infinite",
        willChange: "transform",
      }}
    >
      {DOUBLE.map((k, i) => (
        <span key={i} className="text-white/40 text-[13px] font-heading font-medium flex-shrink-0 flex items-center gap-2">
          {k}
          {i !== DOUBLE.length - 1 && (
            <span className="text-white/15 ml-4">·</span>
          )}
        </span>
      ))}
    </div>

    <style>{`
      @keyframes ticker {
        0%   { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `}</style>
  </div>
);

export default KlinikenTicker;
