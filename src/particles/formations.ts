import type { FormationId } from "./worlds";

export interface FormationMeta {
  /** cluster centers — used by the constellation line web */
  centers?: [number, number, number][];
}

export interface FormationTarget {
  positions: Float32Array;
  sizes: Float32Array;
  groups: Float32Array;
  meta: FormationMeta;
}

/** deterministic PRNG so formations are stable across rebuilds */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(rng: () => number): number {
  return (rng() + rng() + rng() + rng() - 2) * 0.7071;
}

const TAU = Math.PI * 2;

/**
 * All formations live in a world-space box roughly x ∈ [-9, 9], y ∈ [-5, 5],
 * z ∈ [-depth, depth]. The camera sits at z ≈ 10.
 */

function nebula(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  // loose anchor lobes give the cloud organic density instead of uniform fog
  const anchors: [number, number, number][] = [];
  for (let a = 0; a < 6; a++) {
    const ang = (a / 6) * TAU + rng() * 0.8;
    const rad = 2.2 + rng() * 3.4;
    anchors.push([Math.cos(ang) * rad * 1.45, Math.sin(ang) * rad * 0.62, (rng() - 0.5) * 5]);
  }

  for (let i = 0; i < n; i++) {
    const j = i * 3;
    if (rng() < 0.55) {
      const a = anchors[(rng() * anchors.length) | 0];
      positions[j] = a[0] + gauss(rng) * 2.1;
      positions[j + 1] = a[1] + gauss(rng) * 1.45;
      positions[j + 2] = a[2] + gauss(rng) * 1.9;
    } else {
      const ang = rng() * TAU;
      const rad = Math.pow(rng(), 0.72) * 6.6;
      positions[j] = Math.cos(ang) * rad * 1.25;
      positions[j + 1] = Math.sin(ang) * rad * 0.68;
      positions[j + 2] = (rng() - 0.5) * 5.5 * depthRange;
    }
    sizes[i] = 0.5 + Math.pow(rng(), 1.9) * 1.9;
    groups[i] = rng();
  }
  return { positions, sizes, groups, meta: {} };
}

function constellation(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  const K = 15;
  const centers: [number, number, number][] = [];
  for (let k = 0; k < K; k++) {
    const col = k % 5;
    const row = (k / 5) | 0;
    centers.push([
      -6.4 + col * 3.2 + (rng() - 0.5) * 1.6,
      -2.6 + row * 2.6 + (rng() - 0.5) * 1.5,
      (rng() - 0.5) * 3.4 * depthRange,
    ]);
  }

  // sparse edges between nearby centers → knowledge-web feel
  const edges: [number, number][] = [];
  for (let k = 0; k < K; k++) {
    const links = 1 + ((rng() * 2) | 0);
    for (let l = 0; l < links; l++) {
      let other = (rng() * K) | 0;
      if (other === k) other = (other + 1) % K;
      edges.push([k, other]);
    }
  }

  for (let i = 0; i < n; i++) {
    const j = i * 3;
    const roll = rng();
    if (roll < 0.5) {
      const c = centers[(rng() * K) | 0];
      positions[j] = c[0] + gauss(rng) * 0.85;
      positions[j + 1] = c[1] + gauss(rng) * 0.85;
      positions[j + 2] = c[2] + gauss(rng) * 0.6;
      sizes[i] = 0.55 + Math.pow(rng(), 3) * 2.2; // few bright nodes
    } else if (roll < 0.78 && edges.length > 0) {
      const [a, b] = edges[(rng() * edges.length) | 0];
      const t = rng();
      positions[j] = centers[a][0] + (centers[b][0] - centers[a][0]) * t + gauss(rng) * 0.16;
      positions[j + 1] = centers[a][1] + (centers[b][1] - centers[a][1]) * t + gauss(rng) * 0.16;
      positions[j + 2] = centers[a][2] + (centers[b][2] - centers[a][2]) * t + gauss(rng) * 0.14;
      sizes[i] = 0.32 + rng() * 0.45;
    } else {
      positions[j] = (rng() - 0.5) * 17;
      positions[j + 1] = (rng() - 0.5) * 10;
      positions[j + 2] = (rng() - 0.5) * 5 * depthRange;
      sizes[i] = 0.28 + rng() * 0.45;
    }
    groups[i] = rng();
  }
  return { positions, sizes, groups, meta: { centers } };
}

function clusters(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  const K = 7;
  const centers: [number, number, number][] = [];
  for (let k = 0; k < K; k++) {
    const ang = (k / K) * TAU;
    centers.push([
      Math.cos(ang) * 5.6 + (rng() - 0.5) * 1.4,
      Math.sin(ang) * 3.1 + (rng() - 0.5) * 1.2,
      (rng() - 0.5) * 4.4 * depthRange,
    ]);
  }

  for (let i = 0; i < n; i++) {
    const j = i * 3;
    if (rng() < 0.7) {
      const c = centers[(rng() * K) | 0];
      positions[j] = c[0] + gauss(rng) * 1.35;
      positions[j + 1] = c[1] + gauss(rng) * 1.35;
      positions[j + 2] = c[2] + gauss(rng) * 1.1;
    } else {
      positions[j] = (rng() - 0.5) * 16;
      positions[j + 1] = (rng() - 0.5) * 9;
      positions[j + 2] = (rng() - 0.5) * 5 * depthRange;
    }
    sizes[i] = 0.42 + Math.pow(rng(), 2) * 1.4;
    groups[i] = rng();
  }
  return { positions, sizes, groups, meta: { centers } };
}

function streams(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  const LANES = 4;
  for (let i = 0; i < n; i++) {
    const j = i * 3;
    const lane = i % LANES;
    const laneY = -2.1 + lane * 1.4;
    positions[j] = (rng() - 0.5) * 19;
    positions[j + 1] = laneY + gauss(rng) * 0.22;
    positions[j + 2] = (rng() - 0.5) * 3.2 * depthRange;
    sizes[i] = 0.4 + Math.pow(rng(), 1.6) * 1.3;
    // group encodes lane (integer part) + phase along the stream (fraction)
    groups[i] = lane + rng();
  }
  return { positions, sizes, groups, meta: {} };
}

function trajectory(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  const COLS = [-4.4, -2.2, 0, 2.2, 4.4];
  for (let i = 0; i < n; i++) {
    const j = i * 3;
    const roll = rng();
    if (roll < 0.62) {
      const cx = COLS[(rng() * COLS.length) | 0];
      positions[j] = cx + gauss(rng) * 0.62;
    } else {
      positions[j] = (rng() - 0.5) * 13;
    }
    positions[j + 1] = (rng() - 0.5) * 11;
    positions[j + 2] = (rng() - 0.5) * 3.6 * depthRange;
    sizes[i] = 0.38 + Math.pow(rng(), 1.8) * 1.2;
    groups[i] = rng(); // used as rise phase
  }
  return { positions, sizes, groups, meta: {} };
}

export const SWARM_ATTRACTORS: [number, number, number][] = [
  [-5.6, 2.6, -0.6],
  [0, 3.1, 0.4],
  [5.6, 2.4, -0.5],
  [-5.2, -2.4, 0.5],
  [0.4, -2.9, -0.4],
  [5.4, -2.6, 0.6],
];

function swarm(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  const G = SWARM_ATTRACTORS.length;
  for (let i = 0; i < n; i++) {
    const j = i * 3;
    const g = i % G;
    const a = SWARM_ATTRACTORS[g];
    const ringR = 0.7 + rng() * 2.1;
    const ringPhase = rng() * TAU;
    positions[j] = a[0] + Math.cos(ringPhase) * ringR * 1.25;
    positions[j + 1] = a[1] + Math.sin(ringPhase) * ringR * 0.85;
    positions[j + 2] = a[2] + gauss(rng) * 1.1 * depthRange;
    sizes[i] = 0.42 + Math.pow(rng(), 1.8) * 1.3;
    groups[i] = g + ringPhase / TAU; // integer part = group, fraction = orbital phase
  }
  return { positions, sizes, groups, meta: {} };
}

function convergence(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const j = i * 3;
    const roll = rng();
    if (roll < 0.6) {
      // halo torus
      const ang = rng() * TAU;
      const R = 2.35 + gauss(rng) * 0.5;
      const r = gauss(rng) * 0.5;
      positions[j] = Math.cos(ang) * R;
      positions[j + 1] = Math.sin(ang) * R * 0.92;
      positions[j + 2] = r * 1.7 * depthRange;
    } else {
      // faint inner disk being drawn in
      const ang = rng() * TAU;
      const rad = Math.pow(rng(), 0.5) * 2.0;
      positions[j] = Math.cos(ang) * rad;
      positions[j + 1] = Math.sin(ang) * rad * 0.85;
      positions[j + 2] = (rng() - 0.5) * 2.2 * depthRange;
    }
    sizes[i] = 0.42 + Math.pow(rng(), 2) * 1.4;
    groups[i] = rng(); // swirl phase
  }
  return { positions, sizes, groups, meta: {} };
}

function dissolve(n: number, rng: () => number, depthRange: number): FormationTarget {
  const positions = new Float32Array(n * 3);
  const sizes = new Float32Array(n);
  const groups = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const j = i * 3;
    const ang = rng() * TAU;
    const rad = 4 + Math.pow(rng(), 0.6) * 9;
    positions[j] = Math.cos(ang) * rad * 1.4;
    positions[j + 1] = Math.sin(ang) * rad * 0.8;
    positions[j + 2] = (rng() - 0.5) * 8 * depthRange;
    sizes[i] = 0.25 + rng() * 0.7;
    groups[i] = rng();
  }
  return { positions, sizes, groups, meta: {} };
}

const GENERATORS: Record<
  FormationId,
  (n: number, rng: () => number, depthRange: number) => FormationTarget
> = {
  nebula,
  constellation,
  clusters,
  streams,
  trajectory,
  swarm,
  convergence,
  dissolve,
};

export function buildFormation(id: FormationId, n: number, depthRange: number): FormationTarget {
  return GENERATORS[id](n, mulberry32(0x9e3779b9 ^ n), depthRange);
}
