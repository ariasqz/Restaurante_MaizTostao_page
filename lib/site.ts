// Datos del negocio en un solo lugar: si cambia el teléfono o la dirección, se edita aquí.
export const SITE_URL = 'https://maiztostao.com.co';
export const WHATSAPP_NUMBER = '573127528524';
export const PHONE_DISPLAY = '+57 312 752 8524';
export const INSTAGRAM_USER = 'maiz_tostao_restaurante';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USER}/`;
export const FACEBOOK_URL = 'https://www.facebook.com/maiztostaorestaurante/';
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Maiz+Tostado+Pinchote+Santander';
export const WAZE_URL = 'https://waze.com/ul?ll=6.5410,-73.1696&navigate=yes';
export const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4056.749480567199!2d-73.16960822490189!3d6.541019593451819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e69c1003b2e7845%3A0xd51aee88fae6a347!2sMaiz%20Tostado!5e1!3m2!1ses-419!2sco!4v1776997784523!5m2!1ses-419!2sco';
export const CARTA_PDF = '/Docs/Carta.pdf';
export const EVENTOS_PDF = '/Docs/MEN%C3%9A%20EVENTOS%202026.pdf';
export const ADDRESS = 'Km 1 vía San Gil – Pinchote, Pinchote, Santander';
export const HOURS = 'Lun a dom · 11:30 a. m. – 8:00 p. m.';

/** Enlace de WhatsApp con mensaje prellenado. */
export const waLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
