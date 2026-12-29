import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useReducedMotion,
  useSpring,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { SkillRows } from '../components/SkillRows';
import { Hero } from '../components/Hero';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO, type StatItem } from '../data/portfolio';

interface RevealWordProps {
  word: string;
  highlight?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}

const RevealWord: React.FC<RevealWordProps> = ({ word, highlight, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span
      className={`statement__word ${highlight ? 'bio-highlight' : ''}`}
      style={{ opacity: useReducedMotion() ? 1 : opacity }}
    >
      {word}
    </motion.span>
  );
};

const AnimatedStat: React.FC<{ item: StatItem }> = ({ item }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * item.value));
      if (t < 1) raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, item.value]);

  const formatted = item.value >= 1000 ? display.toLocaleString('en-US') : String(display);

  return (
    <div ref={ref} className="numbers__cell">
      <div className="numbers__value">
        {item.prefix || ''}
        {formatted}
        {item.suffix}
      </div>
      <div className="numbers__label">{item.label}</div>
      <p className="numbers__desc">{item.description}</p>
    </div>
  );
};

export const Home: React.FC<{ ready: boolean }> = ({ ready }) => {
  const reduced = !!useReducedMotion();
  const marquee = useRef<HTMLElement>(null);
  const { scrollYProgress: travel } = useScroll({ target: marquee, offset: ['start end', 'end start'] });
  const smoothTravel = useSpring(travel, { stiffness: 100, damping: 30 });
  const drift = useTransform(smoothTravel, [0, 1], ['-20%', '-30%']);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: bioRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const servicesStageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: servicesProgress } = useScroll({
    target: servicesStageRef,
    offset: ['start start', 'end end'],
  });

  const [openService, setOpenService] = useState<string>('');
  const lastStepRef = useRef<number>(-1);

  const rim = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const stage = servicesStageRef.current;
    const svg = rim.current;
    if (!stage || !svg || reduced) return;
    const path = svg.querySelector('path')!;
    const desktop = matchMedia('(min-width: 769px) and (pointer: fine)');
    let frame = 0;
    let depth = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();

    function draw(now: number) {
      frame = 0;
      const elapsed = Math.max(1, now - lastTime);
      const speed = Math.abs(window.scrollY - lastY) / elapsed;
      lastY = window.scrollY;
      lastTime = now;
      const { width, height, bottom } = stage!.getBoundingClientRect();
      const target = Math.min(90, speed * 65);
      depth += (target - depth) * 0.18;
      if (!desktop.matches || depth < 0.5 || bottom <= 0 || bottom > innerHeight + depth) {
        depth = 0;
        stage!.style.clipPath = '';
        svg!.style.opacity = '0';
        return;
      }

      // Use the same quadratic curve for the cutout and its unclipped highlight.
      const curve = (base: number) =>
        `M0 ${base} Q${width / 2} ${base - depth * 2} ${width} ${base}`;
      stage!.style.clipPath = `path("${curve(height)} V0 H0 Z")`;
      path.setAttribute('d', curve(110));
      svg!.style.opacity = String(Math.min(1, depth / 40));
      frame = requestAnimationFrame(draw);
    }

    function start() {
      if (frame) return;
      lastTime = performance.now() - 16;
      frame = requestAnimationFrame(draw);
    }
    window.addEventListener('scroll', start, { passive: true });
    window.addEventListener('resize', start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', start);
      window.removeEventListener('resize', start);
      stage.style.clipPath = '';
      svg.style.opacity = '0';
    };
  }, [reduced]);

  useMotionValueEvent(servicesProgress, 'change', progress => {
    if (reduced || window.innerWidth <= 768) return;
    const items = PORTFOLIO.services.items;
    const step = progress <= 0.01 ? -1 : Math.min(items.length - 1, Math.floor(progress * items.length));
    if (step !== lastStepRef.current) {
      lastStepRef.current = step;
      setOpenService(items[step]?.index ?? '');
    }
  });

  // Flatten bio segments into individual words with highlight metadata
  const bioWords = PORTFOLIO.bio.segments.flatMap((seg) =>
    seg.text
      .split(' ')
      .filter(Boolean)
      .map((word) => ({ word, highlight: Boolean(seg.highlight) })),
  );

  return (
    <>
      {/* 1. Pinned Hero + Curved Curtain Slide-Over */}
      <div className="hero-stage">
        <Hero ready={ready} />

        {/* 2. Curved Dark Curtain + Scroll-Reveal Bio Statement */}
        <section className="section statement statement-curtain" aria-label="About">
          <div className="statement-curtain__arch" aria-hidden="true">
            <svg viewBox="0 0 1440 84" preserveAspectRatio="none">
              <path d="M0,0 Q720,84 1440,0 L1440,84 L0,84 Z" fill="#0a0e2a" />
              <path
                d="M0,0 Q720,84 1440,0"
                fill="none"
                stroke="url(#curtainRim)"
                strokeWidth="1.5"
              />
              <defs>
                <linearGradient id="curtainRim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(143,155,255,0)" />
                  <stop offset="30%" stopColor="rgba(143,155,255,0.22)" />
                  <stop offset="50%" stopColor="rgba(143,155,255,0.48)" />
                  <stop offset="70%" stopColor="rgba(143,155,255,0.22)" />
                  <stop offset="100%" stopColor="rgba(143,155,255,0)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="container">
            {PORTFOLIO.bio.eyebrow && (
              <div className="heading-label">{PORTFOLIO.bio.eyebrow}</div>
            )}
            <p ref={bioRef} className="statement__text">
              {bioWords.map((entry, idx) => {
                const start = idx / bioWords.length;
                const end = (idx + 1) / bioWords.length;
                return (
                  <RevealWord
                    key={`${entry.word}-${idx}`}
                    word={entry.word}
                    highlight={entry.highlight}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </p>

            <div className="statement__cta">
              <Link to={PORTFOLIO.bio.ctaTo} className="display-link" data-cursor="READ">
                {PORTFOLIO.bio.ctaLabel}
                <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Works Watermark & 2-Row Logo Marquee */}
      <section ref={marquee} className="marquee-section" aria-label="Technical skills">
        <div className="marquee-section__watermark" aria-hidden="true">
          {[0, 1].map((dup) => (
            <motion.div key={dup} style={{ x: reduced ? 0 : drift }} className="marquee-section__watermark-track">
              {Array.from({ length: 4 }).map((_, i) => (
                <span key={i}>SKILLS</span>
              ))}
            </motion.div>
          ))}
        </div>

        <SkillRows />

        <div className="marquee-section__cta">
          <Link to={PORTFOLIO.partnersMarquee.ctaTo} className="pill-btn" data-cursor="EXPLORE">
            {PORTFOLIO.partnersMarquee.ctaLabel}
            <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 4. Numbers / Metrics Strip */}
      <section className="numbers" aria-label="Numbers">
        <div className="numbers__grid">
          {PORTFOLIO.stats.map((item) => (
            <AnimatedStat key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* 5. Services / What I Do Scroll-Driven Sticky Accordion */}
      <div ref={servicesStageRef} className="services-stage">
        <section className="services-sticky services" aria-label="What I do">
          <div className="container">
            <div className="services__header">
              <div className="heading-label">{PORTFOLIO.services.eyebrow}</div>
              <h2 className="services__title">{PORTFOLIO.services.title}</h2>
            </div>

            <div className="services__list">
              {PORTFOLIO.services.items.map((service) => {
                const isOpen = openService === service.index;
                return (
                  <div
                    key={service.index}
                    className={`services__item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="services__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenService(isOpen ? '' : service.index)}
                    >
                      <span className="services__index">{service.index}</span>
                      <span className="services__item-title">{service.title}</span>
                      <span className="services__icon" aria-hidden="true">
                        <span className="services__plus-h" />
                        <span className="services__plus-v" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="services__body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="services__body-inner">
                            <p className="services__desc">{service.description}</p>
                            <div className="services__tags">
                              {service.tags.map((tag) => (
                                <span key={tag} className="tag-pill">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


      </div>
      <svg ref={rim} className="services-rim" aria-hidden="true" fill="none">
        <defs>
          <linearGradient id="service-light" gradientUnits="userSpaceOnUse" x2="100%" y2="0%">
            <stop stopColor="#8f9bff" stopOpacity="0" />
            <stop offset=".5" stopColor="#8f9bff" />
            <stop offset="1" stopColor="#8f9bff" stopOpacity="0" />
          </linearGradient>
          <filter id="service-halo" filterUnits="userSpaceOnUse" x="0" y="-10" width="100%" height="150">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <path id="service-arc" />
        </defs>
        <g stroke="url(#service-light)">
          <use href="#service-arc" strokeWidth="10" opacity=".55" filter="url(#service-halo)" />
          <use href="#service-arc" strokeWidth="1.5" opacity=".8" />
        </g>
      </svg>
    </>
  );
};
