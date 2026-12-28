import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<{
    isLink: boolean;
    isDown: boolean;
    label: string;
    visible: boolean;
  }>({
    isLink: false,
    isDown: false,
    label: '',
    visible: false,
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let outerX = targetX;
    let outerY = targetY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (innerRef.current) {
        innerRef.current.style.left = `${targetX}px`;
        innerRef.current.style.top = `${targetY}px`;
      }

      const target = e.target as HTMLElement | null;
      const labelEl = target?.closest?.('[data-cursor]') as HTMLElement | null;
      const linkEl = target?.closest?.('a, button, [role="button"], input, textarea');

      setCursorState((prev) => ({
        ...prev,
        visible: true,
        label: labelEl?.dataset.cursor || '',
        isLink: Boolean(linkEl) && !labelEl,
      }));
    };

    const handleLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false }));
    };

    const handleDown = () => {
      setCursorState((prev) => ({ ...prev, isDown: true }));
    };

    const handleUp = () => {
      setCursorState((prev) => ({ ...prev, isDown: false }));
    };

    const tick = () => {
      outerX += (targetX - outerX) * 0.16;
      outerY += (targetY - outerY) * 0.16;
      if (outerRef.current) {
        outerRef.current.style.left = `${outerX}px`;
        outerRef.current.style.top = `${outerY}px`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorState.label);
  const outerClasses = [
    'custom-cursor-outer',
    cursorState.isLink ? 'is-link' : '',
    hasLabel ? 'is-label' : '',
    cursorState.isDown ? 'is-down' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div
        ref={outerRef}
        className={outerClasses}
        style={{ opacity: cursorState.visible ? 1 : 0 }}
        aria-hidden="true"
      >
        {hasLabel && <span className="custom-cursor-outer__label">{cursorState.label}</span>}
      </div>
      <div
        ref={innerRef}
        className={`custom-cursor-inner ${hasLabel || !cursorState.visible ? 'is-hidden' : ''}`}
        aria-hidden="true"
      />
    </>
  );
};

