import { useLang } from "../i18n";
import { Reveal } from "./Reveal";

export function About() {
  const { t } = useLang();

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <h2>{t.about.heading}</h2>
          </Reveal>
          <div>
            <Reveal delay={0.1}>
              <p className="about-statement">
                {t.about.statementLead}
                <span className="hl">{t.about.highlight}</span>
                <span className="rest">{t.about.statementRest}</span>
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="about-facts">
                {t.about.facts.map((f) => (
                  <div key={f.label}>
                    <div className="fact-label">{f.label}</div>
                    <div className="fact-values">
                      {f.values.map((v) => (
                        <span key={v}>{v}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
