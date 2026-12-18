'use client';

import { useState } from 'react';
import { useTapAnimation } from './useTapAnimation';

const PHRASES = ['¡Tu plato está listo!', '¿Qué se te antoja hoy?', '¡Recién salido del fogón!'];
const L = (f: string) => `/mascota/mesera-${f}.webp`;

/**
 * Anita de mesera (sección Menú): capas del PNG oficial animadas por CSS.
 * Cambia de frase en cada ciclo; al tocarla "sirve" (bandeja, destello y brillo).
 */
export default function AnitaMesera() {
  const [phrase, setPhrase] = useState(0);
  const [serving, serve] = useTapAnimation(900);
  const img = (cls: string, f: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`ms-ly ${cls}`.trim()} src={L(f)} alt="" loading="lazy" decoding="async" draggable={false} />
  );

  return (
    <button
      type="button"
      className={`ms${serving ? ' go' : ''}`}
      aria-label="Anita Tostáo, de mesera, te presenta el plato: toca para servir"
      onClick={serve}
    >
      <span
        className="say ms-say"
        aria-hidden="true"
        onAnimationIteration={() => setPhrase((n) => (n + 1) % PHRASES.length)}
      >
        {PHRASES[phrase]}
      </span>
      <span className="ms-sh" aria-hidden="true" />
      <span className="ms-fig" aria-hidden="true">
        {img('ms-alas', 'alas')}
        {img('', 'cuerpo')}
        {img('ms-arml', 'brazo-izq')}
        <span className="ms-head">
          {img('ms-al', 'antena-izq')}
          {img('ms-ar', 'antena-der')}
          {img('', 'cabeza')}
        </span>
        <span className="ms-tray">
          {img('', 'brazo-bandeja')}
          <span className="ms-glint" />
          {img('ms-spark', 'brillos')}
        </span>
      </span>
    </button>
  );
}
