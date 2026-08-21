import gsap from "gsap";
import { buildFormation } from "./formations";
import { prefersReducedMotion } from "./quality";
import { WORLDS, hexToRgbTriplet, type WorldId } from "./worlds";

export interface RGB {
  r: number;
  g: number;
  b: number;
}
export interface XYZ {
  x: number;
  y: number;
  z: number;
}

/** minimal attribute contract â€” keeps three.js out of the main bundle */
export interface GeometryHandle {
  position: { array: Float32Array; needsUpdate: boolean };
  target: { array: Float32Array; needsUpdate: boolean };
  sizes: { array: Float32Array; needsUpdate: boolean };
  groups: { array: Float32Array; needsUpdate: boolean };
  count: number;
}

interface RuntimeState {
  morph: number;
  colorA: RGB;
  colorB: RGB;
  secondary: RGB;
  turbulence: number;
  noiseScale: number;
  speed: number;
  size: number;
  opacity: number;
  rise: number;
  flow: number;
  swirl: number;
  orbit: number;
  scatter: number;
  bloom: number;
  energy: number;
  focusStrength: number;
  pointerStrength: number;
  pointerMode: number;
  swarmHi: number;
  swarmHiAmt: number;
}

type WorldListener = (id: WorldId, centers?: [number, number, number][]) => void;

const FOCUS_SLOTS: XYZ[] = [
  { x: 4.6, y: 1.8, z: 0 },
  { x: -4.6, y: 1.1, z: 0 },
  { x: 4.6, y: 0.4, z: 0 },
  { x: -4.6, y: -0.3, z: 0 },
  { x: 4.6, y: -1.0, z: 0 },
  { x: -4.6, y: -1.7, z: 0 },
];

const rgb = (hex: string): RGB => {
  const c = new Color(hex);
  return { r: c.r, g: c.g, b: c.b };
};

/** tiny hexâ†’linear-ish rgb (matches THREE.Color convention closely enough for tweening) */
class Color implements RGB {
  r: number;
  g: number;
  b: number;
  constructor(hex: string) {
    const h = hex.replace("#", "");
    this.r = parseInt(h.slice(0, 2), 16) / 255;
    this.g = parseInt(h.slice(2, 4), 16) / 255;
    this.b = parseInt(h.slice(4, 6), 16) / 255;
  }
}

class ParticleEngine {
  state: RuntimeState = {
    morph: 0,
    colorA: rgb(WORLDS.boot.color),
    colorB: rgb(WORLDS.hero.color),
    secondary: rgb(WORLDS.hero.secondaryColor),
    turbulence: WORLDS.boot.turbulence,
    noiseScale: WORLDS.boot.noiseScale,
    speed: WORLDS.boot.speed,
    size: WORLDS.boot.particleSize,
    opacity: 0,
    rise: 0,
    flow: 0,
    swirl: 0,
    orbit: 0,
    scatter: 1,
    bloom: 1,
    energy: 0,
    focusStrength: 0,
    pointerStrength: 0,
    pointerMode: 0,
    swarmHi: -1,
    swarmHiAmt: 0,
  };

  /** raw pointer in NDC (-1..1); consumers project it with the camera */
  pointerNDC: XYZ = { x: 10, y: 10, z: 0 };
  pointerActive = false;

  /** smoothed scroll velocity feeding streaks */
  velocity = 0;
  bridge = 0;

  currentId: WorldId = "boot";
  reduced = false;
  depthRange = 1;
  /** runtime perf guard â€” Particles applies it as geometry.drawRange */
  degradeFactor = 1;

  focusVec: XYZ = { x: 0, y: 0, z: 0 };

  private geo: GeometryHandle | null = null;
  private listeners = new Set<WorldListener>();
  private tweens: gsap.core.Tween[] = [];
  private lastScrollY = 0;
  private velocitySmoothed = 0;
  private started = false;

  init() {
    this.reduced = prefersReducedMotion();
    window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
      this.reduced = e.matches;
    });
  }

  attach(geo: GeometryHandle) {
    this.geo = geo;
    // boot: both slots hold the hero nebula; the scatter overlay disperses it
    const f = buildFormation("nebula", geo.count, this.depthRange);
    geo.position.array.set(f.positions);
    geo.target.array.set(f.positions);
    geo.sizes.array.set(f.sizes);
    geo.groups.array.set(f.groups);
    geo.position.needsUpdate = true;
    geo.target.needsUpdate = true;
    geo.sizes.needsUpdate = true;
    geo.groups.needsUpdate = true;
    this.state.morph = 0;
  }

  onWorldChange(cb: WorldListener) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private pointerEnabled(): boolean {
    return !window.matchMedia("(pointer: coarse)").matches;
  }

  /** preloader hand-off: particles gather from their dispersed boot state */
  reveal() {
    if (this.started) return;
    this.started = true;
    const w = WORLDS.hero;
    const d = this.reduced ? 1 : 2.2;
    const target = rgb(w.color);
    this.killTweens();
    this.tweens.push(
      gsap.to(this.state, { scatter: w.scatter, duration: d, ease: "power3.inOut" }),
      gsap.to(this.state, {
        opacity: w.opacity,
        turbulence: w.turbulence,
        speed: w.speed,
        size: w.particleSize,
        pointerStrength: this.reduced || !this.pointerEnabled() ? 0 : w.pointerStrength,
        duration: d,
        ease: "power2.inOut",
      }),
      gsap.to(this.state.colorB, { r: target.r, g: target.g, b: target.b, duration: d }),
    );
    this.animateCssAccent(w.color, d * 0.7);
    this.currentId = "hero";
  }

  transitionTo(id: WorldId, opts?: { fast?: boolean }) {
    if (id === this.currentId || !this.geo) return;
    const next = WORLDS[id];
    this.currentId = id;

    // bake the exact visual state into slot A so interruptions never pop
    const { position, target } = this.geo;
    const m = this.state.morph;
    if (m > 0.0001) {
      const a = position.array;
      const b = target.array;
      for (let i = 0; i < a.length; i++) a[i] += (b[i] - a[i]) * m;
      position.needsUpdate = true;
    }
    this.state.morph = 0;

    const f = buildFormation(next.formation, this.geo.count, this.depthRange);
    target.array.set(f.positions);
    this.geo.sizes.array.set(f.sizes);
    this.geo.groups.array.set(f.groups);
    target.needsUpdate = true;
    this.geo.sizes.needsUpdate = true;
    this.geo.groups.needsUpdate = true;

    Object.assign(this.state.colorA, this.state.colorB);
    Object.assign(this.state.secondary, rgb(next.secondaryColor));

    const d = opts?.fast ? 0.9 : this.reduced ? Math.min(next.transitionDuration, 0.8) : next.transitionDuration;
    const ease = this.reduced ? "none" : "power2.inOut";

    this.killTweens();
    const s = this.state;
    const nextColor = rgb(next.color);
    this.tweens.push(
      gsap.to(s, { morph: 1, duration: d, ease }),
      gsap.to(s.colorB, { r: nextColor.r, g: nextColor.g, b: nextColor.b, duration: d, ease }),
      gsap.to(s, {
        turbulence: next.turbulence,
        noiseScale: next.noiseScale,
        speed: next.speed,
        size: next.particleSize,
        opacity: next.opacity,
        rise: next.rise,
        flow: next.flow,
        swirl: next.swirl,
        orbit: next.orbit,
        scatter: next.scatter,
        bloom: 1,
        pointerStrength: this.reduced || !this.pointerEnabled() ? 0 : next.pointerStrength,
        pointerMode: next.pointerMode,
        focusStrength: 0,
        duration: d,
        ease,
      }),
    );
    this.animateCssAccent(next.color, d);

    this.listeners.forEach((cb) => cb(id, f.meta.centers));
  }

  private animateCssAccent(hex: string, duration: number) {
    gsap.to(document.documentElement, {
      "--accent": hex,
      "--accent-rgb": hexToRgbTriplet(hex),
      duration: Math.max(duration, 0.5),
      ease: "power1.inOut",
      overwrite: "auto",
    });
  }

  setFocusSlot(i: number | null) {
    if (!this.geo) return;
    this.killTweens("focusStrength");
    if (i === null) {
      this.tweens.push(gsap.to(this.state, { focusStrength: 0, duration: 0.7, ease: "power2.out" }));
      return;
    }
    const slot = FOCUS_SLOTS[i % FOCUS_SLOTS.length];
    gsap.to(this.focusVec, { x: slot.x, y: slot.y, z: slot.z, duration: 0.6, ease: "power2.out", overwrite: true });
    this.tweens.push(
      gsap.fromTo(this.state, { focusStrength: 0 }, { focusStrength: 0.34, duration: 0.9, ease: "power2.out" }),
    );
  }

  pulse(strength = 0.35) {
    this.state.energy = Math.max(this.state.energy, strength);
  }

  highlightSwarm(group: number) {
    this.killTweens("swarmHiAmt");
    if (group < 0) {
      this.tweens.push(gsap.to(this.state, { swarmHiAmt: 0, duration: 0.5 }));
      return;
    }
    this.state.swarmHi = group;
    this.tweens.push(
      gsap.fromTo(this.state, { swarmHiAmt: 0 }, { swarmHiAmt: 1, duration: 0.55, ease: "power2.out" }),
    );
  }

  setBridge(on: boolean) {
    this.killTweens("bridge");
    this.tweens.push(gsap.to(this, { bridge: on ? 1 : 0, duration: 0.8, ease: "power2.inOut" }));
  }

  degrade(factor: number) {
    this.degradeFactor = Math.min(this.degradeFactor, factor);
  }

  /** per-frame bookkeeping â€” called from the render loop */
  update(dt: number) {
    const y = window.scrollY;
    const raw = dt > 0 ? (y - this.lastScrollY) / dt : 0;
    this.lastScrollY = y;
    const targetV = this.reduced ? 0 : Math.min(Math.abs(raw) * 0.004, 1.4);
    this.velocitySmoothed += (targetV - this.velocitySmoothed) * Math.min(dt * 4, 1);
    this.velocity = this.velocitySmoothed + this.bridge * 0.9;

    this.state.energy *= Math.exp(-dt * 2.4);
    if (this.state.energy < 0.001) this.state.energy = 0;
  }

  private killTweens(of?: string) {
    if (!of) {
      this.tweens.forEach((t) => t.kill());
      this.tweens = [];
      return;
    }
    this.tweens = this.tweens.filter((t) => {
      if (t.vars && (t.vars as Record<string, unknown>)[of] !== undefined) {
        t.kill();
        return false;
      }
      return true;
    });
  }
}

export const engine = new ParticleEngine();

if (import.meta.env.DEV) {
  (window as unknown as { __engine?: ParticleEngine }).__engine = engine;
}
