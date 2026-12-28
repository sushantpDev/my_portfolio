import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Monogram3D } from './Monogram3D';

type Phase = 'counting' | 'spinCobalt' | 'settleSilver' | 'iris' | 'reveal';

interface PageLoaderProps {
  /** Called right when the cobalt curtain begins fading so hero & nav stagger in underneath */
  onReveal: () => void;
  /** Called once the overlay has completely finished fading out */
  onComplete: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onReveal, onComplete }) => {
  const [progress, setProgress] = useState(1);
  const [phase, setPhase] = useState<Phase>('counting');
  const [target, setTarget] = useState({ left: 75, top: 30, size: 1.24 / 4.2, baseScale: 1 });

  // Keep latest callbacks in refs so parent re-renders NEVER restart the loader
  const onRevealRef = useRef(onReveal);
  const onCompleteRef = useRef(onComplete);
  onRevealRef.current = onReveal;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onRevealRef.current();
      onCompleteRef.current();
      return;
    }

    // Match the exact resting top-left center of Navbar's 96×56 button slot
    const w = window.innerWidth;
    const startLeft = w >= 1200 ? 75 : w >= 768 ? 56 : 28;
    const startTop = w >= 1200 ? 30 : w >= 768 ? 28 : 22;
    // Slightly smaller hero loader scale on very narrow mobile screens
    const baseScale = w < 520 ? 0.58 : 1;
    setTarget({
      left: startLeft + 48, // center X of 96px button
      top: startTop + 28,   // center Y of 56px button
      size: 1.24 / 4.2,     // exact handoff: Monogram3D size="xl" (4.2) → size="md" (1.24)
      baseScale,
    });

    // Lock scroll while loader plays
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const countDuration = 2400; // matches reference video (~2.4s smooth 001 → 100)
    const startTime = performance.now();
    let rafId = 0;
    const timeouts: number[] = [];

    let cancelled = false;
    const frame = (now: number) => {
      if (cancelled) return;
      const t = Math.min(1, (now - startTime) / countDuration);
      // Matches video curve: 005 → 019 → 042 → 075 → 085 → 098 → 100
      const eased = 1 - Math.pow(1 - t, 2.25);
      const next = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));
      setProgress(next);

      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        // 00:14.500: counter & LOADING fade out; logo does a full 3D spin turning white → cobalt-indigo
        timeouts.push(window.setTimeout(() => !cancelled && setPhase('spinCobalt'), 150));
        // 00:15.200: front-facing silver-white settle beat
        timeouts.push(window.setTimeout(() => !cancelled && setPhase('settleSilver'), 760));
        // 00:15.500: cobalt circle iris expands from center + logo angles 3D sideways & flies to top-left
        timeouts.push(window.setTimeout(() => !cancelled && setPhase('iris'), 1020));
        // 00:16.500: trigger underlying hero/nav entrance & fade cobalt overlay away
        timeouts.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setPhase('reveal');
            onRevealRef.current();
          }, 1800),
        );
        // Unmount loader once curtain fade completes
        timeouts.push(window.setTimeout(() => !cancelled && onCompleteRef.current(), 2380));
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      timeouts.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const isCounting = phase === 'counting';
  const isCobalt = phase === 'spinCobalt';
  const isFlying = phase === 'iris' || phase === 'reveal';
  const isRevealing = phase === 'reveal';

  // Reference video 00:12.0 → 00:12.5: fades up from near-dark navy into full crisp white by ~42%
  const countingLogoOpacity = Math.min(1, 0.08 + (progress / 42) * 0.92);

  // Spin rotation keyframes:
  // counting: 0deg flat forward
  // spinCobalt: full 360deg 3D spin in place exposing thick cobalt extrusion (matches 00:14.667)
  // settleSilver: stays at 360deg (front-facing), shifts back to metallic silver-white
  // iris/reveal: spins another full turn (720deg) while flying up-left (shows sideways 3D profile!)
  const targetRotateY =
    phase === 'counting'
      ? 0
      : phase === 'spinCobalt'
        ? 360
        : phase === 'settleSilver'
          ? 360
          : 720;

  const targetRotateX = phase === 'spinCobalt' ? -10 : 0;

  return (
    <motion.div
      className="page-loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: isRevealing ? 0 : 1 }}
      transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      style={{ pointerEvents: isRevealing ? 'none' : 'auto' }}
      aria-hidden={isRevealing}
    >
      {/* Expanding electric cobalt circle iris */}
      <motion.div
        className="page-loader__iris"
        initial={{ scale: 0, opacity: 0 }}
        animate={isFlying ? { scale: 28, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{
          scale: { duration: 0.72, ease: [0.65, 0, 0.25, 1] },
          opacity: { duration: 0.14 },
        }}
      />

      {/* Center → Top-left flying & spinning 3D monogram */}
      <motion.div
        className="page-loader__logo-flight"
        initial={{
          left: '50%',
          top: '50%',
          x: '-50%',
          y: '-50%',
          scale: target.baseScale,
          opacity: 0.08,
        }}
        animate={
          isFlying
            ? {
                left: target.left,
                top: target.top,
                x: '-50%',
                y: '-50%',
                scale: target.size,
                opacity: 1,
              }
            : {
                left: '50%',
                top: '50%',
                x: '-50%',
                y: '-50%',
                scale: isCobalt ? target.baseScale * 1.04 : target.baseScale,
                opacity: isCounting ? countingLogoOpacity : 1,
              }
        }
        transition={
          isFlying
            ? { duration: 0.76, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.28, ease: 'easeOut' }
        }
        style={{ perspective: 900 }}
      >
        <motion.div
          animate={{ rotateY: targetRotateY, rotateX: targetRotateX }}
          transition={
            phase === 'spinCobalt'
              ? { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
              : isFlying
                ? { duration: 0.76, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.24, ease: 'easeOut' }
          }
          style={{ transformStyle: 'preserve-3d' }}
        >
          <Monogram3D
            size="xl"
            morph={isCobalt ? 1 : 0}
            rotateY={0}
            rotateX={0}
            smooth
          />
        </motion.div>
      </motion.div>

      {/* Bottom row: minimal LOADING label + 3-digit Bebas Neue counter */}
      <motion.div
        className="page-loader__bottom"
        animate={{ opacity: isCounting ? 1 : 0, y: isCounting ? 0 : 8 }}
        transition={{ duration: 0.26, ease: 'easeOut' }}
      >
        <span className="page-loader__meta">LOADING</span>
        <div className="page-loader__counter">{String(progress).padStart(3, '0')}</div>
      </motion.div>
    </motion.div>
  );
};
