import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "../i18n";
import { Reveal } from "./Reveal";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { engine } from "../particles/engine";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const { t } = useLang();
  const rootRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  // each role entering the viewport fires a milestone pulse in the field
  useGSAP(
    () => {
      if (reduced) return;
      const rows = gsap.utils.selector(rootRef)(".exp-row");
      rows.forEach((row) => {
        ScrollTrigger.create({
          trigger: row,
          start: "top 78%",
          once: true,
          onEnter: () => engine.pulse(0.32),
        });
      });
    },
    { scope: rootRef, dependencies: [reduced, t] },
  );

  return (
    <section className="section" id="experience" ref={rootRef}>
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2>{t.experience.heading}</h2>
          </Reveal>
        </div>
        <div>
          {t.experience.roles.map((r, i) => (
            <Reveal key={r.company} delay={Math.min(i * 0.06, 0.3)}>
              <div className="exp-row">
                <div>
                  <div className="exp-period">{r.period}</div>
                  <div className="exp-loc">{r.location}</div>
                </div>
                <div>
                  <h3 className="exp-role">{r.role}</h3>
                  <div className="exp-company">{r.company}</div>
                  <ul className="exp-bullets">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
