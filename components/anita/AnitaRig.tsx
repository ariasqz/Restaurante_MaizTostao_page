import type { CSSProperties } from 'react';

export type AnitaAnim = 'idle' | 'volar' | 'feliz' | 'salto' | 'curiosa' | 'asomar' | 'fiesta';

type Props = {
  anim: AnitaAnim;
  width: number;
  /** Alto en px; por defecto mantiene la proporción del dibujo (1 : 1.6). */
  height?: number;
  lazy?: boolean;
  className?: string;
  style?: CSSProperties;
};

const SRC = (f: string) => `/mascota/anita-${f}.webp`;

/**
 * Anita Tostáo por capas (alas, cuerpo, cabeza, antenas) animada solo con CSS.
 * Componente de servidor: no envía JavaScript al navegador.
 * Las animaciones viven en app/maiz.css ([data-anim=...]).
 */
export default function AnitaRig({ anim, width, height = Math.round(width * 1.6), lazy = true, className, style }: Props) {
  const img = (cls: string, f: string) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`ly ${cls}`.trim()} src={SRC(f)} alt="" loading={lazy ? 'lazy' : undefined} decoding="async" draggable={false} />
  );
  return (
    <div className={`anita ${className ?? ''}`.trim()} data-anim={anim} aria-hidden="true" style={{ width, height, ...style }}>
      <span className="sh" />
      <div className="rig">
        {img('wl', 'wing-left')}
        {img('wr', 'wing-right')}
        {img('', 'body')}
        <div className="hd">
          {img('aL', 'antenna-left')}
          {img('aR', 'antenna-right')}
          {img('', 'head')}
        </div>
      </div>
    </div>
  );
}
