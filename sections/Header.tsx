'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { CalendarIcon } from '@/components/icons';

const NAV = [
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#menu', label: 'Menú' },
  { href: '#celebraciones', label: 'Celebraciones' },
  { href: '#noticias', label: 'Noticias' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#contacto', label: 'Contacto' },
];

/**
 * Barra superior: transparente sobre el hero y blanca al bajar.
 * Marca la sección visible en el menú. En móvil se ocultan el menú y el botón;
 * la reserva queda en el inicio y en Celebraciones, y WhatsApp en el botón flotante.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector<HTMLElement>(n.href)).filter(Boolean) as HTMLElement[];
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      let current: string | null = null;
      for (const s of sections) if (s.getBoundingClientRect().top < 120) current = `#${s.id}`;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`hdr${scrolled ? ' scrolled' : ''}`}>
      <div className="hdr-in">
        <a href="#inicio" className="hdr-brand">
          <Image src="/img/logo.webp" alt="Logo de Maíz Tostáo" width={48} height={48} priority className="hdr-logo" />
          <span className="hdr-name">
            <span className="hdr-title">Maíz Tostáo</span>
            <span className="hdr-sub">Restaurante</span>
          </span>
        </a>
        <nav aria-label="Principal" className="hdr-nav">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={active === n.href ? 'on' : undefined} aria-current={active === n.href ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#reservar" data-reserve="" className="pill btn hdr-cta btn-gold">
          <CalendarIcon size={18} />
          Reservar mesa
        </a>
      </div>
    </header>
  );
}
