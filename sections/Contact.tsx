import AnitaRig from '@/components/anita/AnitaRig';
import { ClockIcon, PhoneIcon, PinIcon } from '@/components/icons';
import { ADDRESS, MAPS_EMBED_URL, MAPS_URL, PHONE_DISPLAY, WAZE_URL, WHATSAPP_NUMBER, waLink } from '@/lib/site';

export default function Contact() {
  return (
    <section id="contacto" className="sec sec-cream">
      <div className="wrap" style={{ gap: 40 }}>
        <h2 className="sec-title">Visítanos</h2>
        <div className="info-grid">
          <article className="info-card">
            <h3>
              <PinIcon size={22} color="#8A6A00" />
              Dirección
            </h3>
            <p>{ADDRESS}</p>
            <div className="row-wrap" style={{ gap: 10 }}>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="pill btn btn-dark">
                Cómo llegar
              </a>
              <a href={WAZE_URL} target="_blank" rel="noopener noreferrer" className="pill btn btn-line-dark">
                Abrir en Waze
              </a>
            </div>
          </article>
          <article className="info-card">
            <h3>
              <PhoneIcon size={22} color="#8A6A00" />
              Teléfono
            </h3>
            <p>{PHONE_DISPLAY}</p>
            <div className="row-wrap" style={{ gap: 10 }}>
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="pill btn btn-dark">
                Llamar
              </a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="pill btn btn-line-dark">
                Escribir por WhatsApp
              </a>
            </div>
          </article>
          <article className="info-card">
            <h3>
              <ClockIcon size={22} color="#8A6A00" />
              Horario
            </h3>
            <p>
              Lunes a domingo
              <br />
              11:30 a. m. – 8:00 p. m.
            </p>
          </article>
        </div>
        <figure className="map-fig">
          <div className="map-anita" aria-hidden="true">
            <span className="say">¡Te esperamos en Pinchote!</span>
            <AnitaRig anim="volar" width={90} height={144} />
          </div>
          <iframe
            src={MAPS_EMBED_URL}
            title="Ubicación de Maíz Tostáo en Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="map-frame"
          />
          <figcaption>
            Km 1 vía San Gil – Pinchote ·{' '}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Abrir en Google Maps
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
