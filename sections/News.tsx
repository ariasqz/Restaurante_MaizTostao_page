import Image from 'next/image';
import { ArrowUpRightIcon, CalendarIcon, DownloadIcon } from '@/components/icons';
import { EVENTOS_PDF, INSTAGRAM_URL } from '@/lib/site';

type NewsItem = { title: string; description: string; date: string; image: string; link: string };

// La primera noticia se muestra como destacada. Para publicar una nueva, agrégala arriba.
const NEWS: NewsItem[] = [
  {
    title: 'Día de las Madres',
    description: 'Vive una tarde llena de emociones, buena música y sabores que conquistan el corazón en Maíz Tostáo Restaurante.',
    date: '17 mayo 2026',
    image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1778591536/SaveClip.App_687789371_18075251732644100_7726756098335586152_n_cwfxne.jpg',
    link: 'https://www.instagram.com/p/DYFYzglFv52/',
  },
  {
    title: 'Burguer Fest 2026',
    description: 'Una experiencia que reúne lo mejor de nuestra cocina, identidad y sabor.',
    date: '18 – 26 abril 2026',
    image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1776998408/SaveClip.App_670750891_18077010872280498_5378731961807402164_n_ps6aae.jpg',
    link: 'https://www.instagram.com/reel/DWytw_cjqYC/',
  },
  {
    title: 'Expo Turismo 2025',
    description: 'Un evento especial donde celebramos la fusión de la cocina santandereana y peruana en una experiencia única.',
    date: '31 mayo 2025',
    image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777003455/SaveClip.App_533118353_18190583434316616_6957001046809440780_n_mrgecw.jpg',
    link: 'https://www.instagram.com/reel/DNTCoT7tch1/',
  },
  {
    title: '2 Tierras, Una Mesa',
    description: 'Un evento especial donde celebramos la fusión de la cocina santandereana y peruana en una experiencia única.',
    date: '31 mayo 2025',
    image: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777003572/SaveClip.App_523476142_18041578511644100_2848167722203951464_n_c5wp5y.webp',
    link: 'https://www.instagram.com/p/DMbvyZKMdou/',
  },
];

export default function News() {
  const [featured, ...rest] = NEWS;
  return (
    <section id="noticias" className="sec sec-cream">
      <div className="wrap" style={{ gap: 44 }}>
        <div className="ig-head">
          <div className="sec-head">
            <span className="eyebrow">Novedades</span>
            <h2 className="sec-title">Noticias &amp; Eventos</h2>
            <p className="sec-lead">Lo que se viene y lo que hemos vivido en Maíz Tostáo.</p>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="rv-all news-all" data-reveal="">
            Ver todas las novedades <ArrowUpRightIcon size={16} />
          </a>
        </div>

        <div className="news-grid">
          <article className="news-feat">
            <Image src={featured.image} alt={featured.title} fill sizes="(max-width: 980px) 100vw, 600px" />
            <div className="news-feat-body">
              <div className="news-meta">
                <span className="tag tag-gold">Destacado</span>
                <span>
                  <CalendarIcon size={16} /> {featured.date}
                </span>
              </div>
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <a href={featured.link} target="_blank" rel="noopener noreferrer">
                Ver en Instagram <ArrowUpRightIcon size={16} />
              </a>
            </div>
          </article>
          <div className="news-list">
            {rest.map((n) => (
              <article key={n.title} className="news-item">
                <div className="news-img">
                  <Image src={n.image} alt={n.title} fill sizes="(max-width: 640px) 100vw, 220px" />
                </div>
                <div className="news-body">
                  <span className="news-date">
                    <CalendarIcon size={15} /> {n.date}
                  </span>
                  <h3>{n.title}</h3>
                  <p>{n.description}</p>
                  <a href={n.link} target="_blank" rel="noopener noreferrer">
                    Ver más <ArrowUpRightIcon size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="news-cta" data-reveal="">
          <div>
            <h3>¿Deseas realizar un evento?</h3>
            <p>Opciones especiales para celebraciones, reuniones corporativas y eventos privados.</p>
          </div>
          <a href={EVENTOS_PDF} target="_blank" rel="noopener noreferrer" type="application/pdf" className="pill btn btn-gold btn-lg">
            <DownloadIcon />
            Descargar menú de eventos
          </a>
        </div>
      </div>
    </section>
  );
}
