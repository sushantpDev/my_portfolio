import { Mail } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolio';
import { HeroPortrait } from './HeroPortrait';
import { RollingText } from './RollingText';

export function Hero({ ready, about = false }: { ready: boolean; about?: boolean }) {
  const reduced = !!useReducedMotion();
  const lines = about ? PORTFOLIO.brand.fullName.split(' ') : PORTFOLIO.brand.heroLines;
  return (
    <section className={about ? "hero hero--about" : "hero"} aria-label="Introduction">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 className={about ? 'hero__headline rolling-trigger' : 'hero__headline'} aria-label={lines.join(' ')}>
            {about
              ? lines.map((line, i) => (
                  <span key={line}>
                    <motion.span
                      className="hero__headline-roll"
                      initial={reduced ? false : { y: '100%' }}
                      animate={ready ? { y: '0%' } : {}}
                      transition={{
                        duration: reduced ? 0 : 0.8,
                        delay: reduced ? 0 : 0.25 + i * 0.15,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <RollingText text={line} />
                    </motion.span>
                  </span>
                ))
              : lines.map((line, i) => (
                  <span key={line} aria-label={line}>
                    {Array.from(line).map((char, j) => (
                      <motion.span
                        key={j}
                        aria-hidden="true"
                        initial={reduced ? false : { y: '100%' }}
                        animate={ready ? { y: '0%' } : {}}
                        transition={{
                          duration: reduced ? 0 : 0.8,
                          delay: reduced ? 0 : 0.25 + i * 0.15 + j * 0.02,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {char === ' ' ? '\u00a0' : char}
                      </motion.span>
                    ))}
                  </span>
                ))}
          </h1>
          {about && (
            <>
              <p>I'm a <strong>software engineer</strong> at Shelf Merch in Hyderabad. I build web apps and integrations.</p>
              <nav className="hero__contacts" aria-label="Contact Sushant">
                <a href={`mailto:${PORTFOLIO.brand.email}`} aria-label="Email Sushant" title={PORTFOLIO.brand.email}>
                  <Mail size={22} aria-hidden="true" />
                </a>
                {PORTFOLIO.socials.map(({ label, url }) => {
                  const Icon =
                    label === 'LinkedIn'
                      ? FaLinkedin
                      : label === 'Instagram'
                        ? FaInstagram
                        : FaGithub;
                  return (
                    <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                      <Icon size={22} aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
              <div className="hero__education" aria-label="Education">
                <div className="hero__education-logo">
                  <img
                    src={PORTFOLIO.about.education.logo}
                    alt={`${PORTFOLIO.about.education.institution} logo`}
                  />
                </div>
                <div className="hero__education-info">
                  <div className="hero__education-degree">{PORTFOLIO.about.education.degree}</div>
                  <div className="hero__education-school">{PORTFOLIO.about.education.institution}</div>
                  <div className="hero__education-meta">
                    <span>{PORTFOLIO.about.education.period}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="hero__education-grade">{PORTFOLIO.about.education.grade}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {!about && <motion.a
          href={PORTFOLIO.brand.heroHandleUrl}
          target="_blank"
          rel="noreferrer"
          className="hero__handle"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.7 }}
        >
          {PORTFOLIO.brand.heroHandle}
        </motion.a>}
      </div>

      <HeroPortrait ready={ready} reduced={reduced} />
    </section>
  );
}
