'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import AnitaRig from './anita/AnitaRig';
import { ChevronIcon } from './icons';

/** Botón "volver arriba": aparece al bajar y Anita te lleva volando hasta el inicio. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const [flight, setFlight] = useState<{ left: number; top: number; key: number } | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const fly = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = fly.current;
    if (!flight || !el) return;
    const anim = el.animate(
      [
        { translate: '0 0', opacity: 1 },
        { translate: `-20px ${-flight.top - 30}px`, opacity: 1, offset: 0.8 },
        { translate: `-30px ${-flight.top - 130}px`, opacity: 0 },
      ],
      { duration: 1100, easing: 'cubic-bezier(.4,0,.2,1)' },
    );
    anim.finished.catch(() => {}).finally(() => setFlight(null));
    return () => anim.cancel();
  }, [flight]);

  const onClick = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    const r = btn.current?.getBoundingClientRect();
    if (!reduce && r) setFlight({ left: r.left - 8, top: r.top - 70, key: Date.now() });
  };

  return (
    <>
      <button ref={btn} type="button" className={`top${show ? ' show' : ''}`} aria-label="Volver arriba" onClick={onClick}>
        <ChevronIcon dir="up" size={22} strokeWidth={2.2} />
      </button>
      {flight &&
        createPortal(
          <div ref={fly} key={flight.key} className="fly-up" style={{ left: flight.left, top: flight.top }}>
            <AnitaRig anim="volar" width={50} height={80} lazy={false} />
          </div>,
          document.body,
        )}
    </>
  );
}
