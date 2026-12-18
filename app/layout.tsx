import type { Metadata } from 'next';
import type { Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './maiz.css';
import PageLoader from '@/components/PageLoader';
import { INSTAGRAM_URL, FACEBOOK_URL, SITE_URL, WHATSAPP_NUMBER } from '@/lib/site';

// Fuentes incluidas en el repositorio (app/fonts, licencia OFL): el build no depende
// de descargar nada de Google Fonts, así el despliegue no falla por red.
// Arvo para títulos, Figtree para el texto.
const arvo = localFont({
  src: [
    { path: './fonts/arvo-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/arvo-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/arvo-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-arvo',
  fallback: ['Georgia', 'serif'],
});
const figtree = localFont({
  src: [
    { path: './fonts/figtree-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/figtree-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/figtree-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/figtree-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-figtree',
  fallback: ['Segoe UI', 'system-ui', 'sans-serif'],
});

export const viewport: Viewport = {
  themeColor: '#15110D',
};

// Datos estructurados para Google (ficha local del restaurante).
const restaurantJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Maíz Tostáo Restaurante',
  url: SITE_URL,
  image: `${SITE_URL}/img/hero-lomo-saltado.webp`,
  logo: `${SITE_URL}/img/logo.webp`,
  telephone: `+${WHATSAPP_NUMBER}`,
  servesCuisine: ['Santandereana', 'Peruana', 'Cocina de autor'],
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Km 1 vía San Gil – Pinchote',
    addressLocality: 'Pinchote',
    addressRegion: 'Santander',
    addressCountry: 'CO',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 6.541, longitude: -73.1696 },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '11:30',
      closes: '20:00',
    },
  ],
  menu: `${SITE_URL}/Docs/Carta.pdf`,
  acceptsReservations: true,
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
  description: 'Restaurante de cocina de autor santandereana y peruana en Pinchote, Santander, a 1 km de San Gil.',
};

// Metadatos SEO — equivale al <head> del index.html original
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: 'Maiz Tostao Restaurante | Cocina Santandereana y Peruana',
  description:
    'Restaurante Maiz Tostao en Pinchote, Santander. Fusión de cocina santandereana y peruana con ingredientes frescos y sabores auténticos. ¡Reserva tu mesa!',
  keywords:
    'restaurante santander, cocina santandereana, comida peruana, maiz tostao, pinchote, fusión gastronómica, reservas',
  authors: [{ name: 'Maiz Tostao Restaurante' }],
  openGraph: {
    type: 'website',
    siteName: 'Maiz Tostao Restaurante',
    title: 'Maiz Tostao | Cocina Santandereana y Peruana',
    description:
      'Fusión de sabores auténticos en Pinchote, Santander. Reserva tu mesa o pide a domicilio. ¡Ven y vive la experiencia!',
    images: [
      {
        url: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777004357/lomo-saltado-1_jyuvo1.jpg',
        width: 1200,
        height: 630,
        alt: 'Plato estrella de Maiz Tostao Restaurante',
      },
    ],
    url: 'https://maiztostao.com.co',
    locale: 'es_CO',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maiz Tostao | Cocina Santandereana y Peruana',
    description: 'Fusión de sabores auténticos en Pinchote, Santander. ¡Reserva tu mesa!',
    images: ['https://res.cloudinary.com/dwhbqktyy/image/upload/v1777004357/lomo-saltado-1_jyuvo1.jpg'],
  },
  icons: {
    icon: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777004528/logo_y57zko.png',
    apple: 'https://res.cloudinary.com/dwhbqktyy/image/upload/v1777004528/logo_y57zko.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${arvo.variable} ${figtree.variable}`}>
      <body>
        {/* Loader de página — se oculta vía JS en entry-client, con noscript queda oculto */}
        <noscript>
          <style>{`#page-loader { display: none !important; }`}</style>
        </noscript>
        <div id="page-loader">
          <div className="loader-content">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://res.cloudinary.com/dwhbqktyy/image/upload/v1777004528/logo_y57zko.png"
              alt="Maíz Tostao"
              className="loader-logo"
            />
            <div className="loader-bar">
              <div className="loader-fill" />
            </div>
          </div>
        </div>

        <PageLoader />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      </body>
    </html>
  );
}
