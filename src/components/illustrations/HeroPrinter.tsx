/**
 * Original, unbranded printer illustration for the hero section.
 * Pure SVG: no photographs, logos or manufacturer designs.
 */
export default function HeroPrinter({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 470"
      className={className}
      role="img"
      aria-labelledby="hero-printer-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="hero-printer-title">
        Illustration of a modern, unbranded wireless printer printing a page
      </title>
      <defs>
        <linearGradient id="hp-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D7E0EC" />
        </linearGradient>
        <linearGradient id="hp-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F7FB" />
          <stop offset="1" stopColor="#E3E9F2" />
        </linearGradient>
        <linearGradient id="hp-front-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0B1F38" stopOpacity="0.10" />
          <stop offset="0.25" stopColor="#0B1F38" stopOpacity="0" />
          <stop offset="0.75" stopColor="#0B1F38" stopOpacity="0" />
          <stop offset="1" stopColor="#0B1F38" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="hp-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1F38" />
          <stop offset="1" stopColor="#11294A" />
        </linearGradient>
        <linearGradient id="hp-accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
        <radialGradient id="hp-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2563EB" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#06B6D4" stopOpacity="0.12" />
          <stop offset="1" stopColor="#06B6D4" stopOpacity="0" />
        </radialGradient>
        <clipPath id="hp-paper-clip">
          <rect x="120" y="300" width="320" height="140" />
        </clipPath>
        <clipPath id="hp-input-clip">
          <rect x="140" y="40" width="280" height="140" />
        </clipPath>
      </defs>

      {/* Ambient glow + orbit rings */}
      <circle cx="280" cy="250" r="230" fill="url(#hp-glow)" />
      <ellipse cx="280" cy="250" rx="250" ry="170" fill="none" stroke="#FFFFFF" strokeOpacity="0.08" />
      <ellipse cx="280" cy="250" rx="205" ry="135" fill="none" stroke="#06B6D4" strokeOpacity="0.18" strokeDasharray="4 8" className="animate-dash" />

      {/* Connection nodes on the orbit */}
      <g>
        <circle cx="62" cy="215" r="6" fill="#06B6D4" />
        <circle cx="62" cy="215" r="6" fill="#06B6D4" className="animate-pulse-ring" style={{ transformOrigin: "62px 215px" }} />
        <circle cx="500" cy="330" r="5" fill="#2563EB" />
        <circle cx="440" cy="110" r="4" fill="#FFFFFF" fillOpacity="0.7" />
      </g>

      {/* Floor shadow */}
      <ellipse cx="280" cy="402" rx="200" ry="18" fill="#000" fillOpacity="0.35" />

      {/* Input paper at the back */}
      <g clipPath="url(#hp-input-clip)">
        <rect x="186" y="70" width="188" height="130" rx="4" fill="#FFFFFF" transform="rotate(-4 280 135)" />
        <rect x="176" y="84" width="188" height="120" rx="4" fill="#EEF2F8" transform="rotate(-8 270 144)" />
      </g>
      {/* Input tray back plate */}
      <path d="M170 172 L390 172 L398 182 L162 182 Z" fill="#C5D0DF" />

      {/* Top surface (perspective) */}
      <path d="M128 176 L432 176 Q446 176 452 188 L466 214 L94 214 L108 188 Q114 176 128 176 Z" fill="url(#hp-top)" />
      <path d="M150 192 L410 192" stroke="#C9D3E1" strokeWidth="2" strokeLinecap="round" />

      {/* Main body */}
      <rect x="92" y="212" width="376" height="152" rx="20" fill="url(#hp-body)" />
      <rect x="92" y="212" width="376" height="152" rx="20" fill="url(#hp-front-shade)" />
      <rect x="92.5" y="212.5" width="375" height="151" rx="19.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.9" />

      {/* Accent strip */}
      <rect x="112" y="228" width="64" height="4" rx="2" fill="url(#hp-accent)" />

      {/* Status light */}
      <circle cx="122" cy="256" r="5" fill="#06B6D4" />
      <circle cx="122" cy="256" r="9" fill="#06B6D4" fillOpacity="0.18" />

      {/* Control panel */}
      <g>
        <rect x="318" y="226" width="128" height="58" rx="10" fill="url(#hp-screen)" />
        <rect x="318.5" y="226.5" width="127" height="57" rx="9.5" fill="none" stroke="#06B6D4" strokeOpacity="0.35" />
        <circle cx="338" cy="246" r="8" fill="#06B6D4" fillOpacity="0.16" />
        <path d="M334 246 l3 3 l5 -6" stroke="#06B6D4" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="353" y="241" width="62" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="353" y="250" width="40" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.35" />
        <rect x="330" y="265" width="104" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.1" />
        <rect x="330" y="265" width="70" height="5" rx="2.5" fill="url(#hp-accent)" />
      </g>
      {/* Buttons */}
      <circle cx="336" cy="300" r="5" fill="#C5D0DF" />
      <circle cx="354" cy="300" r="5" fill="#C5D0DF" />
      <rect x="370" y="295" width="22" height="10" rx="5" fill="#2563EB" fillOpacity="0.85" />

      {/* Output slot */}
      <rect x="142" y="296" width="240" height="14" rx="7" fill="#0B1F38" />
      <rect x="148" y="299" width="228" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.08" />

      {/* Paper tray (lower cassette line) */}
      <path d="M112 338 H448" stroke="#C5D0DF" strokeWidth="2" />
      <rect x="250" y="346" width="60" height="6" rx="3" fill="#C5D0DF" />

      {/* Paper coming out */}
      <g clipPath="url(#hp-paper-clip)">
        <g className="animate-paper">
          <rect x="166" y="304" width="192" height="118" rx="3" fill="#FFFFFF" />
          <rect x="186" y="324" width="96" height="7" rx="3.5" fill="#0B1F38" fillOpacity="0.85" />
          <rect x="186" y="340" width="150" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="186" y="350" width="136" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="186" y="360" width="144" height="4" rx="2" fill="#94A3B8" fillOpacity="0.7" />
          <rect x="186" y="374" width="58" height="32" rx="4" fill="url(#hp-accent)" fillOpacity="0.85" />
          <rect x="252" y="376" width="84" height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
          <rect x="252" y="386" width="70" height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
        </g>
      </g>

      {/* Output tray */}
      <path d="M132 364 H428 L446 392 Q448 398 441 398 H119 Q112 398 114 392 Z" fill="#E3E9F2" />
      <path d="M119 398 H441" stroke="#B8C4D6" strokeWidth="2" strokeLinecap="round" />

      {/* Wireless signal */}
      <g transform="translate(470 150)">
        <circle cx="0" cy="0" r="30" fill="#0B1F38" fillOpacity="0.9" stroke="#06B6D4" strokeOpacity="0.5" />
        <path d="M-11 2 a15 15 0 0 1 22 0" stroke="#06B6D4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M-17 -5 a24 24 0 0 1 34 0" stroke="#06B6D4" strokeOpacity="0.6" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="9" r="3.5" fill="#06B6D4" />
      </g>
      <path d="M440 168 Q 430 190 420 212" stroke="#06B6D4" strokeOpacity="0.5" strokeWidth="2" strokeDasharray="3 6" fill="none" className="animate-dash" />
    </svg>
  );
}
