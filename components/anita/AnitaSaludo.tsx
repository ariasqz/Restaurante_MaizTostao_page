'use client';

import { useTapAnimation } from './useTapAnimation';

const L = (f: string) => `/mascota/${f}.webp`;

/**
 * Anita saludando (hero). Capas recortadas de un cuadro del video y animadas por CSS:
 * mano, antebrazo, cabeza, antenas y alas. Al tocarla, da un saltito.
 */
export default function AnitaSaludo() {
  const [hop, trigger] = useTapAnimation(900);

  return (
    <button
      type="button"
      className={`anita-wave${hop ? ' hop' : ''}`}
      aria-label="Anita Tostáo, la mascota de Maíz Tostáo, te saluda"
      onClick={trigger}
    >
      <span className="bub" aria-hidden="true">¡Hola, soy Anita Tostáo!</span>
      <span className="aw-sh" aria-hidden="true" />
      <span className="aw-fig" aria-hidden="true">
        <span className="ah-bob">
          {/* eslint-disable @next/next/no-img-element */}
          <img className="aw-w aw-wl" src={L('anita-ala-left')} alt="" />
          <img className="aw-w aw-wr" src={L('anita-ala-right')} alt="" />
          <img className="ah-ly" src={L('saludo-cuerpo')} alt="" decoding="async" />
          <span className="ah-head">
            <img className="ah-ly ah-al" src={L('saludo-antena-izq')} alt="" decoding="async" />
            <img className="ah-ly ah-ar" src={L('saludo-antena-der')} alt="" decoding="async" />
            <img className="ah-ly" src={L('saludo-cabeza')} alt="" decoding="async" />
          </span>
          <span className="ah-arm">
            <img className="ah-ly" src={L('saludo-antebrazo')} alt="" decoding="async" />
            <img className="ah-ly ah-hand" src={L('saludo-mano')} alt="" decoding="async" />
          </span>
          {/* eslint-enable @next/next/no-img-element */}
        </span>
      </span>
    </button>
  );
}
