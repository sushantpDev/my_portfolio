import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolio';
import { RollingText } from './RollingText';
import { Monogram3D } from './Monogram3D';

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const Navbar: React.FC<{ ready?: boolean }> = ({ ready = true }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [idleSpin, setIdleSpin] = useState(0);
  const [viewport, setViewport] = useState({ w: 1280, h: 720 });
  const [quickOpen, setQuickOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Subtle periodic 3D idle spin on the monogram when resting in the navbar (matches video)
  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const triggerSpin = () => {
      if (window.scrollY < 40) {
        setIdleSpin((prev) => prev + 360);
      }
    };

    const first = window.setTimeout(triggerSpin, 1400);
    const loop = window.setInterval(triggerSpin, 5200);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
    };
  }, [ready]);

  useEffect(() => {
    const updateSize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    const onScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      if (y < 240) setQuickOpen(false);
    };
    updateSize();
    onScroll();
    window.addEventListener('resize', updateSize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    setQuickOpen(false);
  }, [location.pathname]);

  const handleNavClick = (to: string, isAnchor?: boolean) => {
    setDrawerOpen(false);
    setQuickOpen(false);
    if (isAnchor) {
      const el = document.querySelector(to);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        window.setTimeout(() => {
          document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
      return;
    }
    navigate(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Smooth scroll flight progress:
  // 0 → 1: top-left navbar → bottom-center floating dock
  // footerP (0 → 1): bottom-center dock → bottom-left footer slot
  const travelDist = Math.max(480, viewport.h * 0.88);
  const rawP = clamp(scrollY / travelDist);
  const p = easeInOutCubic(rawP);

  const docHeight =
    typeof document !== 'undefined' ? document.documentElement.scrollHeight : viewport.h * 2;
  const distFromBottom = Math.max(0, docHeight - (scrollY + viewport.h));
  const rawFooterP = clamp(1 - distFromBottom / Math.max(260, viewport.h * 0.42));
  const footerP = easeInOutCubic(rawFooterP);

  // Start position matches navbar padding
  const startLeft = viewport.w >= 1200 ? 75 : viewport.w >= 768 ? 56 : 28;
  const startTop = viewport.w >= 1200 ? 30 : viewport.w >= 768 ? 28 : 22;

  const centerLeft = viewport.w / 2 - 48;
  const centerTop = viewport.h - 80;

  // Footer bottom-left slot coordinates
  const footerLeft = Math.min(75, Math.max(24, document.documentElement.clientWidth * 0.05)) + 26 - 48;
  const footerTop = viewport.h - Math.min(32, Math.max(20, viewport.h * 0.04)) - 42;

  // Center-arc overshoot so logo swings dramatically through screen center mid-scroll
  const midBump = Math.sin(rawP * Math.PI);
  const dockLeft = startLeft + (centerLeft - startLeft) * p;
  const dockTop = startTop + (centerTop - startTop) * p - midBump * Math.min(90, viewport.h * 0.14);

  const logoLeft = dockLeft + (footerLeft - dockLeft) * footerP;
  const logoTop = dockTop + (footerTop - dockTop) * footerP;
  const logoScale = (1 + midBump * 0.85 + p * 0.25) * (1 - footerP * 0.35);

  // Spin tied directly to scroll, plus idle spin at top-of-page, plus silver → periwinkle/cobalt color morph
  const isAtTop = scrollY < 40;
  const rotateY = isAtTop ? idleSpin : scrollY * 0.45;
  const rotateX = isAtTop ? 0 : Math.sin(scrollY * 0.008) * 12;
  const colorMorph = clamp((rawP - 0.38) / 0.34);

  const isInFooter = footerP > 0.65;
  const isDocked = rawP > 0.65 && !isInFooter;

  const handleLogoAction = () => {
    if (isInFooter) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (!isDocked) {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setQuickOpen((prev) => !prev);
    }
  };

  return (
    <>
      <header className="navbar" role="banner">
        <div className="navbar__logo-slot" aria-hidden="true" />

        <nav className="navbar__links" aria-label="Primary Navigation">
          {PORTFOLIO.nav.map((item, idx) => {
            const isActive = !item.isAnchor && location.pathname === item.to;
            const navMotion = {
              initial: { opacity: 0, y: -12 },
              animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 },
              transition: {
                duration: 0.46,
                delay: ready ? 0.08 + idx * 0.09 : 0,
                ease: [0.16, 1, 0.3, 1] as const,
              },
            };
            if (item.isAnchor) {
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  className="navbar__link"
                  onClick={() => handleNavClick(item.to, true)}
                  {...navMotion}
                >
                  <RollingText text={item.label} />
                </motion.button>
              );
            }
            return (
              <motion.span key={item.label} {...navMotion} style={{ display: 'inline-flex' }}>
                <Link
                  to={item.to}
                  className={`navbar__link ${isActive ? 'is-active' : ''}`}
                >
                  <RollingText text={item.label} />
                </Link>
              </motion.span>
            );
          })}
        </nav>
      </header>

      {/* Mobile top gradient + hamburger */}
      <div className="hamburger-wrap">
        <button
          type="button"
          className={`hamburger ${drawerOpen ? 'is-open' : ''}`}
          aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Full-screen cobalt mobile drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile Navigation"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 50px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 50px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 50px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {PORTFOLIO.nav.map((item, idx) => (
              <motion.button
                key={item.label}
                type="button"
                className="mobile-drawer__link"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.05, duration: 0.4 }}
                onClick={() => handleNavClick(item.to, item.isAnchor)}
              >
                {item.label}
              </motion.button>
            ))}
            <span className="mobile-drawer__footer">{PORTFOLIO.brand.email}</span>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Continuous Scroll-Choreographed 3D Monogram (hidden until loader handoff) */}
      {!drawerOpen && ready && (
        <div
          className="floating-logo-dock"
          style={{
            left: `${logoLeft}px`,
            top: `${logoTop}px`,
            transform: `scale(${logoScale})`,
          }}
        >
          <AnimatePresence>
            {isDocked && quickOpen && (
              <motion.span
                className="floating-logo-dock__tooltip"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
              >
                Close
              </motion.span>
            )}
          </AnimatePresence>

          <button
            type="button"
            className="floating-logo-dock__btn floating-logo-dock__btn--floating"
            aria-label={
              isInFooter
                ? 'Back to top'
                : isDocked
                  ? quickOpen
                    ? 'Close quick menu'
                    : 'Open quick menu'
                  : 'Go home'
            }
            data-cursor={isInFooter ? 'TOP' : isDocked ? (quickOpen ? 'CLOSE' : 'MENU') : 'HOME'}
            onClick={handleLogoAction}
          >
            <Monogram3D
              size="md"
              morph={colorMorph}
              rotateY={rotateY}
              rotateX={rotateX}
              smooth={isAtTop}
            />
          </button>
        </div>
      )}

      {/* Glassmorphic Quick Menu Pill Bar */}
      <AnimatePresence>
        {isDocked && quickOpen && !drawerOpen && (
          <motion.div
            className="quick-menu-bar"
            role="navigation"
            aria-label="Quick Menu"
            initial={{ opacity: 0, y: 18, x: '-50%', scale: 0.94 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: 16, x: '-50%', scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {PORTFOLIO.nav.map((item) => {
              const isActive = !item.isAnchor && location.pathname === item.to;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`quick-menu-bar__item ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleNavClick(item.to, item.isAnchor)}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
