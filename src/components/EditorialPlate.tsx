"use client";

import type { ReactNode } from "react";

interface EditorialPlateProps {
  src?: string;
  slot: string;
  alt: string;
  className?: string;
  objectPositionClass?: string;
  priority?: boolean;
  children?: ReactNode;
}

/**
 * Renders the real Codex image when present in public/images/<slot>.*
 * using mobile-safe centered framing (object-cover object-center).
 * Before Codex assets are added, displays a pure-white (#FFFFFF) and
 * metallic-gold architectural gallery plate tailored to each section slot.
 */
export function EditorialPlate({
  src,
  slot,
  alt,
  className = "",
  objectPositionClass = "object-center",
  priority = false,
}: EditorialPlateProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={`h-full w-full object-cover ${objectPositionClass} ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative h-full w-full overflow-hidden bg-white ${className}`}
    >
      {renderArchitecturalPlate(slot)}
    </div>
  );
}

function GoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7A5610" />
        <stop offset="26%" stopColor="#C89B2D" />
        <stop offset="48%" stopColor="#FBF3B8" />
        <stop offset="68%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#855E12" />
      </linearGradient>
      <linearGradient id={`${id}-gold-v`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#8C6215" />
        <stop offset="32%" stopColor="#F8E89A" />
        <stop offset="56%" stopColor="#C99A2E" />
        <stop offset="100%" stopColor="#7A5610" />
      </linearGradient>
      <linearGradient id={`${id}-gold-h`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8C6215" />
        <stop offset="30%" stopColor="#D4AF37" />
        <stop offset="50%" stopColor="#FCF5C7" />
        <stop offset="72%" stopColor="#C89B2D" />
        <stop offset="100%" stopColor="#7A5610" />
      </linearGradient>
      <linearGradient id={`${id}-shade`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#F7F7F7" />
        <stop offset="100%" stopColor="#ECECEC" />
      </linearGradient>
      <linearGradient id={`${id}-wall`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F2F2F2" />
        <stop offset="22%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#FFFFFF" />
        <stop offset="78%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#F2F2F2" />
      </linearGradient>
      <radialGradient id={`${id}-light`} cx="50%" cy="32%" r="60%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
        <stop offset="65%" stopColor="#F9F9F9" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#EAEAEA" stopOpacity="0.88" />
      </radialGradient>
      <radialGradient id={`${id}-halo-glow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FBF3B8" stopOpacity="0.34" />
        <stop offset="55%" stopColor="#D4AF37" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function renderArchitecturalPlate(slot: string) {
  switch (slot) {
    case "hero-atelier":
      return (
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="hero" />
          {/* Pure Optical White Double-Height Gallery */}
          <rect width="1600" height="900" fill="url(#hero-wall)" />
          <ellipse cx="800" cy="245" rx="560" ry="320" fill="url(#hero-halo-glow)" />

          {/* Architectural Perspective Lines */}
          <polygon points="0,0 440,140 440,680 0,900" fill="#F6F6F6" />
          <polygon points="1600,0 1160,140 1160,680 1600,900" fill="#F6F6F6" />
          <polygon points="0,900 440,680 1160,680 1600,900" fill="url(#hero-shade)" />
          <polygon points="0,0 440,140 1160,140 1600,0" fill="#FAFAFA" />

          {/* Recessed Fluted Pure-White Side Panels */}
          {[80, 145, 210, 275, 340].map((x) => (
            <line key={`l-${x}`} x1={x} y1={0} x2={x + 120} y2={900} stroke="#EAEAEA" strokeWidth="1" opacity="0.6" />
          ))}
          {[1520, 1455, 1390, 1325, 1260].map((x) => (
            <line key={`r-${x}`} x1={x} y1={0} x2={x - 120} y2={900} stroke="#EAEAEA" strokeWidth="1" opacity="0.6" />
          ))}

          {/* Monumental Symmetrical Double Archway */}
          <path d="M510 680V330C510 175 638 80 800 80C962 80 1090 175 1090 330V680" fill="#FFFFFF" stroke="#E8E8E8" strokeWidth="2" />
          <path d="M548 680V340C548 206 660 118 800 118C940 118 1052 206 1052 340V680" fill="#FAFAFA" stroke="url(#hero-gold)" strokeWidth="2" />
          <path d="M590 680V356C590 242 684 162 800 162C916 162 1010 242 1010 356V680" fill="#FFFFFF" stroke="#EDEDED" strokeWidth="1.5" />

          {/* Delicate Gold Linear Shadow-Gap Reveals */}
          <line x1="440" y1="140" x2="440" y2="680" stroke="url(#hero-gold-v)" strokeWidth="2" opacity="0.7" />
          <line x1="1160" y1="140" x2="1160" y2="680" stroke="url(#hero-gold-v)" strokeWidth="2" opacity="0.7" />
          <line x1="440" y1="680" x2="1160" y2="680" stroke="url(#hero-gold-h)" strokeWidth="1.5" opacity="0.65" />

          {/* Suspended Geometric Metallic Gold Ring Chandelier */}
          <line x1="690" y1="0" x2="690" y2="232" stroke="url(#hero-gold-v)" strokeWidth="1.2" opacity="0.8" />
          <line x1="910" y1="0" x2="910" y2="232" stroke="url(#hero-gold-v)" strokeWidth="1.2" opacity="0.8" />
          <ellipse cx="800" cy="242" rx="190" ry="38" fill="none" stroke="url(#hero-gold-h)" strokeWidth="5" />
          <ellipse cx="800" cy="242" rx="190" ry="38" fill="none" stroke="#FCF5C7" strokeWidth="1.5" opacity="0.9" />
          <ellipse cx="800" cy="278" rx="126" ry="26" fill="none" stroke="url(#hero-gold-h)" strokeWidth="3.5" />

          {/* Centered Statuario Marble Veining Hints on Floor */}
          <path d="M520 790 C660 760, 740 825, 920 780 C1020 755, 1120 795, 1260 770" fill="none" stroke="#E0E0E0" strokeWidth="1.4" />
          <path d="M260 850 C480 825, 690 875, 960 845 C1150 825, 1320 860, 1480 835" fill="none" stroke="#E4E4E4" strokeWidth="1.2" />

          {/* Sculptural Pure-White Sofa Silhouette Centered */}
          <rect x="610" y="608" width="380" height="62" rx="22" fill="#F4F4F4" stroke="#E6E6E6" strokeWidth="1.2" />
          <rect x="594" y="636" width="412" height="58" rx="16" fill="#FFFFFF" stroke="#E2E2E2" strokeWidth="1.4" />
          <line x1="628" y1="696" x2="972" y2="696" stroke="url(#hero-gold-h)" strokeWidth="2.5" />

          {/* Centered Sculpted Marble & Brushed Gold Monolith Coffee Table */}
          <ellipse cx="800" cy="762" rx="158" ry="18" fill="#E6E6E6" opacity="0.55" />
          <rect x="668" y="716" width="264" height="24" rx="4" fill="#FFFFFF" stroke="#DCDCDC" strokeWidth="1.2" />
          <rect x="668" y="716" width="264" height="3" fill="url(#hero-gold-h)" />
          <rect x="696" y="740" width="5" height="24" fill="url(#hero-gold-v)" />
          <rect x="899" y="740" width="5" height="24" fill="url(#hero-gold-v)" />
        </svg>
      );

    case "service-architecture":
      return (
        <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="srv-arch" />
          <rect width="1200" height="900" fill="url(#srv-arch-light)" />
          {[0, 1, 2, 3, 4].map((i) => {
            const inset = i * 74;
            const yTop = 60 + i * 52;
            return (
              <path
                key={i}
                d={`M${180 + inset} 900V${360 + i * 32}C${180 + inset} ${yTop + 140} ${360 + inset * 0.45} ${yTop} 600 ${yTop}C${840 - inset * 0.45} ${yTop} ${1020 - inset} ${yTop + 140} ${1020 - inset} ${360 + i * 32}V900`}
                fill={i % 2 === 0 ? "#FFFFFF" : "#F8F8F8"}
                stroke={i === 2 ? "url(#srv-arch-gold)" : "#E5E5E5"}
                strokeWidth={i === 2 ? "2.5" : "1.5"}
              />
            );
          })}
          {/* Distant Linear Metallic Gold Sconce */}
          <rect x="596" y="390" width="8" height="190" rx="4" fill="url(#srv-arch-gold-v)" />
          <ellipse cx="600" cy="485" rx="72" ry="120" fill="url(#srv-arch-halo-glow)" />
          <polygon points="0,900 476,660 724,660 1200,900" fill="url(#srv-arch-shade)" opacity="0.7" />
          <line x1="476" y1="660" x2="724" y2="660" stroke="url(#srv-arch-gold-h)" strokeWidth="2" />
        </svg>
      );

    case "service-residential":
      return (
        <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="srv-res" />
          <rect width="1200" height="900" fill="#FFFFFF" />
          <rect x="0" y="670" width="1200" height="230" fill="url(#srv-res-shade)" />
          {/* Sculptural Curved Fireplace Plinth */}
          <rect x="330" y="160" width="540" height="510" rx="8" fill="#FAFAFA" stroke="#E9E9E9" strokeWidth="1.5" />
          <rect x="390" y="425" width="420" height="245" rx="6" fill="#FFFFFF" stroke="url(#srv-res-gold)" strokeWidth="2.5" />
          <rect x="448" y="485" width="304" height="185" rx="4" fill="#F2F2F2" stroke="#E2E2E2" strokeWidth="1" />
          {/* Minimal Hearth Glow Line */}
          <line x1="485" y1="635" x2="715" y2="635" stroke="url(#srv-res-gold-h)" strokeWidth="4" />
          {/* Centered White Ceramic Vessel */}
          <path d="M565 425C565 370 545 340 572 308C582 296 588 282 588 264H612C612 282 618 296 628 308C655 340 635 370 635 425Z" fill="#FFFFFF" stroke="#DFDFDF" strokeWidth="1.5" />
          <circle cx="600" cy="210" r="88" fill="none" stroke="url(#srv-res-gold)" strokeWidth="2" />
          <circle cx="600" cy="210" r="88" fill="url(#srv-res-halo-glow)" />
        </svg>
      );

    case "service-hospitality":
      return (
        <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="srv-hosp" />
          <rect width="1200" height="900" fill="#FFFFFF" />
          {/* Fluted Pure-White Architectural Backdrop */}
          {Array.from({ length: 24 }).map((_, i) => (
            <rect key={i} x={180 + i * 35} y={90} width={20} height={590} fill={i % 2 === 0 ? "#F6F6F6" : "#FFFFFF"} stroke="#ECECEC" strokeWidth="0.8" />
          ))}
          {/* Curved Monolithic Marble Reception Desk */}
          <rect x="0" y="680" width="1200" height="220" fill="url(#srv-hosp-shade)" />
          <path d="M260 535H940V685C940 706 922 720 900 720H300C278 720 260 706 260 685V535Z" fill="#FFFFFF" stroke="#DCDCDC" strokeWidth="1.5" />
          <path d="M310 535C440 610 520 555 680 620C760 652 840 580 940 610" fill="none" stroke="#E2E2E2" strokeWidth="1.5" />
          <rect x="260" y="535" width="680" height="5" fill="url(#srv-hosp-gold-h)" />
          <rect x="275" y="704" width="650" height="16" fill="url(#srv-hosp-gold-h)" />
          {/* Hanging Linear Halo */}
          <line x1="600" y1="0" x2="600" y2="265" stroke="url(#srv-hosp-gold-v)" strokeWidth="1.5" />
          <ellipse cx="600" cy="272" rx="220" ry="26" fill="none" stroke="url(#srv-hosp-gold-h)" strokeWidth="4" />
          <ellipse cx="600" cy="272" rx="250" ry="90" fill="url(#srv-hosp-halo-glow)" />
        </svg>
      );

    case "service-bespoke":
      return (
        <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="srv-besp" />
          <rect width="1200" height="900" fill="#FFFFFF" />
          <rect x="0" y="685" width="1200" height="215" fill="url(#srv-besp-shade)" />
          {/* Gallery Alcove Frame */}
          <path d="M310 685V290C310 140 438 68 600 68C762 68 890 140 890 290V685" fill="#FAFAFA" stroke="url(#srv-besp-gold)" strokeWidth="1.8" />
          {/* Sculptural Pure-White Bouclé Armchair */}
          <ellipse cx="565" cy="706" rx="165" ry="18" fill="#E3E3E3" opacity="0.6" />
          <path d="M435 555C435 450 478 405 565 405C652 405 695 450 695 555V605H435V555Z" fill="#FFFFFF" stroke="#DFDFDF" strokeWidth="1.8" />
          <rect x="422" y="575" width="286" height="58" rx="22" fill="#F8F8F8" stroke="#E2E2E2" strokeWidth="1.6" />
          {/* Brushed Metallic Gold Tapered Legs */}
          <line x1="472" y1="633" x2="452" y2="704" stroke="url(#srv-besp-gold-v)" strokeWidth="7" strokeLinecap="round" />
          <line x1="658" y1="633" x2="678" y2="704" stroke="url(#srv-besp-gold-v)" strokeWidth="7" strokeLinecap="round" />
          {/* Minimalist Metallic Gold Pedestal Side Table */}
          <ellipse cx="775" cy="704" rx="56" ry="9" fill="url(#srv-besp-gold-h)" />
          <rect x="771" y="568" width="8" height="136" fill="url(#srv-besp-gold-v)" />
          <ellipse cx="775" cy="568" rx="68" ry="11" fill="#FFFFFF" stroke="url(#srv-besp-gold-h)" strokeWidth="3" />
        </svg>
      );

    case "project-white-pavilion":
      return (
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="p1" />
          <rect width="1600" height="1000" fill="#FFFFFF" />
          <rect x="0" y="720" width="1600" height="280" fill="url(#p1-shade)" />
          {/* Monumental Glazing Mullions */}
          <rect x="260" y="90" width="1080" height="630" fill="#FAFAFA" stroke="#E5E5E5" strokeWidth="2" />
          {[476, 692, 908, 1124].map((x) => (
            <line key={x} x1={x} y1="90" x2={x} y2="720" stroke="#E6E6E6" strokeWidth="2" />
          ))}
          <line x1="260" y1="90" x2="1340" y2="90" stroke="url(#p1-gold-h)" strokeWidth="3" />
          <line x1="260" y1="720" x2="1340" y2="720" stroke="url(#p1-gold-h)" strokeWidth="2.5" />
          {/* Modular Pure White Sofa Centered */}
          <rect x="460" y="610" width="680" height="84" rx="20" fill="#F6F6F6" stroke="#E2E2E2" strokeWidth="1.5" />
          <rect x="435" y="648" width="730" height="72" rx="18" fill="#FFFFFF" stroke="#DCDCDC" strokeWidth="1.6" />
          {/* Floating Gold + Marble Center Table */}
          <ellipse cx="800" cy="832" rx="250" ry="26" fill="#E1E1E1" opacity="0.55" />
          <rect x="595" y="758" width="410" height="36" rx="4" fill="#FFFFFF" stroke="#DBDBDB" strokeWidth="1.4" />
          <rect x="595" y="758" width="410" height="4" fill="url(#p1-gold-h)" />
          <rect x="640" y="794" width="320" height="32" fill="url(#p1-gold-h)" opacity="0.9" />
          {/* Geometric Gold Wall Art */}
          <rect x="705" y="210" width="190" height="250" fill="#FFFFFF" stroke="url(#p1-gold)" strokeWidth="2" />
          <circle cx="800" cy="335" r="56" fill="none" stroke="url(#p1-gold)" strokeWidth="1.8" />
        </svg>
      );

    case "project-penthouse-aurum":
      return (
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="p2" />
          <rect width="1600" height="1000" fill="url(#p2-wall)" />
          <ellipse cx="800" cy="290" rx="520" ry="250" fill="url(#p2-halo-glow)" />
          {/* Coffered Ceiling */}
          <rect x="240" y="40" width="1120" height="120" fill="#F8F8F8" stroke="#ECECEC" strokeWidth="1.5" />
          {/* Suspended Elliptical Metallic Gold Halo Chandelier */}
          <line x1="620" y1="0" x2="620" y2="288" stroke="url(#p2-gold-v)" strokeWidth="1.4" />
          <line x1="980" y1="0" x2="980" y2="288" stroke="url(#p2-gold-v)" strokeWidth="1.4" />
          <ellipse cx="800" cy="300" rx="285" ry="52" fill="none" stroke="url(#p2-gold-h)" strokeWidth="8" />
          <ellipse cx="800" cy="300" rx="285" ry="52" fill="none" stroke="#FCF5C7" strokeWidth="2" />
          <ellipse cx="800" cy="350" rx="180" ry="30" fill="none" stroke="url(#p2-gold-h)" strokeWidth="4" />
          {/* Floor */}
          <rect x="0" y="720" width="1600" height="280" fill="url(#p2-shade)" />
          {/* Sculptural Oval Dining Table Centered */}
          <ellipse cx="800" cy="838" rx="340" ry="34" fill="#E0E0E0" opacity="0.55" />
          <rect x="645" y="692" width="38" height="142" rx="14" fill="#FFFFFF" stroke="#DFDFDF" strokeWidth="1.5" />
          <rect x="917" y="692" width="38" height="142" rx="14" fill="#FFFFFF" stroke="#DFDFDF" strokeWidth="1.5" />
          <ellipse cx="800" cy="672" rx="360" ry="44" fill="#FFFFFF" stroke="#D8D8D8" strokeWidth="2" />
          <ellipse cx="800" cy="678" rx="360" ry="44" fill="none" stroke="url(#p2-gold-h)" strokeWidth="3" />
          {/* Symmetrical Dining Chair Backs */}
          {[500, 620, 740, 860, 980, 1100].map((cx) => (
            <g key={cx}>
              <rect x={cx - 32} y={585} width={64} height={82} rx={22} fill="#FAFAFA" stroke="#E2E2E2" strokeWidth="1.4" />
              <line x1={cx - 22} y1={667} x2={cx - 22} y2={765} stroke="url(#p2-gold-v)" strokeWidth="2" opacity="0.7" />
              <line x1={cx + 22} y1={667} x2={cx + 22} y2={765} stroke="url(#p2-gold-v)" strokeWidth="2" opacity="0.7" />
            </g>
          ))}
        </svg>
      );

    case "project-maison-lumiere":
      return (
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="p3" />
          <rect width="1600" height="1000" fill="#FFFFFF" />
          {/* Full-Height Fluted White Panel Wall */}
          {Array.from({ length: 20 }).map((_, i) => (
            <rect key={i} x={320 + i * 48} y={70} width={34} height={670} fill={i % 2 === 0 ? "#F8F8F8" : "#FFFFFF"} stroke="#EAEAEA" strokeWidth="1" />
          ))}
          <rect x="320" y="70" width="960" height="670" fill="none" stroke="url(#p3-gold)" strokeWidth="2.5" />
          <line x1="560" y1="70" x2="560" y2="740" stroke="url(#p3-gold-v)" strokeWidth="2" />
          <line x1="1040" y1="70" x2="1040" y2="740" stroke="url(#p3-gold-v)" strokeWidth="2" />
          {/* Slim Gold Linear Pendant Sconces */}
          <line x1="440" y1="70" x2="440" y2="430" stroke="url(#p3-gold-v)" strokeWidth="2" />
          <rect x="434" y="430" width="12" height="120" rx="6" fill="url(#p3-gold-v)" />
          <line x1="1160" y1="70" x2="1160" y2="430" stroke="url(#p3-gold-v)" strokeWidth="2" />
          <rect x="1154" y="430" width="12" height="120" rx="6" fill="url(#p3-gold-v)" />
          {/* Floor */}
          <rect x="0" y="740" width="1600" height="260" fill="url(#p3-shade)" />
          {/* Floating Stone Nightstands */}
          <rect x="382" y="645" width="116" height="44" rx="4" fill="#FFFFFF" stroke="#DFDFDF" strokeWidth="1.5" />
          <rect x="1102" y="645" width="116" height="44" rx="4" fill="#FFFFFF" stroke="#DFDFDF" strokeWidth="1.5" />
          {/* Crisp Optical White Platform Bed Centered */}
          <rect x="520" y="545" width="560" height="190" rx="18" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="1.6" />
          <rect x="565" y="580" width="215" height="62" rx="14" fill="#FAFAFA" stroke="#E6E6E6" strokeWidth="1.2" />
          <rect x="820" y="580" width="215" height="62" rx="14" fill="#FAFAFA" stroke="#E6E6E6" strokeWidth="1.2" />
          <rect x="505" y="655" width="590" height="110" rx="10" fill="#FFFFFF" stroke="#DCDCDC" strokeWidth="1.6" />
          <line x1="505" y1="765" x2="1095" y2="765" stroke="url(#p3-gold-h)" strokeWidth="4" />
        </svg>
      );

    case "project-gallery-residence":
      return (
        <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="p4" />
          <rect width="1600" height="1000" fill="url(#p4-light)" />
          <ellipse cx="800" cy="140" rx="340" ry="70" fill="#FFFFFF" stroke="url(#p4-gold-h)" strokeWidth="3" />
          <ellipse cx="800" cy="180" rx="480" ry="200" fill="url(#p4-halo-glow)" />
          {/* Sculptural Pure-White Helical Spiral Staircase */}
          <path d="M560 980 C440 760, 1080 680, 960 470 C860 300, 620 290, 760 150" fill="none" stroke="#EAEAEA" strokeWidth="112" strokeLinecap="round" />
          <path d="M560 980 C440 760, 1080 680, 960 470 C860 300, 620 290, 760 150" fill="none" stroke="#FFFFFF" strokeWidth="92" strokeLinecap="round" />
          {/* Step Riser Hints */}
          <path d="M560 980 C440 760, 1080 680, 960 470 C860 300, 620 290, 760 150" fill="none" stroke="#E2E2E2" strokeWidth="88" strokeDasharray="3 24" />
          {/* Continuous Mirror-Satin Metallic 24K Gold Ribbon Handrail */}
          <path d="M515 960 C395 735, 1125 655, 1005 445 C900 265, 585 260, 742 135" fill="none" stroke="url(#p4-gold)" strokeWidth="11" strokeLinecap="round" />
          <path d="M515 960 C395 735, 1125 655, 1005 445 C900 265, 585 260, 742 135" fill="none" stroke="#FCF5C7" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />
        </svg>
      );

    case "principal-ananya":
    case "principal-vikram":
    case "principal-elena": {
      const initial =
        slot === "principal-ananya" ? "A" : slot === "principal-vikram" ? "V" : "E";
      return (
        <svg viewBox="0 0 900 1200" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id={`pr-${initial}`} />
          <rect width="900" height="1200" fill="#FFFFFF" />
          {/* Minimal Pure-White Editorial Studio Arch Frame */}
          <path d="M170 1120V470C170 295 295 170 450 170C605 170 730 295 730 470V1120" fill="#FAFAFA" stroke={`url(#pr-${initial}-gold)`} strokeWidth="1.6" />
          <circle cx="450" cy="480" r="220" fill={`url(#pr-${initial}-halo-glow)`} />
          {/* Minimal Sculptural Silhouette Bust */}
          <circle cx="450" cy="445" r="96" fill="#F2F2F2" stroke="#E2E2E2" strokeWidth="1.5" />
          <path d="M235 1120C235 815 315 650 450 650C585 650 665 815 665 1120Z" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="1.8" />
          {/* Tailored Collar + Metallic Gold Lapel Accent */}
          <path d="M385 660L450 810L515 660" fill="none" stroke="#DCDCDC" strokeWidth="1.6" />
          <polygon points="396,748 408,738 418,756 404,764" fill={`url(#pr-${initial}-gold)`} />
          {/* Monogram Watermark */}
          <text
            x="450"
            y="475"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize="112"
            fill={`url(#pr-${initial}-gold)`}
            opacity="0.72"
          >
            {initial}
          </text>
          <line x1="170" y1="1120" x2="730" y2="1120" stroke={`url(#pr-${initial}-gold-h)`} strokeWidth="2.5" />
        </svg>
      );
    }

    case "material-statuario":
      return (
        <svg viewBox="0 0 900 1125" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="mat-st" />
          <rect width="900" height="1125" fill="#FFFFFF" />
          {/* Cool-Grey Statuario Veining */}
          <path d="M-20 220 C210 340, 320 180, 560 410 C710 550, 810 470, 940 610" fill="none" stroke="#DEDEDE" strokeWidth="5" opacity="0.65" />
          <path d="M40 720 C250 580, 420 790, 690 610 C780 550, 860 660, 960 580" fill="none" stroke="#E5E5E5" strokeWidth="3.5" opacity="0.7" />
          <path d="M120 40 C260 220, 480 260, 640 160 C740 100, 840 190, 920 110" fill="none" stroke="#EBEBEB" strokeWidth="3" />
          <path d="M60 980 C280 860, 520 1020, 860 880" fill="none" stroke="#DFDFDF" strokeWidth="3" />
          {/* Precision Centered Brushed 24K Gold Inlay Strip */}
          <rect x="441" y="0" width="18" height="1125" fill="url(#mat-st-gold-v)" />
          <line x1="448" y1="0" x2="448" y2="1125" stroke="#FCF5C7" strokeWidth="2.5" opacity="0.85" />
        </svg>
      );

    case "material-brass":
      return (
        <svg viewBox="0 0 900 1125" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="mat-br" />
          <rect width="900" height="1125" fill="#FFFFFF" />
          {Array.from({ length: 13 }).map((_, i) => {
            const x = 190 + i * 40;
            return (
              <g key={i}>
                <rect x={x} y={110} width={30} height={905} rx={15} fill="url(#mat-br-gold-h)" />
                <rect x={x + 11} y={110} width={5} height={905} fill="#FCF5C7" opacity="0.55" />
              </g>
            );
          })}
          <rect x="170" y="90" width="560" height="945" fill="none" stroke="#E8E8E8" strokeWidth="1.5" />
        </svg>
      );

    case "material-plaster":
      return (
        <svg viewBox="0 0 900 1125" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="mat-pl" />
          <rect width="900" height="1125" fill="#FFFFFF" />
          {Array.from({ length: 18 }).map((_, i) => (
            <rect
              key={i}
              x={85 + i * 41}
              y={70}
              width={29}
              height={985}
              rx={14}
              fill={i % 2 === 0 ? "#F6F6F6" : "#FCFCFC"}
              stroke="#E7E7E7"
              strokeWidth="1"
            />
          ))}
          <rect x="444" y="70" width="12" height="985" fill="url(#mat-pl-gold-v)" />
        </svg>
      );

    case "material-oak":
      return (
        <svg viewBox="0 0 900 1125" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="mat-ok" />
          <rect width="900" height="1125" fill="#FFFFFF" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i}>
              <rect x={120 + i * 56} y={90} width={44} height={945} fill="#F9F9F9" stroke="#E8E8E8" strokeWidth="1" />
              <line x1={134 + i * 56} y1={90} x2={134 + i * 56} y2={1035} stroke="#EFEFEF" strokeWidth="1.2" />
              <line x1={152 + i * 56} y1={90} x2={152 + i * 56} y2={1035} stroke="#ECECEC" strokeWidth="0.9" />
            </g>
          ))}
          {/* Centered Precision Machined Metallic Gold Butterfly Inlay Key */}
          <polygon points="450,562 365,512 365,612" fill="url(#mat-ok-gold)" />
          <polygon points="450,562 535,512 535,612" fill="url(#mat-ok-gold)" />
          <line x1="450" y1="90" x2="450" y2="1035" stroke="#DEDEDE" strokeWidth="2" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <GoldDefs id="def" />
          <rect width="1200" height="900" fill="#FFFFFF" />
          <circle cx="600" cy="450" r="220" fill="none" stroke="url(#def-gold)" strokeWidth="2" />
        </svg>
      );
  }
}
