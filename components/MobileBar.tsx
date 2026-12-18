import { CalendarIcon, NavIcon, PhoneIcon } from './icons';
import { MAPS_URL, WHATSAPP_NUMBER } from '@/lib/site';

/**
 * Acciones rápidas fijas en móvil (≤760 px). WhatsApp no se repite aquí:
 * ya está el botón flotante de la esquina inferior derecha.
 */
export default function MobileBar() {
  return (
    <nav className="mbar" aria-label="Acciones rápidas">
      <a href="#reservar" data-reserve="" className="mb-main">
        <CalendarIcon size={20} />
        Reservar
      </a>
      <a href={`tel:+${WHATSAPP_NUMBER}`}>
        <PhoneIcon size={22} color="#5C3A12" />
        Llamar
      </a>
      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
        <NavIcon size={22} color="#5C3A12" />
        Cómo llegar
      </a>
    </nav>
  );
}
