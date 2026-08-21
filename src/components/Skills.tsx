import { useLang } from "../i18n";
import { Reveal } from "./Reveal";
import { engine } from "../particles/engine";

export function Skills() {
  const { t } = useLang();

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2>{t.skills.heading}</h2>
          </Reveal>
        </div>
        <div className="skills-grid">
          {t.skills.groups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.08}>
              <div
                className="skill-group"
                data-hover
                onMouseEnter={() => engine.highlightSwarm(i)}
                onMouseLeave={() => engine.highlightSwarm(-1)}
              >
                <div className="skill-group-title">{g.title}</div>
                <div className="skill-tags">
                  {g.skills.map((s) => (
                    <span className="skill-tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
