import type { PrinterCategory } from "@/lib/content";

/**
 * Original, unbranded device illustrations for the printer types section.
 * All share one viewBox, palette and lighting so the cards stay consistent.
 */

type Kind = PrinterCategory["key"];

const BODY = "#EEF2F8";
const BODY_DARK = "#C9D3E1";
const SLOT = "#071426";
const CYAN = "#06B6D4";
const BLUE = "#2563EB";

function Defs({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}-body`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#D5DEEA" />
      </linearGradient>
      <linearGradient id={`${p}-accent`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={BLUE} />
        <stop offset="1" stopColor={CYAN} />
      </linearGradient>
      <radialGradient id={`${p}-glow`} cx="0.5" cy="0.55" r="0.5">
        <stop offset="0" stopColor={BLUE} stopOpacity="0.45" />
        <stop offset="1" stopColor={BLUE} stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Screen({ x, y, w = 36, h = 16, p }: { x: number; y: number; w?: number; h?: number; p: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#0B1F38" />
      <rect x={x + 5} y={y + h / 2 - 1.5} width={w * 0.55} height="3" rx="1.5" fill={`url(#${p}-accent)`} />
    </g>
  );
}

/** A compact desktop printer, reused by several kinds. */
function CompactPrinter({ p, x = 0, y = 0, s = 1 }: { p: string; x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* input paper */}
      <rect x="-42" y="-58" width="84" height="44" rx="2" fill="#FFFFFF" transform="rotate(-5)" />
      <path d="M-62 -18 H62 L70 -6 H-70 Z" fill={BODY} />
      <rect x="-74" y="-8" width="148" height="66" rx="12" fill={`url(#${p}-body)`} />
      <rect x="-60" y="2" width="30" height="3" rx="1.5" fill={`url(#${p}-accent)`} />
      <circle cx="-60" cy="18" r="3" fill={CYAN} />
      <Screen x={22} y={6} p={p} />
      <rect x="-46" y="32" width="92" height="7" rx="3.5" fill={SLOT} />
      {/* output paper */}
      <rect x="-34" y="36" width="68" height="26" rx="2" fill="#FFFFFF" />
      <rect x="-26" y="44" width="34" height="3" rx="1.5" fill="#94A3B8" />
      <rect x="-26" y="51" width="48" height="3" rx="1.5" fill="#CBD5E1" />
      <path d="M-58 58 H58 L66 70 H-66 Z" fill={BODY_DARK} />
    </g>
  );
}

function Shadow({ cx = 160, cy = 176, rx = 92 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry="9" fill="#000" fillOpacity="0.35" />;
}

export default function DeviceArt({ kind, className = "" }: { kind: Kind; className?: string }) {
  const p = `da-${kind}`;
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <Defs p={p} />
      <circle cx="160" cy="110" r="110" fill={`url(#${p}-glow)`} />
      {kind === "home" && (
        <>
          <Shadow />
          <CompactPrinter p={p} x={160} y={104} s={1.05} />
        </>
      )}

      {kind === "office" && (
        <>
          <Shadow rx={78} cy={184} />
          {/* cabinet with trays */}
          <rect x="102" y="124" width="116" height="56" rx="6" fill={BODY_DARK} />
          <rect x="108" y="130" width="104" height="20" rx="4" fill={BODY} />
          <rect x="108" y="154" width="104" height="20" rx="4" fill={BODY} />
          <rect x="146" y="138" width="28" height="4" rx="2" fill={BODY_DARK} />
          <rect x="146" y="162" width="28" height="4" rx="2" fill={BODY_DARK} />
          {/* main unit */}
          <rect x="94" y="54" width="132" height="74" rx="10" fill={`url(#${p}-body)`} />
          {/* document feeder */}
          <path d="M104 40 H210 Q216 40 216 46 V54 H98 V46 Q98 40 104 40 Z" fill={BODY} />
          <rect x="120" y="32" width="70" height="10" rx="2" fill="#FFFFFF" />
          {/* output bay */}
          <rect x="108" y="82" width="74" height="26" rx="4" fill={SLOT} fillOpacity="0.9" />
          <rect x="114" y="92" width="58" height="12" rx="1.5" fill="#FFFFFF" />
          {/* panel */}
          <path d="M226 62 L252 58 L252 84 L226 88 Z" fill="#0B1F38" />
          <rect x="231" y="68" width="16" height="3" rx="1.5" fill={CYAN} />
          <rect x="231" y="75" width="10" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.4" />
          <rect x="104" y="62" width="30" height="3" rx="1.5" fill={`url(#${p}-accent)`} />
          <circle cx="210" cy="114" r="3" fill={CYAN} />
        </>
      )}

      {kind === "wireless" && (
        <>
          <Shadow cx={146} />
          <CompactPrinter p={p} x={146} y={106} s={0.95} />
          <g transform="translate(238 56)">
            <path d="M-14 4 a20 20 0 0 1 28 0" stroke={CYAN} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M-24 -6 a34 34 0 0 1 48 0" stroke={CYAN} strokeOpacity="0.65" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M-34 -16 a48 48 0 0 1 68 0" stroke={CYAN} strokeOpacity="0.3" strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="0" cy="14" r="5" fill={CYAN} />
          </g>
          {/* phone */}
          <g transform="translate(252 118)">
            <rect x="-15" y="-26" width="30" height="52" rx="6" fill="#0B1F38" stroke="#FFFFFF" strokeOpacity="0.5" />
            <rect x="-9" y="-16" width="18" height="3" rx="1.5" fill={CYAN} />
            <rect x="-9" y="-9" width="12" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.4" />
            <rect x="-9" y="8" width="18" height="8" rx="3" fill={BLUE} />
          </g>
          <path d="M236 120 H214" stroke={CYAN} strokeWidth="2" strokeDasharray="3 5" className="animate-dash" />
        </>
      )}

      {kind === "multifunction" && (
        <>
          <Shadow rx={98} />
          {/* document feeder with paper */}
          <rect x="112" y="30" width="96" height="20" rx="2" fill="#FFFFFF" transform="rotate(-6 160 40)" />
          <path d="M98 46 H222 Q230 46 232 54 L234 60 H86 L88 54 Q90 46 98 46 Z" fill={BODY} />
          {/* scanner lid */}
          <rect x="82" y="58" width="156" height="16" rx="5" fill={`url(#${p}-body)`} />
          <rect x="82" y="72" width="156" height="3" fill={BODY_DARK} />
          {/* body */}
          <rect x="78" y="74" width="164" height="84" rx="12" fill={`url(#${p}-body)`} />
          <Screen x={182} y={84} w={46} h={22} p={p} />
          <rect x="92" y="84" width="34" height="3" rx="1.5" fill={`url(#${p}-accent)`} />
          <rect x="100" y="116" width="112" height="8" rx="4" fill={SLOT} />
          <rect x="114" y="120" width="84" height="22" rx="2" fill="#FFFFFF" />
          <rect x="122" y="127" width="38" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="122" y="134" width="56" height="3" rx="1.5" fill="#CBD5E1" />
          <path d="M92 146 H228" stroke={BODY_DARK} strokeWidth="2" />
          <path d="M96 158 H224 L232 170 H88 Z" fill={BODY_DARK} />
        </>
      )}

      {kind === "network" && (
        <>
          {/* links */}
          <g stroke={CYAN} strokeWidth="2" strokeDasharray="3 6" fill="none" className="animate-dash">
            <path d="M160 110 L60 52" />
            <path d="M160 110 L262 52" />
            <path d="M160 110 L262 162" />
            <path d="M160 110 L58 162" />
          </g>
          {[
            [60, 52],
            [262, 52],
            [262, 162],
            [58, 162],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <rect x="-20" y="-15" width="40" height="27" rx="4" fill="#0B1F38" stroke="#FFFFFF" strokeOpacity="0.45" />
              <rect x="-14" y="-9" width="20" height="3" rx="1.5" fill={CYAN} />
              <rect x="-14" y="-3" width="14" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.35" />
              <rect x="-6" y="12" width="12" height="5" fill="#C9D3E1" />
              <rect x="-12" y="16" width="24" height="3" rx="1.5" fill="#C9D3E1" />
            </g>
          ))}
          <circle cx="160" cy="110" r="58" fill={BLUE} fillOpacity="0.14" />
          <Shadow cy={160} rx={60} />
          <CompactPrinter p={p} x={160} y={96} s={0.72} />
        </>
      )}

      {kind === "scanner" && (
        <>
          <Shadow rx={112} cy={168} />
          {/* raised lid */}
          <path d="M70 116 L94 46 Q96 40 102 40 H218 Q224 40 226 46 L250 116 Z" fill={`url(#${p}-body)`} />
          <path d="M84 112 L104 52 H216 L236 112 Z" fill="#E2E8F1" />
          {/* base */}
          <rect x="60" y="114" width="200" height="48" rx="10" fill={`url(#${p}-body)`} />
          {/* glass */}
          <rect x="74" y="118" width="172" height="12" rx="3" fill="#0B1F38" />
          <g className="animate-scan-x" style={{ ["--scan-distance" as string]: "150px" } as React.CSSProperties}>
            <rect x="80" y="116" width="6" height="16" rx="3" fill={CYAN} />
            <rect x="74" y="114" width="18" height="20" rx="6" fill={CYAN} fillOpacity="0.25" />
          </g>
          <rect x="74" y="142" width="40" height="3" rx="1.5" fill={`url(#${p}-accent)`} />
          <circle cx="238" cy="146" r="4" fill={CYAN} />
          <circle cx="224" cy="146" r="4" fill={BODY_DARK} />
        </>
      )}
    </svg>
  );
}
