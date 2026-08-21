import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { engine } from "./engine";
import { hasWebGL } from "./quality";

const Scene = lazy(() => import("./Scene"));

/**
 * The single persistent WebGL canvas. Fixed to the viewport, decorative,
 * never intercepts pointer events. Renders nothing when WebGL is missing —
 * a CSS fallback field takes over (see global.css).
 */
export function ParticleWorld() {
  const [supported] = useState(hasWebGL);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!supported) {
      document.documentElement.classList.add("no-webgl");
      return;
    }
    engine.init();
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      engine.pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      engine.pointerNDC.y = -((e.clientY / window.innerHeight) * 2 - 1);
      engine.pointerActive = true;
    };
    const onLeave = () => {
      engine.pointerActive = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [supported]);

  if (!supported) return null;

  return (
    <div className="particle-canvas" ref={ref} aria-hidden="true">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </div>
  );
}
