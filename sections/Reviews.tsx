import AnitaRig from '@/components/anita/AnitaRig';
import { ArrowUpRightIcon, StarPath } from '@/components/icons';
import { MAPS_URL } from '@/lib/site';

// Datos de Google Maps (actualízalos aquí cuando cambien).
const RATING = { score: 4.6, total: 54, dist: { 5: 39, 4: 11, 3: 2, 2: 1, 1: 1 } as Record<number, number> };
const TAGS: [string, number][] = [
  ['ambiente', 4],
  ['comida peruana', 4],
  ['comida típica', 3],
  ['sabor', 3],
];
const REVIEWS = [
  {
    featured: true,
    rating: 5,
    text: [
      'Exelente lugar, la mejor comida con un toque mágico del chef que hace una explosión de sabores y sensaciones en el paladar con el sabor a la cocina tradicional en leña, con gran variedad para todos los gustos. El ambiente de lo mejor con buena vista y muy bonita decoración, la verdad no te quieres ir del restaurante. La atención espectacular todos muy amables y muy atentos creando un ambiente cómodo y súper agradable.',
      'SUPER RECOMENDADO. no sé lo pierdan.',
    ],
    initials: 'C',
    author: 'Carlos',
    meta: 'Local Guide · 69 reseñas · Hace 2 años',
  },
  {
    featured: false,
    rating: 5,
    text: ['Excelente muy buena comida y servicio. No conocia el restaurante le falta visibilidad. Es muy bueno y el lugar es bonito'],
    initials: 'AJ',
    author: 'Andres Julian M',
    meta: 'Reseña en Google · Hace 3 semanas',
  },
];

const fmt = (n: number) => n.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Estrellas con relleno parcial (p. ej. 4,6 → 92 %). */
function Stars({ value, size = 18 }: { value: number; size?: number }) {
  const row = Array.from({ length: 5 }, (_, i) => (
    <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={StarPath} />
    </svg>
  ));
  return (
    <span className="st" role="img" aria-label={`${fmt(value)} de 5 estrellas`} style={{ '--v': `${(value / 5) * 100}%` } as React.CSSProperties}>
      <span className="st-bg">{row}</span>
      <span className="st-fg">{row}</span>
    </span>
  );
}

export default function Reviews() {
  const max = Math.max(...Object.values(RATING.dist));

  return (
    <section id="resenas" aria-labelledby="resenas-t" className="sec sec-night">
      <div className="wrap" style={{ gap: 44 }}>
        <div className="rv-head">
          <div className="sec-head" style={{ maxWidth: 620 }}>
            <span className="eyebrow eyebrow-gold">Reseñas de Google</span>
            <h2 id="resenas-t" className="sec-title" style={{ color: '#FBF7EE' }}>
              Lo que dicen quienes ya nos visitaron
            </h2>
            <p className="sec-lead" style={{ color: '#CFC6B6' }}>
              Opiniones reales de nuestros comensales, tal como las publicaron en Google Maps.
            </p>
          </div>
          <div className="rv-sum" data-reveal="">
            <div className="rv-score">
              <b>{fmt(RATING.score)}</b>
              <Stars value={RATING.score} size={22} />
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                {RATING.total} reseñas en Google
              </a>
            </div>
            <ul className="rv-dist" aria-label="Distribución de calificaciones">
              {[5, 4, 3, 2, 1].map((n) => (
                <li key={n}>
                  <span>{n}</span>
                  <span className="bar">
                    <i style={{ width: `${((RATING.dist[n] / max) * 100).toFixed(1)}%` }} />
                  </span>
                  <span className="ct">{RATING.dist[n]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rv-grid">
          {REVIEWS.map((r) => (
            <article key={r.author} className={`rv-card${r.featured ? ' rv-feat' : ''}`}>
              <svg className="rv-q" width="44" height="44" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.5 6C6.5 7 4.5 9.6 4.5 13v5h6v-6h-3c0-2 1-3.4 2.9-4.1zm9 0c-3 1-5 3.6-5 7v5h6v-6h-3c0-2 1-3.4 2.9-4.1z" />
              </svg>
              <div className="rv-top">
                <Stars value={r.rating} />
                {r.featured && <span className="rv-badge">Reseña destacada</span>}
              </div>
              <blockquote>
                {r.text.map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </blockquote>
              <footer>
                <span className="rv-av" aria-hidden="true">
                  {r.initials}
                </span>
                <span>
                  <strong>{r.author}</strong>
                  <small>{r.meta}</small>
                </span>
              </footer>
            </article>
          ))}
          <article className="rv-card rv-cta">
            <div className="rv-mini" aria-hidden="true">
              <AnitaRig anim="feliz" width={125} height={200} />
            </div>
            <h3>¿Ya probaste nuestra cocina?</h3>
            <p>Tu opinión nos ayuda a crecer y a que más viajeros nos encuentren en Pinchote.</p>
            <a className="rv-btn" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Califícanos en Google
            </a>
          </article>
        </div>

        <div className="rv-foot" data-reveal="">
          <span>Lo más mencionado:</span>
          <ul className="rv-tags">
            {TAGS.map(([t, n]) => (
              <li key={t}>
                {t} <b>{n}</b>
              </li>
            ))}
          </ul>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="rv-all">
            Ver todas las reseñas en Google <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
