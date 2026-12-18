import Image from 'next/image';
import AnitaMesera from '@/components/anita/AnitaMesera';
import { AntIcon, CornIcon, FireIcon, LeafIcon } from '@/components/BrandIcons';
import { ChatIcon, DownloadIcon } from '@/components/icons';
import { CARTA_PDF, waLink } from '@/lib/site';

type Tag = { label: string; icon?: 'leaf' | 'ant' | 'corn' | 'fire' };
type Dish = { name: string; description: string; image: string; alt: string; origin: Tag; extra: Tag };

// Para cambiar los platos destacados basta con editar esta lista.
const DISHES: Dish[] = [
  {
    name: 'Recomendado de la casa',
    description: 'Medallones de lomo fino en salsa teriyaki con crocantes de tocineta, fetuccini a la huancaína y chips de papa nativa.',
    image: '/img/plato-recomendado.webp',
    alt: 'Medallones de lomo fino en salsa teriyaki con fetuccini a la huancaína',
    origin: { label: 'Peruano', icon: 'leaf' },
    extra: { label: 'Especialidad' },
  },
  {
    name: 'Mute santandereano',
    description: 'Sopa ancestral de los Andes con maíz pelado, carnes seleccionadas, vegetales y guacas. Con arroz, yuca al vapor y arepa santandereana.',
    image: '/img/plato-mute.webp',
    alt: 'Mute santandereano servido en cazuela de barro',
    origin: { label: 'Santandereano', icon: 'ant' },
    extra: { label: 'Fogón de leña', icon: 'fire' },
  },
  {
    name: 'Picada típica',
    description: 'Carne oreada y fresca, ½ pierna pernil, aletilla, chorizos en melado y rellena, con yuca al vapor, papa criolla y arepa santandereana.',
    image: '/img/plato-picada.webp',
    alt: 'Picada típica con carne oreada, chorizo, yuca y arepa',
    origin: { label: 'Santandereano', icon: 'ant' },
    extra: { label: 'Tradicional' },
  },
  {
    name: 'Parrillada de mariscos',
    description: 'Pescado y aros de calamar apanados, brochetas de camarón a la brasa, pulpo en salsa de la casa y cóctel de camarón, con papa criolla y chips de plátano.',
    image: '/img/plato-parrillada.webp',
    alt: 'Parrillada de mariscos con pulpo, calamares apanados y mejillones',
    origin: { label: 'Fusión', icon: 'corn' },
    extra: { label: 'Especialidad' },
  },
];

const ICONS = { leaf: LeafIcon, ant: AntIcon, corn: CornIcon, fire: FireIcon };
const TagIcon = ({ icon }: Tag) => {
  if (!icon) return null;
  const Icon = ICONS[icon];
  return <Icon />;
};

export default function FeaturedDishes() {
  return (
    <section id="menu" className="sec sec-dark">
      <div className="wrap" style={{ gap: 44 }}>
        <div className="sec-head">
          <span className="eyebrow eyebrow-gold">Nuestro menú</span>
          <h2 className="sec-title">Platos destacados</h2>
          <p className="sec-lead">
            Nuestra selección de platos más populares, preparados con los mejores ingredientes y la pasión que nos caracteriza.
          </p>
        </div>
        <div className="ms-wrap">
          <AnitaMesera />
        </div>
        <div className="menu-grid">
          {DISHES.map((d) => (
            <article key={d.name} className="card dish">
              <div className="dish-img">
                <Image src={d.image} alt={d.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 280px" />
              </div>
              <div className="dish-body">
                <div className="dish-tags">
                  <span className="tag tag-gold">
                    <TagIcon {...d.origin} />
                    {d.origin.label}
                  </span>
                  <span className="tag tag-line">
                    <TagIcon {...d.extra} />
                    {d.extra.label}
                  </span>
                </div>
                <h3>{d.name}</h3>
                <p>{d.description}</p>
                <div>
                  <a
                    href={waLink(`¡Hola! Quisiera pedir el ${d.name}. ¿Me dan más información?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pedir ${d.name} por WhatsApp`}
                    className="pill btn btn-cream"
                  >
                    <ChatIcon />
                    Pedir
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <a href={CARTA_PDF} target="_blank" rel="noopener noreferrer" type="application/pdf" aria-label="Ver la carta completa (PDF)" className="pill btn btn-outline-gold btn-lg" style={{ alignSelf: 'center' }} data-reveal="">
          <DownloadIcon />
          Ver la carta completa
        </a>
      </div>
    </section>
  );
}
