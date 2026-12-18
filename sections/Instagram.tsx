import AnitaRig from '@/components/anita/AnitaRig';
import { ArrowUpRightIcon, InstagramIcon, PlayIcon } from '@/components/icons';
import { getLatestInstagramPosts } from '@/lib/instagram';
import { INSTAGRAM_URL, INSTAGRAM_USER } from '@/lib/site';

/**
 * Últimas publicaciones de Instagram al final de la página.
 * Cada foto lleva al perfil para que la gente siga la cuenta.
 */
export default async function Instagram() {
  const { posts } = await getLatestInstagramPosts(6);

  return (
    <section id="instagram" aria-labelledby="ig-t" className="sec sec-sand">
      <div className="wrap" style={{ gap: 36 }}>
        <div className="ig-head">
          <div className="sec-head">
            <span className="eyebrow">
              <InstagramIcon size={16} /> @{INSTAGRAM_USER}
            </span>
            <h2 id="ig-t" className="sec-title">
              Síguenos en Instagram
            </h2>
            <p className="sec-lead">Nuestras últimas publicaciones: platos, eventos y lo que pasa en el fogón.</p>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="pill btn btn-ig btn-lg" data-reveal="">
            <InstagramIcon size={20} />
            Ver perfil
            <ArrowUpRightIcon size={16} />
          </a>
        </div>

        <ul className="ig-grid" aria-label="Últimas publicaciones de Instagram">
          {posts.map((p) => (
            <li key={p.id} data-reveal="">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="ig-tile" aria-label={`${p.caption} — ver el perfil @${INSTAGRAM_USER} en Instagram`}>
                {/* Las URLs de Instagram caducan y cambian de dominio: <img> simple, sin optimizador. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                {p.isVideo && (
                  <span className="ig-badge" aria-hidden="true">
                    <PlayIcon size={14} />
                  </span>
                )}
                <span className="ig-over" aria-hidden="true">
                  <InstagramIcon size={26} />
                  Ver perfil
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="ig-foot" data-reveal="">
          <AnitaRig anim="feliz" width={44} height={70} />
          <p>
            Etiquétanos con <b>#MaizTostao</b> y comparte tu visita.
          </p>
        </div>
      </div>
    </section>
  );
}
