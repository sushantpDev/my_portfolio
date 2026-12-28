import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolio';
import { RollingText } from './RollingText';
import { Monogram3D, lerpColor } from './Monogram3D';

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const Navbar: React.FC<{ ready?: boolean }> = ({ ready = true }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [quickOpen, setQuickOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dockMode, setDockMode] = useState<'header' | 'docked' | 'footer'>('header');

  const dockRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const dockModeRef = useRef<'header' | 'docked' | 'footer'>('header');

  useEffect(() => {
    setDrawerOpen(false);
    setQuickOpen(false);
  }, [location.pathname]);

  // GPU-composited 60/120fps scroll + idle spin loop — zero React re-renders per scroll frame
  useEffect(() => {
    if (!ready || drawerOpen) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let initialized = false;
    let curX = 0;
    let curY = 0;
    let curScale = 1;
    let curRotY = 0;
    let curRotX = 0;
    let curMorph = 0;

    // Gentle periodic 360° idle spin when resting at top of page
    let idleSpinTarget = 0;
    let idleSpinCurrent = 0;

    const triggerIdleSpin = () => {
      if (!prefersReduced && window.scrollY < 40) {
        idleSpinTarget += 360;
      }
    };
    const firstSpin = window.setTimeout(triggerIdleSpin, 1400);
    const spinLoop = window.setInterval(triggerIdleSpin, 5200);

    const frame = () => {
      const dockEl = dockRef.current;
      const logoEl = logoRef.current;
      if (dockEl && logoEl) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight;

        const travelDist = Math.max(480, h * 0.88);
        const rawP = clamp(scrollY / travelDist);
        const p = easeInOutCubic(rawP);

        const distFromBottom = Math.max(0, docHeight - (scrollY + h));
        const rawFooterP = clamp(1 - distFromBottom / Math.max(260, h * 0.42));
        const footerP = easeInOutCubic(rawFooterP);

        // Start position matches navbar top-left logo slot
        const startX = w >= 1200 ? 75 : w >= 768 ? 56 : 28;
        const startY = w >= 1200 ? 30 : w >= 768 ? 28 : 22;

        // Docked bottom-center position
        const centerX = w / 2 - 48;
        const centerY = h - 80;

        // Footer bottom-left slot coordinates
        const gutter = Math.min(75, Math.max(24, w * 0.05));
        const footerX = gutter + 26 - 48;
        const footerY = h - Math.min(32, Math.max(20, h * 0.04)) - 42;

        const midBump = Math.sin(rawP * Math.PI);
        const dockX = startX + (centerX - startX) * p;
        const dockY = startY + (centerY - startY) * p - midBump * Math.min(90, h * 0.14);

        const targetX = dockX + (footerX - dockX) * footerP;
        const targetY = dockY + (footerY - dockY) * footerP;
        const targetScale = (1 + midBump * 0.72 + p * 0.2) * (1 - footerP * 0.35);

        idleSpinCurrent += (idleSpinTarget - idleSpinCurrent) * 0.055;
        const targetRotY = prefersReduced ? 0 : scrollY * 0.42 + idleSpinCurrent;
        const targetRotX = prefersReduced ? 0 : Math.sin(scrollY * 0.008) * 10;
        const targetMorph = clamp((rawP - 0.38) / 0.34);

        if (!initialized) {
          curX = targetX;
          curY = targetY;
          curScale = targetScale;
          curRotY = targetRotY;
          curRotX = targetRotX;
          curMorph = targetMorph;
          initialized = true;
        } else {
          // Silky frame-rate-independent damping
          const posEase = 0.16;
          const rotEase = 0.12;
          curX = lerp(curX, targetX, posEase);
          curY = lerp(curY, targetY, posEase);
          curScale = lerp(curScale, targetScale, posEase);
          curRotY = lerp(curRotY, targetRotY, rotEase);
          curRotX = lerp(curRotX, targetRotX, rotEase);
          curMorph = lerp(curMorph, targetMorph, 0.12);
        }

        // Pure GPU compositor transform (no left/top layout thrashing!)
        dockEl.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;

        logoEl.style.transform = `scale(1.24) rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;
        logoEl.style.setProperty('--m-front', lerpColor([244, 242, 238], [132, 146, 255], curMorph));
        logoEl.style.setProperty('--m-stroke', lerpColor([210, 218, 242], [190, 204, 255], curMorph));
        logoEl.style.setProperty('--m-mid', lerpColor([138, 144, 168], [52, 66, 240], curMorph));
        logoEl.style.setProperty('--m-back', lerpColor([86, 92, 118], [20, 30, 168], curMorph));

        const nextMode: 'header' | 'docked' | 'footer' =
          footerP > 0.65 ? 'footer' : rawP > 0.65 ? 'docked' : 'header';
        if (nextMode !== dockModeRef.current) {
          dockModeRef.current = nextMode;
          setDockMode(nextMode);
          if (nextMode !== 'docked') setQuickOpen(false);
        }
      }
      rafId = requestAnimationFrame(frame);
    };

    // Paint initial slot position synchronously so the logo never flashes at (0,0) on handoff
    frame();
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(firstSpin);
      window.clearInterval(spinLoop);
    };
  }, [ready, drawerOpen]);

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

  const handleLogoAction = () => {
    if (dockMode === 'footer') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (dockMode === 'header') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setQuickOpen((prev) => !prev);
    }
  };

  const isDocked = dockMode === 'docked';
  const isInFooter = dockMode === 'footer';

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

      {/* GPU-composited Scroll-Choreographed 3D Monogram (hidden until loader handoff) */}
      {!drawerOpen && ready && (
        <div ref={dockRef} className="floating-logo-dock">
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
              useCssVars
              innerRef={logoRef}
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
