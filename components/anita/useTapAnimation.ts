'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Activa una animación "de un toque" durante `ms` milisegundos.
 * Ignora toques repetidos mientras corre y respeta prefers-reduced-motion.
 */
export function useTapAnimation(ms: number) {
  const [active, setActive] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const trigger = useCallback(() => {
    if (reducedMotion()) return false;
    setActive((on) => {
      if (on) return on;
      timer.current = setTimeout(() => setActive(false), ms);
      return true;
    });
    return true;
  }, [ms]);

  return [active, trigger] as const;
}

export { reducedMotion };
