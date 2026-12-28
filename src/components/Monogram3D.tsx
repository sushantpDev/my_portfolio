import React from 'react';

interface Monogram3DProps {
  rotateY?: number;
  rotateX?: number;
  variant?: 'silver' | 'cobalt';
  /** 0 = pure metallic silver-white, 1 = vibrant cobalt/periwinkle */
  morph?: number;
  /** When true, layer fills read from CSS vars (--m-front, --m-mid, --m-back, --m-stroke) for zero-rerender scroll morph */
  useCssVars?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Enables silky CSS easing for discrete state transitions (loader flash) */
  smooth?: boolean;
  innerRef?: React.Ref<HTMLDivElement>;
}

const LAYERS = 15;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
export const lerpColor = (rgbA: [number, number, number], rgbB: [number, number, number], t: number) => {
  const c = clamp(t);
  return `rgb(${Math.round(lerp(rgbA[0], rgbB[0], c))}, ${Math.round(
    lerp(rgbA[1], rgbB[1], c),
  )}, ${Math.round(lerp(rgbA[2], rgbB[2], c))})`;
};

export const Monogram3D: React.FC<Monogram3DProps> = ({
  rotateY = 0,
  rotateX = 0,
  variant = 'silver',
  morph,
  useCssVars = false,
  size = 'md',
  smooth = false,
  innerRef,
}) => {
  const scale = size === 'sm' ? 0.72 : size === 'lg' ? 1.65 : size === 'xl' ? 4.2 : 1.24;
  const m = clamp(morph !== undefined ? morph : variant === 'cobalt' ? 1 : 0);

  const frontFill = useCssVars ? 'var(--m-front, rgb(244, 242, 238))' : lerpColor([244, 242, 238], [132, 146, 255], m);
  const strokeFill = useCssVars ? 'var(--m-stroke, rgb(210, 218, 242))' : lerpColor([210, 218, 242], [190, 204, 255], m);
  const midFill = useCssVars ? 'var(--m-mid, rgb(138, 144, 168))' : lerpColor([138, 144, 168], [52, 66, 240], m);
  const backFill = useCssVars ? 'var(--m-back, rgb(86, 92, 118))' : lerpColor([86, 92, 118], [20, 30, 168], m);

  return (
    <div
      ref={innerRef}
      className="logo-3d"
      data-base-scale={scale}
      style={{
        transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transition: smooth ? 'transform 1.45s cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
      }}
      aria-hidden="true"
    >
      {Array.from({ length: LAYERS }).map((_, idx) => {
        const isFront = idx === LAYERS - 1;
        const isBack = idx === 0;
        const depth = (idx - (LAYERS - 1) / 2) * (size === 'xl' ? 0.95 : 0.9);
        const fill = isFront ? frontFill : isBack ? backFill : midFill;
        return (
          <svg
            key={idx}
            className="logo-3d__layer"
            viewBox="0 0 68 32"
            fill="none"
            style={{
              transform: `translateZ(${depth}px)`,
            }}
          >
            <path
              d="M22 4 3 13v6l19 9v-7L10 16l12-5Z M36 2h6L32 30h-6Z M46 4l19 9v6l-19 9v-7l12-5-12-5Z"
              fill={fill}
              stroke={isFront || isBack ? strokeFill : 'none'}
              strokeWidth={isFront || isBack ? '0.65' : '0'}
              style={smooth ? { transition: 'fill 0.38s ease, stroke 0.38s ease' } : undefined}
            />
          </svg>
        );
      })}
    </div>
  );
};
