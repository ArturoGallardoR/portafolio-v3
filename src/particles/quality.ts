export type QualityTier = "high" | "mid" | "low";

export interface QualityProfile {
  tier: QualityTier;
  count: number;
  dpr: number;
  lines: boolean;
  pointer: boolean;
  depthRange: number;
}

const PROFILES: Record<QualityTier, Omit<QualityProfile, "tier">> = {
  high: { count: 20000, dpr: 2, lines: true, pointer: true, depthRange: 1 },
  mid: { count: 9000, dpr: 1.75, lines: true, pointer: true, depthRange: 0.85 },
  low: { count: 2600, dpr: 1.5, lines: false, pointer: false, depthRange: 0.6 },
};

export function detectQuality(): QualityProfile {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.innerWidth < 760;
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;

  let tier: QualityTier;
  if (coarse || narrow) tier = "low";
  else if (cores <= 4 || mem <= 4) tier = "mid";
  else tier = "high";

  return { tier, ...PROFILES[tier] };
}

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
