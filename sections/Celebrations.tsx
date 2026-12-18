import AnitaFiesta from '@/components/anita/AnitaFiesta';
import { DownloadIcon } from '@/components/icons';
import { EVENTOS_PDF } from '@/lib/site';

export default function Celebrations() {
  return (
    <section id="celebraciones" className="sec sec-sand celebr">
      <div className="wrap" style={{ gap: 44 }}>
        <div className="sec-head">
          <span className="eyebrow">Celebraciones</span>
          <h2 className="sec-title">Celebra con nosotros</h2>
          <p className="sec-lead">
            Reserva tu mesa con decoración para cumpleaños, aniversarios o bautizos. Te confirmamos la disponibilidad por WhatsApp.
          </p>
        </div>
        <div className="celebr-actions">
          <div className="row-wrap" data-reveal="">
            <a href="#reservar" data-reserve="" className="pill btn btn-gold btn-lg">
              Reservar con decoración
            </a>
            <a href={EVENTOS_PDF} target="_blank" rel="noopener noreferrer" type="application/pdf" className="pill btn btn-outline-brown btn-lg">
              <DownloadIcon />
              Menú para eventos (PDF)
            </a>
          </div>
          <AnitaFiesta />
        </div>
      </div>
    </section>
  );
}
