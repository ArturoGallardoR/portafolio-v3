import { useEffect, useState } from "react";
import { useLang } from "../i18n";
import { scrollToId, scrollToTop } from "../lib/smooth-scroll";

export function Nav() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = "";
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (id: string) => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    setTimeout(() => scrollToId(id), wasOpen ? 160 : 0);
  };

  const links = [
    { label: t.nav.work, id: "work" },
    { label: t.nav.about, id: "about" },
    { label: t.nav.contact, id: "contact" },
  ];

  const langButtons = (
    <div className="lang-toggle" role="group" aria-label="Language">
      <button type="button" className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
        EN
      </button>
      <button type="button" className={lang === "es" ? "active" : ""} onClick={() => setLang("es")}>
        ES
      </button>
    </div>
  );

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <a
            className="nav-brand"
            href="#top"
            data-hover
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
          >
            Arturo<span className="brand-dot">.</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.id}
                className="nav-link"
                href={`#${l.id}`}
                data-hover
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <span className="nav-available">
              <span className="pulse-dot" />
              {t.nav.available}
            </span>
            {langButtons}
            <button
              type="button"
              className={`menu-btn${menuOpen ? " open" : ""}`}
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <nav aria-label="Mobile">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                go(l.id);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <span>{t.nav.available}</span>
          {langButtons}
        </div>
      </div>
    </>
  );
}
