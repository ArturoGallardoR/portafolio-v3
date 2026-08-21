export type WorldId =
  | "boot"
  | "hero"
  | "about"
  | "projects"
  | "pipeline"
  | "experience"
  | "skills"
  | "contact"
  | "footer";

export interface WorldConfig {
  id: WorldId;
  color: string;
  secondaryColor: string;
  formation: FormationId;
  /** ambient drift speed */
  speed: number;
  /** curl-noise displacement amplitude */
  turbulence: number;
  noiseScale: number;
  particleSize: number;
  opacity: number;
  /** vertical auto-motion amount (experience) */
  rise: number;
  /** procedural directional streams blend (pipeline) */
  flow: number;
  /** tangential vortex around center (contact) */
  swirl: number;
  /** orbital swarm motion around attractors (skills) */
  orbit: number;
  /** radial dispersal overlay (preloader / footer) */
  scatter: number;
  depth: number;
  pointerStrength: number;
  /** 0 repel Â· 1 attract Â· 2 activate-glow */
  pointerMode: 0 | 1 | 2;
  transitionDuration: number;
}

export type FormationId =
  | "nebula"
  | "constellation"
  | "clusters"
  | "streams"
  | "trajectory"
  | "swarm"
  | "convergence"
  | "dissolve";

export const PALETTE = {
  hero: "#45E6FF",
  about: "#4D7CFE",
  projects: "#9B7BFF",
  pipeline: "#39E6A0",
  experience: "#FFB454",
  skills: "#FF6EB6",
  contact: "#FF665C",
} as const;

const base = {
  secondaryColor: "#f2f1ee",
  noiseScale: 0.55,
  depth: 1,
  transitionDuration: 1.4,
};

export const WORLDS: Record<WorldId, WorldConfig> = {
  boot: {
    ...base,
    id: "boot",
    color: PALETTE.hero,
    secondaryColor: "#8a9aa0",
    formation: "nebula",
    speed: 0.5,
    turbulence: 0.9,
    particleSize: 1,
    opacity: 0,
    rise: 0,
    flow: 0,
    swirl: 0,
    orbit: 0,
    scatter: 1,
    depth: 1.4,
    pointerStrength: 0,
    pointerMode: 0,
    transitionDuration: 1.2,
  },
  hero: {
    ...base,
    id: "hero",
    color: PALETTE.hero,
    secondaryColor: "#9adef0",
    formation: "nebula",
    speed: 0.42,
    turbulence: 0.34,
    noiseScale: 0.5,
    particleSize: 1,
    opacity: 0.8,
    rise: 0,
    flow: 0,
    swirl: 0,
    orbit: 0,
    scatter: 0,
    depth: 1.35,
    pointerStrength: 0.85,
    pointerMode: 0,
    transitionDuration: 1.6,
  },
  about: {
    ...base,
    id: "about",
    color: PALETTE.about,
    secondaryColor: "#aebfff",
    formation: "constellation",
    speed: 0.22,
    turbulence: 0.12,
    noiseScale: 0.7,
    particleSize: 0.72,
    opacity: 0.42,
    rise: 0,
    flow: 0,
    swirl: 0,
    orbit: 0,
    scatter: 0,
    depth: 1.15,
    pointerStrength: 0.5,
    pointerMode: 2,
    transitionDuration: 1.5,
  },
  projects: {
    ...base,
    id: "projects",
    color: PALETTE.projects,
    secondaryColor: "#d3c6ff",
    formation: "clusters",
    speed: 0.32,
    turbulence: 0.2,
    noiseScale: 0.62,
    particleSize: 0.72,
    opacity: 0.4,
    rise: 0,
    flow: 0,
    swirl: 0,
    orbit: 0,
    scatter: 0,
    depth: 1.2,
    pointerStrength: 0.4,
    pointerMode: 1,
    transitionDuration: 1.3,
  },
  pipeline: {
    ...base,
    id: "pipeline",
    color: PALETTE.pipeline,
    secondaryColor: "#b4f4dd",
    formation: "streams",
    speed: 1,
    turbulence: 0.07,
    noiseScale: 0.8,
    particleSize: 0.7,
    opacity: 0.5,
    rise: 0,
    flow: 1,
    swirl: 0,
    orbit: 0,
    scatter: 0,
    depth: 1,
    pointerStrength: 0.22,
    pointerMode: 0,
    transitionDuration: 1.2,
  },
  experience: {
    ...base,
    id: "experience",
    color: PALETTE.experience,
    secondaryColor: "#ffe0b0",
    formation: "trajectory",
    speed: 0.5,
    turbulence: 0.14,
    noiseScale: 0.66,
    particleSize: 0.68,
    opacity: 0.42,
    rise: 1,
    flow: 0,
    swirl: 0,
    orbit: 0,
    scatter: 0,
    depth: 1.15,
    pointerStrength: 0.45,
    pointerMode: 0,
    transitionDuration: 1.3,
  },
  skills: {
    ...base,
    id: "skills",
    color: PALETTE.skills,
    secondaryColor: "#ffc2e2",
    formation: "swarm",
    speed: 0.38,
    turbulence: 0.16,
    noiseScale: 0.58,
    particleSize: 0.72,
    opacity:  0.45,
    rise: 0,
    flow: 0,
    swirl: 0,
    orbit: 1,
    scatter: 0,
    depth: 1.1,
    pointerStrength: 0.55,
    pointerMode: 1,
    transitionDuration: 1.3,
  },
  contact: {
    ...base,
    id: "contact",
    color: PALETTE.contact,
    secondaryColor: "#ffb3ad",
    formation: "convergence",
    speed: 0.36,
    turbulence: 0.1,
    noiseScale: 0.52,
    particleSize: 0.75,
    opacity: 0.5,
    rise: 0,
    flow: 0,
    swirl: 1,
    orbit: 0,
    scatter: 0,
    depth: 1.05,
    pointerStrength: 0.6,
    pointerMode: 1,
    transitionDuration: 1.7,
  },
  footer: {
    ...base,
    id: "footer",
    color: PALETTE.contact,
    secondaryColor: "#8a8a86",
    formation: "dissolve",
    speed: 0.16,
    turbulence: 0.08,
    noiseScale: 0.5,
    particleSize: 0.8,
    opacity: 0.16,
    rise: 0,
    flow: 0,
    swirl: 0.25,
    orbit: 0,
    scatter: 0.72,
    depth: 1.3,
    pointerStrength: 0,
    pointerMode: 0,
    transitionDuration: 1.6,
  },
};

/** section id in the DOM → world */
export const SECTION_WORLDS: { selector: string; world: WorldId }[] = [
  { selector: "#top", world: "hero" },
  { selector: ".marquee", world: "about" }, // bridge — color hand-off happens here
  { selector: "#about", world: "about" },
  { selector: "#work", world: "projects" },
  { selector: ".pipeline", world: "pipeline" },
  { selector: "#experience", world: "experience" },
  { selector: "#skills", world: "skills" },
  { selector: "#contact", world: "contact" },
  { selector: ".footer", world: "footer" },
];

export function hexToRgbTriplet(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `${r},${g},${b}`;
}
