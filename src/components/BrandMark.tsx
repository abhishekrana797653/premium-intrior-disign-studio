"use client";

interface BrandMarkProps {
  logoSrc?: string;
  size?: number;
  className?: string;
}

export function BrandMark({ logoSrc, size = 38, className = "" }: BrandMarkProps) {
  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt="interior design studio emblem"
        width={size}
        height={size}
        className={`object-contain object-center mix-blend-multiply ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="interior design studio monogram"
      className={className}
    >
      <defs>
        <linearGradient id="idsGoldGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7A5610" />
          <stop offset="28%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#FBF3B8" />
          <stop offset="72%" stopColor="#C49428" />
          <stop offset="100%" stopColor="#7A5610" />
        </linearGradient>
        <linearGradient id="idsGoldSoft" x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B6E18" />
          <stop offset="50%" stopColor="#F5E194" />
          <stop offset="100%" stopColor="#7A5610" />
        </linearGradient>
      </defs>

      {/* Outer Architectural Square Frame */}
      <rect x="4" y="4" width="56" height="56" stroke="url(#idsGoldGrad)" strokeWidth="1.25" />
      {/* Inner Double Arch Portal */}
      <path
        d="M14 52V30C14 20.059 22.059 12 32 12C41.941 12 50 20.059 50 30V52"
        stroke="url(#idsGoldGrad)"
        strokeWidth="1.15"
      />
      <path
        d="M19 52V30.5C19 23.044 24.82 17 32 17C39.18 17 45 23.044 45 30.5V52"
        stroke="url(#idsGoldSoft)"
        strokeWidth="0.7"
        strokeOpacity="0.85"
      />
      {/* Intertwined Minimalist I · D · S Axis */}
      <line x1="32" y1="21" x2="32" y2="46" stroke="url(#idsGoldGrad)" strokeWidth="1.2" />
      <path
        d="M28 24H33.5C38 24 41 27.6 41 33.5C41 39.4 38 43 33.5 43H28"
        stroke="url(#idsGoldGrad)"
        strokeWidth="1.15"
      />
      <line x1="21" y1="52" x2="43" y2="52" stroke="url(#idsGoldGrad)" strokeWidth="1" />
      {/* Subtle Top Keystone Diamond */}
      <polygon points="32,8 34,10.5 32,13 30,10.5" fill="url(#idsGoldGrad)" />
    </svg>
  );
}
