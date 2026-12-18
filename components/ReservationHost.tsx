'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import ReservationModal from './ReservationModal';

/**
 * Abre la reserva desde cualquier enlace con `data-reserve` (header, hero, celebraciones,
 * barra móvil...). Usa delegación de eventos para que esas secciones sigan siendo
 * componentes de servidor. Sin JS, los enlaces llevan a #reservar sin romper nada.
 */
export default function ReservationHost() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-reserve]');
      if (!el) return;
      e.preventDefault();
      opener.current = el;
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    opener.current?.focus({ preventScroll: true });
  }, []);

  return open ? <ReservationModal onClose={close} /> : null;
}
