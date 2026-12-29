import { useRef, type PointerEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolio';

export function HeroPortrait({ ready, reduced }: { ready: boolean; reduced: boolean }) {
  const mask = useRef<ImageData>();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const radius = useSpring(0, { stiffness: 260, damping: 28, mass: 0.4 });
  const clipPath = useMotionTemplate`circle(${radius}px at ${x}px ${y}px)`;
  const size = useTransform(radius, r => r * 2);
  const opacity = useTransform(radius, [0, 10], [0, 1]);

  function sample(image: HTMLImageElement) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(image, 0, 0, 256, 256);
    mask.current = ctx.getImageData(0, 0, 256, 256);
  }

  function move(event: PointerEvent<HTMLImageElement>) {
    if (reduced || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
    const col = Math.floor((x.get() / rect.width) * 256);
    const row = Math.floor((y.get() / rect.height) * 256);
    const alpha = mask.current?.data[4 * (row * 256 + col) + 3] ?? 0;
    radius.set(alpha > 40 ? rect.height * 0.32 : 0);
  }

  return (
    <motion.div
      className="hero__visual"
      initial={reduced ? false : { opacity: 0, y: 40 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={reduced ? { duration: 0 } : { duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <img
        src={PORTFOLIO.brand.heroImage}
        alt={PORTFOLIO.brand.fullName}
        draggable={false}
        onLoad={(e) => sample(e.currentTarget)}
        onPointerMove={move}
        onPointerLeave={() => radius.set(0)}
      />
      <motion.div className="hero__reveal" style={{ clipPath }}>
        <img src={PORTFOLIO.brand.heroImage} alt="" draggable={false} />
      </motion.div>
      <motion.div
        className="hero__ring"
        style={{ left: x, top: y, width: size, height: size, opacity }}
      />
    </motion.div>
  );
}
