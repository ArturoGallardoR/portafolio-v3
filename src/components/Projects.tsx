import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLang } from "../i18n";
import { Reveal } from "./Reveal";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { engine } from "../particles/engine";
import type { Project } from "../content";

function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 16 16 2M16 2H5M16 2v11" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ProjectRow({
  p,
  isOpen,
  onToggle,
  stackLabel,
  outcomeLabel,
}: {
  p: Project;
  isOpen: boolean;
  onToggle: () => void;
  stackLabel: string;
  outcomeLabel: string;
}) {
  const innerRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    if (reduced) {
      inner.style.height = isOpen ? "auto" : "0px";
      return;
    }
    gsap.to(inner, {
      height: isOpen ? "auto" : 0,
      duration: 0.7,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  }, [isOpen, reduced]);

  return (
    <div className={`project-row${isOpen ? " is-open" : ""}`}>
      <button
        type="button"
        className="project-toggle"
        aria-expanded={isOpen}
        aria-controls={`panel-${p.id}`}
        onClick={() => {
          onToggle();
          if (!isOpen) engine.pulse(0.4);
        }}
        onMouseEnter={() => engine.setFocusSlot(Number(p.index) - 1)}
        onMouseLeave={() => engine.setFocusSlot(null)}
        data-hover
      >
        <span className="project-index">{p.index}</span>
        <span className="project-title">{p.title}</span>
        <span className="project-meta">
          <span className="project-cat">{p.category}</span>
          <span className="project-metric">{p.metric}</span>
          <span className="project-arrow">
            <Arrow />
          </span>
        </span>
      </button>

      <div className="project-panel" id={`panel-${p.id}`}>
        <div className="project-panel-inner" ref={innerRef}>
          <div className="project-details">
            <div>
              <p className="project-desc">{p.description}</p>
              <ul className="project-details-list">
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div className="project-aside">
              <div>
                <div className="label">{stackLabel}</div>
                <div className="chips">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="label">{outcomeLabel}</div>
                <div className="project-outcome-value">{p.outcome}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const { t } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2>{t.projects.heading}</h2>
          </Reveal>
          <span className="section-count">{t.projects.count}</span>
        </div>

        <div>
          {t.projects.items.map((p, i) => {
            const isOpen = openId === p.id;
            return (
              <Reveal key={p.id} delay={Math.min(i * 0.06, 0.3)}>
                <ProjectRow
                  p={p}
                  isOpen={isOpen}
                  onToggle={() => setOpenId(isOpen ? null : p.id)}
                  stackLabel={t.projects.stackLabel}
                  outcomeLabel={t.projects.outcomeLabel}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
