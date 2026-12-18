import Image from 'next/image';
import AnitaSaludo from '@/components/anita/AnitaSaludo';
import { ChevronIcon, ClockIcon, DownloadIcon, PinIcon } from '@/components/icons';
import { CARTA_PDF, HOURS } from '@/lib/site';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <Image
        src="/img/hero-lomo-saltado.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-bg"
      />
      <div aria-hidden="true" className="hero-shade" />
      <div className="hero-in">
        <div className="hero-anita">
          <AnitaSaludo />
        </div>
        <span className="hero-tag">
          <svg className="loop" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E6B800" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ overflow: 'visible' }}>
            <g className="bi-a bi-pop">
              <path d="M6 6c0-1.65 1.3-3 2.95-3h6.1C16.7 3 18 4.35 18 6c0 6.1-2.9 15.25-6 15.25S6 12.1 6 6z" />
              <path d="M9.3 6.1c1.75.9 3.65.9 5.4 0" />
              <path d="M12 11c1.05 0 1.75 1.4 1.75 2.9s-.85 3.6-1.75 3.6-1.75-2.1-1.75-3.6.7-2.9 1.75-2.9z" />
            </g>
          </svg>
          Cocina de autor santandereana y peruana
        </span>
        <h1 className="hero-title">
          Maíz Tostáo
          <br />
          <span>Restaurante</span>
        </h1>
        <p className="hero-quote">“Lo mejor está por servirse”</p>
        <p className="hero-lead">
          Sabores tradicionales santandereanos y peruanos, preparados con pasión en Pinchote, a 1 km de San Gil.
        </p>
        <div className="row-wrap">
          <a href="#reservar" data-reserve="" className="pill btn btn-gold btn-lg">
            Reservar mesa
          </a>
          <a href={CARTA_PDF} target="_blank" rel="noopener noreferrer" type="application/pdf" className="pill btn btn-ghost-light btn-lg" aria-label="Ver la carta (PDF)">
            <DownloadIcon />
            Ver la carta
          </a>
        </div>
        <div className="hero-facts">
          <span>
            <PinIcon color="#E6B800" />
            Km 1 vía San Gil – Pinchote
          </span>
          <span>
            <ClockIcon color="#E6B800" />
            {HOURS}
          </span>
        </div>
      </div>
      <a href="#nosotros" className="cue" aria-label="Bajar a Nosotros">
        <ChevronIcon size={28} />
      </a>
    </section>
  );
}
