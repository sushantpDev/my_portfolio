import { integrations } from '../data/integrations';
import { SiShopify } from 'react-icons/si';
﻿import { useRef } from 'react';
import { Hero } from '../components/Hero';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

function Word({ text, progress, start, end }: {
  text: string; progress: MotionValue<number>; start: number; end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return <motion.span style={{ opacity }}>{text}</motion.span>;
}

function Reading({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <p ref={ref}>
      {words.map((word, i) => (
        <span key={i} className={word === 'SignatureDay,' ? 'about-accent' : undefined}>
          {reduced ? word : <Word text={word} progress={scrollYProgress}
            start={i / words.length} end={(i + 1) / words.length} />}{' '}
        </span>
      ))}
    </p>
  );
}

export function About({ ready }: { ready: boolean }) {
  const { about } = PORTFOLIO;
  return (
    <div className="about-page">
      <Hero ready={ready} about />

      <section className="about-story">
        <h2 className="heading-label">The short version</h2>
        <Reading text={about.story} />
        <div className="about-published">
          <div>
            <h3><span>{String(integrations.length).padStart(2, '0')}</span> Published integrations</h3>
            <div className="about-logos">
              {integrations.map(({ name, logo, url, store }) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={store} title={store}>
                  {logo ? <img src={logo} alt="" /> : <SiShopify color="#96bf48" aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p>{about.detail}</p>
            <Link to="/work" className="display-link">View experience <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="about-approach">
        <h2>Approach</h2>
        <div>
          {about.approach.map(({ title, copy }) => (
            <article key={title}>
              <h3>{title}</h3>
              <Reading text={copy} />
            </article>
          ))}
        </div>
      </section>

      <section className="about-tools">
        <div className="heading-label">Skills</div>
        <h2>Toolkit</h2>
        <div>
          {about.toolkit.map(col => (
            <div key={col.heading}>
              <h3 className="heading-label">{col.heading}</h3>
              <ul>{col.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
