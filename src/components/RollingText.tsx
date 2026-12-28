import React from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
}

export const RollingText: React.FC<RollingTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`rolling-text ${className}`} aria-label={text}>
      {Array.from(text).map((char, i) => {
        const displayChar = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={`${char}-${i}`}
            className="rolling-text__char"
            aria-hidden="true"
            style={{ '--char-delay': `${i * 18}ms` } as React.CSSProperties}
          >
            <span className="rolling-text__char-inner">
              <span className="rolling-text__char-copy">{displayChar}</span>
              <span className="rolling-text__char-copy">{displayChar}</span>
            </span>
          </span>
        );
      })}
    </span>
  );
};

