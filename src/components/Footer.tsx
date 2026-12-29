import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { RollingText } from './RollingText';

export const Footer: React.FC = () => {
  const location = useLocation();

  const pages = PORTFOLIO.nav.filter(page => !page.isAnchor);
  const current = pages.findIndex(page => page.to === location.pathname);
  const nextLink = pages[(current + 1) % pages.length];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" aria-label="Contact and Footer">
      <div className="footer__inner">
        <p className="footer__intro">
          {PORTFOLIO.contact.introPrefix} <strong>{PORTFOLIO.contact.introHighlight}</strong>
        </p>

        <div className="footer__top-row">
          <a
            href={`mailto:${PORTFOLIO.brand.email}`}
            className="footer__cta"
            data-cursor="EMAIL ME"
          >
            <RollingText text={PORTFOLIO.contact.headline} />
          </a>

          <div className="footer__next">
            <span className="muted-label">{PORTFOLIO.contact.nextPageEyebrow}</span>
            <Link to={nextLink.to} className="footer__next-link" data-cursor="OPEN">
              {nextLink.label}
              <ArrowRight className="footer__arrow" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer__columns">
          <div>
            <span className="muted-label">EMAIL</span>
            <a href={`mailto:${PORTFOLIO.brand.email}`} className="footer__email">
              {PORTFOLIO.brand.email.toUpperCase()}
            </a>
          </div>

          <div>
            <span className="muted-label">SOCIALS</span>
            <ul className="footer__list">
              {PORTFOLIO.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="muted-label">MENU</span>
            <ul className="footer__list">
              {PORTFOLIO.nav
                .map((n) => (
                  <li key={n.label}>
                    {n.isAnchor ? <a href={n.to}>Contact</a> : (
                      <Link to={n.to}>{n.label.charAt(0) + n.label.slice(1).toLowerCase()}</Link>
                    )}
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__copy">
            <span>&copy; {PORTFOLIO.brand.copyrightYear} {PORTFOLIO.brand.fullName}</span>
          </div>

          <button type="button" className="footer__back-top" onClick={scrollToTop}>
            Back to top <ArrowUp size={15} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

