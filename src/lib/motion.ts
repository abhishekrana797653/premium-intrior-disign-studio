/**
 * Centralized Animation & Choreography Constants — interior design studio
 *
 * Every hero reveal beat, AOS scroll offset, Card Stack transform, and Lenis
 * inertia curve reads from this single source of truth so motion stays
 * uniform, calm, architectural, and consistent across desktop & mobile.
 */

export const EASE_ARCHITECTURAL = [0.22, 1, 0.36, 1] as const;
export const EASE_SHUTTER = [0.77, 0, 0.175, 1] as const;

export const DURATION = {
  micro: 0.28,
  fast: 0.45,
  base: 0.72,
  slow: 0.95,
  heroImage: 1.25,
} as const;

/**
 * Hero Entry Choreography Timeline (seconds)
 * 0.00s -> Full-bleed architectural image curtain reveal & scale settle
 * 0.22s -> Minimal pure-white header glides in
 * 0.42s -> Gold hairline + tracked studio eyebrow reveals
 * 0.58s -> Display headline line 1 rises from mask
 * 0.76s -> Display headline line 2 (metallic gold italic) rises from mask
 * 0.98s -> Manifesto subtitle reveals
 * 1.16s -> Dual CTAs settle into place
 * 1.34s -> Bottom coordinates + scroll cue line activate
 */
export const HERO_SEQUENCE = {
  curtain: { delay: 0.0, duration: 1.18 },
  imageScale: { from: 1.12, to: 1.0, delay: 0.0, duration: 1.65 },
  header: { delay: 0.22, duration: 0.72 },
  eyebrowLine: { delay: 0.4, duration: 0.65 },
  eyebrow: { delay: 0.46, duration: 0.62 },
  titleLine1: { delay: 0.56, duration: 0.8 },
  titleLine2: { delay: 0.7, duration: 0.82 },
  titleLine3: { delay: 0.84, duration: 0.88 },
  subtitle: { delay: 1.02, duration: 0.72 },
  ctas: { delay: 1.18, duration: 0.68 },
  bottomMeta: { delay: 1.36, duration: 0.75 },
} as const;

export const AOS_CONFIG = {
  duration: 650,
  easing: "ease-out-cubic" as const,
  once: true,
  mirror: false,
  offset: 20,
  delay: 0,
  anchorPlacement: "top-bottom" as const,
};

export const AOS_STAGGER_MS = 90;

export const CARD_STACK_CONFIG = {
  topOffsetDesktopPx: 92,
  topOffsetStepPx: 22,
  topOffsetMobilePx: 76,
  topOffsetMobileStepPx: 14,
  scaleStep: 0.035,
  minScale: 0.895,
  maxTintOpacity: 0.07,
} as const;

export const LENIS_CONFIG = {
  lerp: 0.068,
  duration: 1.35,
  wheelMultiplier: 0.92,
  touchMultiplier: 1.15,
  smoothWheel: true,
  syncTouch: false,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

export const SHARED_TRANSITION = {
  duration: DURATION.base,
  ease: EASE_ARCHITECTURAL,
} as const;

export const MODAL_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 30,
  mass: 0.9,
};
