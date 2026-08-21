import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { engine } from "./engine";
import { SECTION_WORLDS } from "./worlds";

gsap.registerPlugin(ScrollTrigger);

/**
 * Owns the section → world mapping. ScrollTrigger decides which world is
 * predominant; the engine interpolates everything else. Also drives the
 * marquee velocity-bridge between the hero and about worlds.
 */
export function SectionWorlds() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      SECTION_WORLDS.forEach(({ selector, world }) => {
        const el = document.querySelector(selector);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => engine.transitionTo(world),
          onEnterBack: () => engine.transitionTo(world),
        });
      });

      const marquee = document.querySelector(".marquee");
      if (marquee) {
        ScrollTrigger.create({
          trigger: marquee,
          start: "top 85%",
          end: "bottom 15%",
          onEnter: () => engine.setBridge(true),
          onLeave: () => engine.setBridge(false),
          onEnterBack: () => engine.setBridge(true),
          onLeaveBack: () => engine.setBridge(false),
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
