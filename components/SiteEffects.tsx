'use client';

import { useEffect } from 'react';

// Elementos que aparecen con un leve desplazamiento al entrar en pantalla.
const REVEAL = [
  'section:not(#inicio) h2',
  'section:not(#inicio) h2 ~ p',
  'section:not(#inicio) .eyebrow',
  'section:not(#inicio) article',
  'section:not(#inicio) figure',
  '.vid',
  '[data-reveal]',
].join(',');

/**
 * Mejoras progresivas de toda la página, sin re-renderizar React:
 *  - aparición escalonada de títulos, tarjetas y figuras al hacer scroll;
 *  - pausa las animaciones de Anita mientras está fuera de pantalla (ahorra batería/CPU).
 * Sin JavaScript todo queda visible: las clases solo se agregan aquí.
 */
export default function SiteEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observers: IntersectionObserver[] = [];

    if (!reduce && 'IntersectionObserver' in window) {
      const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
      const set = new Set(els);
      els.forEach((el) => {
        const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => set.has(c as HTMLElement));
        el.style.setProperty('--rd', `${Math.min(sibs.indexOf(el), 5) * 0.09}s`);
        el.classList.add('rv');
      });
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io.unobserve(e.target);
            }
          }),
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      );
      els.forEach((el) => io.observe(el));
      observers.push(io);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.target.toggleAttribute('data-off', !e.isIntersecting)),
        { rootMargin: '80px' },
      );
      // Las Anitas recortadas por su contenedor se observan a través del contenedor.
      const wrapped = '.rv-mini, .party, .map-anita, .rsv';
      Array.from(document.querySelectorAll('.anita'))
        .filter((a) => !a.closest(wrapped))
        .concat(Array.from(document.querySelectorAll('.party, .map-anita, .rv-mini, .anita-wave, .ms')))
        .forEach((el) => io.observe(el));
      observers.push(io);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return null;
}
