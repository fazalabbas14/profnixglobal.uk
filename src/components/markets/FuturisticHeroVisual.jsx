'use client';

export function FuturisticHeroVisual({ paused = false }) {
  return (
    <div className={`hero-stage ${paused ? 'hero-paused' : ''}`} aria-hidden="true">
      {/* Ambient multi-spectrum underglow behind the 3D core */}
      <div className="hero-core-aura" />

      {/* Precision orbital telemetry arc */}
      <svg
        className="hero-stage-rings"
        viewBox="0 0 920 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pfxRingSpectrum" x1="110" y1="170" x2="810" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2AF5B8" stopOpacity="0.05" />
            <stop offset="28%" stopColor="#2AF5B8" stopOpacity="0.55" />
            <stop offset="56%" stopColor="#2BC9F6" stopOpacity="0.55" />
            <stop offset="82%" stopColor="#9B7BFF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#9B7BFF" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <ellipse
          cx="460"
          cy="210"
          rx="395"
          ry="82"
          stroke="url(#pfxRingSpectrum)"
          strokeWidth="1.2"
          strokeDasharray="4 7"
        />
        <ellipse
          cx="460"
          cy="218"
          rx="290"
          ry="52"
          stroke="rgba(42, 245, 184, 0.16)"
          strokeWidth="1"
        />
        <circle cx="136" cy="176" r="3.5" fill="#2AF5B8" />
        <circle cx="786" cy="176" r="3.5" fill="#9B7BFF" />
      </svg>

      {/* 3D Sculpted Financial Intelligence Hardware Core */}
      <div className="hero-core-frame">
        <img
          src="/images/hero-core.jpg"
          alt=""
          className="hero-core-img"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  );
}
