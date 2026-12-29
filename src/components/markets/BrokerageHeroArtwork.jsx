'use client';

export function BrokerageHeroArtwork({ paused = false }) {
  return (
    <div className={`hero-artwork ${paused ? 'hero-paused' : ''}`} aria-hidden="true">
      <svg
        viewBox="0 0 600 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-artwork-svg"
      >
        <defs>
          <linearGradient id="pfxSlabBlue" x1="255" y1="36" x2="395" y2="215" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B8BFF" />
            <stop offset="55%" stopColor="#1668FF" />
            <stop offset="100%" stopColor="#0E47B5" />
          </linearGradient>
          <linearGradient id="pfxSlabGlass" x1="120" y1="310" x2="465" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D1E36" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#142B4D" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#1A3966" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="pfxBaseSlab" x1="130" y1="352" x2="380" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1A30" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#122746" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="pfxCurveWhite" x1="62" y1="378" x2="540" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="48%" stopColor="#CFE2FF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="pfxCurveGold" x1="115" y1="382" x2="528" y2="184" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C59B43" stopOpacity="0.08" />
            <stop offset="52%" stopColor="#DFBE73" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#C59B43" stopOpacity="0.45" />
          </linearGradient>
          <radialGradient id="pfxGlowBlue" cx="56%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#1668FF" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#0C2C61" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient lighting glow */}
        <circle cx="325" cy="215" r="215" fill="url(#pfxGlowBlue)" className="artwork-glow" />

        {/* Concentric orbital circles (matching architectural reference) */}
        <circle cx="305" cy="212" r="168" stroke="rgba(255,255,255,0.065)" strokeWidth="1" />
        <circle
          cx="305"
          cy="212"
          r="116"
          stroke="rgba(197,155,67,0.16)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />

        {/* Bottom horizontal base slab */}
        <polygon
          points="146,356 368,356 382,334 160,334"
          fill="url(#pfxBaseSlab)"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />

        {/* Primary lower diagonal folded slab */}
        <polygon
          points="126,316 322,126 488,126 456,158 342,158 294,204 294,204 178,316"
          fill="url(#pfxSlabGlass)"
          stroke="rgba(96,165,250,0.34)"
          strokeWidth="1"
          className="artwork-float-slow"
        />

        {/* Subtle inner bevel lines on lower slab */}
        <polyline
          points="148,308 328,134 468,134"
          stroke="rgba(255,255,255,0.11)"
          strokeWidth="1"
          fill="none"
          className="artwork-float-slow"
        />

        {/* Bold upper solid electric-blue diagonal plane */}
        <polygon
          points="228,214 348,48 446,48 326,214"
          fill="url(#pfxSlabBlue)"
          className="artwork-float"
        />

        {/* Crisp gold edge highlight along the lower lip of the blue plane */}
        <line
          x1="228"
          y1="214"
          x2="326"
          y2="214"
          stroke="#DFBE73"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="artwork-float"
        />

        {/* Main sweeping white orbital trajectory curve */}
        <path
          d="M 88 370 C 186 332, 232 238, 352 186 C 424 156, 482 136, 540 112"
          stroke="url(#pfxCurveWhite)"
          strokeWidth="1.9"
          strokeLinecap="round"
          fill="none"
        />

        {/* Secondary sweeping gold trajectory curve */}
        <path
          d="M 142 356 C 248 298, 308 260, 384 226 C 436 202, 484 190, 526 178"
          stroke="url(#pfxCurveGold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Terminal white halo node at upper right */}
        <circle
          cx="540"
          cy="112"
          r="15"
          fill="rgba(22,104,255,0.14)"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1"
          className="artwork-pulse"
        />
        <circle cx="540" cy="112" r="4.5" fill="#FFFFFF" />

        {/* Small accent vertex dot */}
        <circle cx="446" cy="48" r="3.2" fill="#DFBE73" />
      </svg>
    </div>
  );
}
