// Página principal (componente de servidor). Las piezas interactivas son componentes
// cliente pequeños; el resto se entrega como HTML sin JavaScript extra.
import Header from '@/sections/Header';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import FeaturedDishes from '@/sections/FeaturedDishes';
import Celebrations from '@/sections/Celebrations';
import News from '@/sections/News';
import Reviews from '@/sections/Reviews';
import Contact from '@/sections/Contact';
import Instagram from '@/sections/Instagram';
import Footer from '@/sections/Footer';
import BackToTop from '@/components/BackToTop';
import MobileBar from '@/components/MobileBar';
import ReservationHost from '@/components/ReservationHost';
import SiteEffects from '@/components/SiteEffects';
import WhatsAppWidget from '@/components/WhatsAppWidget';

// Las publicaciones de Instagram se regeneran como máximo cada hora.
export const revalidate = 3600;

export default function Home() {
  return (
    <div className="site anim-auto">
      <Header />
      <main>
        <Hero />
        <About />
        <FeaturedDishes />
        <Celebrations />
        <News />
        <Reviews />
        <Contact />
        <Instagram />
      </main>
      <Footer />
      <BackToTop />
      <MobileBar />
      <WhatsAppWidget />
      <ReservationHost />
      <SiteEffects />
    </div>
  );
}
