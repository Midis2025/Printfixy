/**
 * Original illustration: a laptop, a router and an unbranded printer connected
 * over a home or office network. Used in the About section.
 */
export default function ConnectedSetup({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 420"
      className={className}
      role="img"
      aria-labelledby="cs-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="cs-title">
        Illustration of a laptop and an unbranded printer connected through a wireless router
      </title>
      <defs>
        <linearGradient id="cs-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1F38" />
          <stop offset="1" stopColor="#071426" />
        </linearGradient>
        <linearGradient id="cs-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D5DEEA" />
        </linearGradient>
        <linearGradient id="cs-accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
        <radialGradient id="cs-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2563EB" stopOpacity="0.5" />
          <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <pattern id="cs-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0 H0 V28" fill="none" stroke="#FFFFFF" strokeOpacity="0.05" />
        </pattern>
      </defs>

      <rect width="520" height="420" rx="28" fill="url(#cs-bg)" />
      <rect width="520" height="420" rx="28" fill="url(#cs-grid)" />
      <circle cx="260" cy="200" r="190" fill="url(#cs-glow)" />

      {/* Links */}
      <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 8" className="animate-dash">
        <path d="M260 118 C 200 150, 170 190, 150 238" stroke="#06B6D4" />
        <path d="M260 118 C 320 150, 350 190, 372 238" stroke="#06B6D4" />
        <path d="M190 300 H 300" stroke="#2563EB" strokeOpacity="0.8" />
      </g>

      {/* Router */}
      <g transform="translate(260 96)">
        <path d="M-18 -22 a26 26 0 0 1 36 0" stroke="#06B6D4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M-30 -34 a42 42 0 0 1 60 0" stroke="#06B6D4" strokeOpacity="0.5" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <rect x="-46" y="-6" width="92" height="30" rx="10" fill="url(#cs-body)" />
        <rect x="-34" y="-20" width="4" height="16" rx="2" fill="#C9D3E1" />
        <rect x="30" y="-20" width="4" height="16" rx="2" fill="#C9D3E1" />
        <circle cx="-26" cy="9" r="3" fill="#06B6D4" />
        <circle cx="-14" cy="9" r="3" fill="#06B6D4" />
        <circle cx="-2" cy="9" r="3" fill="#2563EB" />
        <rect x="12" y="7" width="22" height="4" rx="2" fill="#C9D3E1" />
      </g>

      {/* Laptop */}
      <g transform="translate(128 250)">
        <rect x="-74" y="-8" width="148" height="96" rx="9" fill="#0B1F38" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
        <rect x="-64" y="2" width="128" height="76" rx="4" fill="#11294A" />
        {/* print dialog on screen */}
        <rect x="-50" y="12" width="100" height="56" rx="6" fill="#FFFFFF" />
        <rect x="-40" y="22" width="44" height="5" rx="2.5" fill="#0B1F38" />
        <rect x="-40" y="33" width="72" height="4" rx="2" fill="#CBD5E1" />
        <rect x="-40" y="41" width="60" height="4" rx="2" fill="#CBD5E1" />
        <rect x="8" y="52" width="34" height="10" rx="5" fill="url(#cs-accent)" />
        <path d="M-90 88 H90 L82 100 H-82 Z" fill="url(#cs-body)" />
        <rect x="-16" y="88" width="32" height="4" rx="2" fill="#C9D3E1" />
      </g>

      {/* Printer */}
      <g transform="translate(384 296)">
        <ellipse cx="0" cy="58" rx="80" ry="8" fill="#000" fillOpacity="0.35" />
        <rect x="-38" y="-66" width="76" height="40" rx="2" fill="#FFFFFF" transform="rotate(-5)" />
        <path d="M-58 -30 H58 L66 -18 H-66 Z" fill="#EEF2F8" />
        <rect x="-70" y="-20" width="140" height="66" rx="12" fill="url(#cs-body)" />
        <rect x="-56" y="-10" width="30" height="3" rx="1.5" fill="url(#cs-accent)" />
        <circle cx="-56" cy="6" r="3.5" fill="#06B6D4" />
        <rect x="18" y="-8" width="38" height="18" rx="4" fill="#0B1F38" />
        <path d="M27 1 l3 3 l5 -6" stroke="#06B6D4" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-44" y="20" width="88" height="7" rx="3.5" fill="#071426" />
        <rect x="-32" y="24" width="64" height="24" rx="2" fill="#FFFFFF" />
        <rect x="-24" y="31" width="30" height="3" rx="1.5" fill="#94A3B8" />
        <rect x="-24" y="38" width="44" height="3" rx="1.5" fill="#CBD5E1" />
        <path d="M-56 46 H56 L64 58 H-64 Z" fill="#C9D3E1" />
      </g>

      {/* Status chip */}
      <g transform="translate(36 34)">
        <rect width="150" height="40" rx="12" fill="#FFFFFF" fillOpacity="0.06" stroke="#FFFFFF" strokeOpacity="0.14" />
        <circle cx="22" cy="20" r="5" fill="#22C55E" />
        <rect x="36" y="14" width="64" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="36" y="23" width="96" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.3" />
      </g>
    </svg>
  );
}
