import { useEffect, useRef } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface PreloaderProps {
  onExiting: () => void;
  onDone: () => void;
}

export function Preloader({ onExiting, onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  const cbRef = useRef({ onExiting, onDone });
  cbRef.current = { onExiting, onDone };

  useEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    const counterEl = counterRef.current;
    const barEl = barRef.current;
    if (!root || !inner || !counterEl || !barEl) return;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.to(root, {
          opacity: 0,
          duration: 0.25,
          ease: "power1.out",
          onComplete: () => cbRef.current.onDone(),
        });
        return;
      }
      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => cbRef.current.onDone(),
      });
      tl.to(counter, {
        v: 100,
        duration: 0.95,
        ease: "power2.inOut",
        onUpdate: () => {
          counterEl.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      })
        .to(barEl, { scaleX: 1, duration: 0.95, ease: "power2.inOut" }, 0)
        .to(inner, { opacity: 0, y: -20, duration: 0.32, ease: "power2.out" }, "+=0.08")
        .call(() => cbRef.current.onExiting(), undefined, "<")
        .to(root, { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "<0.1");
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader-inner" ref={innerRef}>
        <div className="preloader-name">Arturo Gallardo</div>
        <span className="preloader-counter" ref={counterRef}>
          000
        </span>
        <div className="preloader-bar">
          <span ref={barRef} />
        </div>
      </div>
    </div>
  );
}
