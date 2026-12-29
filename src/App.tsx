import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import { CustomCursor } from './components/CustomCursor';
import { PageLoader } from './components/PageLoader';
import { RouteSpinner } from './components/RouteSpinner';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Work } from './pages/Work';
import { About } from './pages/About';
import { Projects } from './pages/Projects';

const AppShell: React.FC = () => {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);

  const handleReveal = useCallback(() => setReady(true), []);
  const handleLoaderComplete = useCallback(() => setLoaderDone(true), []);

  // Smooth scrolling via Lenis (respects reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="layout__main">
      <CustomCursor />

      {!loaderDone && (
        <PageLoader
          onReveal={handleReveal}
          onComplete={handleLoaderComplete}
        />
      )}

      <RouteSpinner routeKey={location.pathname} enabled={loaderDone} />

      <div className="layout__page">
        <Navbar ready={ready} />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home ready={ready} />} />
              <Route path="/work" element={<Work />} />
              <Route path="/about" element={<About ready={ready} />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/playground" element={<Navigate to="/projects" replace />} />
              <Route path="*" element={<Home ready={ready} />} />
            </Routes>
            <div id="contact" aria-hidden="true" />
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
};

export default App;

