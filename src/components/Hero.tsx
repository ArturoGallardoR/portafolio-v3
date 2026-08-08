import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "../i18n";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function Hero({ ready }: { ready: boolean }) {
  const { t } = useLang();
  const rootRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!ready || reduced) return;
      const q = gsap.utils.selector(rootRef);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(q(".mask-inner"), { yPercent: 115 }, { yPercent: 0, duration: 1.2, stagger: 0.16 }, 0.15)
        .fromTo(q(".hero-role"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.7)
        .fromTo(q(".hero-tagline"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.85)
        .fromTo(q(".hero-bottom"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 1);

      gsap.to(q(".hero-bloom"), {
        scale: 1.18,
        duration: 9,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(q(".hero-name"), {
        yPercent: 16,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: rootRef, dependencies: [ready, reduced] },
  );

  return (
    <section className="hero" ref={rootRef} id="top">
      <div className="hero-bloom" aria-hidden="true" />
      <div className="container">
        <h1 className="hero-name">
          <span className="mask">
            <span className="mask-inner line-solid">{t.hero.nameTop}</span>
          </span>
          <span className="mask">
            <span className="mask-inner line-outline">
              {t.hero.nameBottom}
              <span className="name-dot" />
            </span>
          </span>
        </h1>
        <div className="hero-role">
          <span className="hl">{t.hero.roleHighlight}</span>
          <span>{t.hero.role}</span>
          <span className="rule" aria-hidden="true" />
        </div>
        <p className="hero-tagline">{t.hero.tagline}</p>
      </div>

      <div className="container hero-bottom">
        <div className="scroll-cue">
          <span className="line" aria-hidden="true" />
          <span>{t.hero.scroll}</span>
        </div>
        <div className="hero-meta">
          <div className="item">
            <span className="pulse-dot" />
            {t.hero.available}
          </div>
          <div className="item">{t.hero.location}</div>
          <div className="item">{t.hero.since}</div>
        </div>
        <div className="hero-coords">{t.hero.coords}</div>
      </div>
    </section>
  );
}
