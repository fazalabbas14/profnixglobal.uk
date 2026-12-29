'use client';

export function BrandMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pfxBrandGrad" x1="14" y1="14" x2="54" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2AF5B8" />
          <stop offset="48%" stopColor="#26D0CE" />
          <stop offset="100%" stopColor="#9B7BFF" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="#061D1A" stroke="rgba(42,245,184,0.28)" strokeWidth="1.5" />
      <path
        d="M18 46V18h16.5c6.9 0 11.5 4.2 11.5 10.6 0 6.3-4.6 10.5-11.5 10.5H25.2V46H18Z"
        fill="#FFFFFF"
      />
      <path
        d="M25.2 32.8h8.7c3.1 0 5-1.6 5-4.2s-1.9-4.3-5-4.3h-8.7v8.5Z"
        fill="#061D1A"
      />
      <rect x="18" y="48.5" width="28" height="3.2" rx="1.6" fill="url(#pfxBrandGrad)" />
      <circle cx="47" cy="17" r="4" fill="#2AF5B8" />
    </svg>
  );
}
