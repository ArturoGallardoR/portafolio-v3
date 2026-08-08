import { useLang } from "../i18n";
import { Reveal } from "./Reveal";

export function Experience() {
  const { t } = useLang();

  return (
    <section className="section" id="experience">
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
