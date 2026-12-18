'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import AnitaRig from './AnitaRig';
import { reducedMotion, useTapAnimation } from './useTapAnimation';

const COLORS = ['#E6B800', '#F28C28', '#5C3A12', '#2F8F4E', '#E9503F', '#FBF7EE'];
const PIECES = 28;

type Piece = { key: number; style: CSSProperties };

/** Anita celebrando: lanza confeti al aparecer en pantalla y en cada toque. */
export default function AnitaFiesta() {
  const ref = useRef<HTMLDivElement>(null);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [jumping, jump] = useTapAnimation(1250);

  const burst = useCallback(() => {
    if (reducedMotion()) return;
    const seed = Date.now();
    setPieces(
      Array.from({ length: PIECES }, (_, j) => {
        const ang = (j / PIECES) * Math.PI * 2 + Math.random() * 0.4;
        const r = 90 + Math.random() * 110;
        return {
          key: seed + j,
          style: {
            '--c': COLORS[j % COLORS.length],
            '--x': `${Math.cos(ang) * r}px`,
            '--y': `${Math.sin(ang) * r - 60}px`,
            '--r': `${(Math.random() * 720 - 360) | 0}deg`,
            '--d': `${(Math.random() * 0.12).toFixed(2)}s`,
          } as CSSProperties,
        };
      }),
    );
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          burst();
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [burst]);

  const onActivate = () => {
    burst();
    jump();
  };

  return (
    <div
      ref={ref}
      className="party"
      role="button"
      tabIndex={0}
      aria-label="Anita Tostáo celebra contigo: toca para lanzar confeti"
      onClick={onActivate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onActivate();
        }
      }}
    >
      <span className="say" aria-hidden="true">¡Celebremos juntos!</span>
      <span className="confetti" aria-hidden="true">
        {pieces.map((p) => (
          <i key={p.key} style={p.style} />
        ))}
      </span>
      <AnitaRig anim={jumping ? 'salto' : 'fiesta'} width={170} height={272} />
    </div>
  );
}
