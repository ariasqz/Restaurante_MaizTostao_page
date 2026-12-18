import { FACEBOOK_URL, INSTAGRAM_URL } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="site-foot-in">
        <span>© {new Date().getFullYear()} Maíz Tostáo Restaurante</span>
        <nav aria-label="Redes sociales" className="site-foot-nav">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </nav>
        <span>Hecho con amor en Pinchote, Santander</span>
      </div>
    </footer>
  );
}
