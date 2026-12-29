import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface RouteSpinnerProps {
  /** Current route pathname — spinner flashes briefly whenever this changes */
  routeKey: string;
  /** Disabled during initial full-screen PageLoader so they never overlap */
  enabled: boolean;
}

const SPOKES = 12;

export const RouteSpinner: React.FC<RouteSpinnerProps> = ({ routeKey, enabled }) => {
  const [active, setActive] = useState(false);
  const prevKeyRef = useRef<string>(routeKey);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      prevKeyRef.current = routeKey;
      return;
    }

    if (prevKeyRef.current === routeKey) return;
    prevKeyRef.current = routeKey;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    setActive(true);
    // Keep snappy (~380ms visible) so page switches feel smooth without ever feeling slow
    timerRef.current = window.setTimeout(() => {
      setActive(false);
      timerRef.current = null;
    }, 380);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [routeKey, enabled]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="route-spinner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Loading page"
        >
          <svg
            className="route-spinner__svg"
            viewBox="0 0 64 64"
            width="52"
            height="52"
            aria-hidden="true"
          >
            {Array.from({ length: SPOKES }).map((_, i) => {
              const angle = (i * 360) / SPOKES;
              // Match the uploaded 12-spoke cobalt → soft periwinkle fade
              const opacity = (1 - i / SPOKES) * 0.88 + 0.12;
              return (
                <rect
                  key={i}
                  x="30.25"
                  y="4"
                  width="3.5"
                  height="14.5"
                  rx="1.75"
                  fill={i < 4 ? '#1f30ff' : '#8f9bff'}
                  opacity={opacity.toFixed(2)}
                  transform={`rotate(${angle} 32 32)`}
                />
              );
            })}
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

