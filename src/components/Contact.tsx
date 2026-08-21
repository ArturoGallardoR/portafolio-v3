import { useLang } from "../i18n";
import { Reveal } from "./Reveal";
import { engine } from "../particles/engine";

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 16 16 2M16 2H5M16 2v11" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Contact() {
  const { t } = useLang();

  return (
    <section className="contact section" id="contact">
      <div className="contact-bloom" aria-hidden="true" />
      <div className="container">
        <div className="contact-head">
          <Reveal>
            <h2 className="contact-line">
              <span className="solid">{t.contact.line1}</span>
              <br />
              <span className="outline">
                {t.contact.line2}
                <span className="dot" />
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="contact-availability">
              <span className="pulse-dot" />
              {t.contact.availability}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.25}>
          <div className="channels">
            {t.contact.channels.map((c, i) => (
              <a
                key={c.label}
                className="channel"
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                data-hover
                onMouseEnter={() => {
                  engine.setFocusSlot(i);
                  engine.pulse(0.22);
                }}
                onMouseLeave={() => engine.setFocusSlot(null)}
              >
                <span className="channel-label">{c.label}</span>
                <span className="channel-value">{c.value}</span>
                <span className="channel-arrow">
                  <Arrow />
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        <p className="contact-note">{t.contact.note}</p>
      </div>
    </section>
  );
}
