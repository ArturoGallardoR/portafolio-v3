import { useLang } from "../i18n";
import { scrollToTop } from "../lib/smooth-scroll";

export function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>{t.footer.rights}</span>
        <span>{t.footer.location}</span>
        <span>{t.footer.stack}</span>
        <a
          className="back-top"
          href="#top"
          aria-label={t.footer.backTop}
          data-hover
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 13V3M3 8l5-5 5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
