import { whatsappUrl } from './palette';

// Acción PRINCIPAL: abre directo el chat de WhatsApp del número configurado,
// con el mensaje de texto (incluye el link a la foto). Esto SIEMPRE va al
// número correcto — es lo único que garantiza eso.
export function openWhatsAppChat(product, settings, imageUrl) {
  const href = whatsappUrl(settings, product, imageUrl);
  window.open(href, '_blank', 'noopener,noreferrer');
}

// Acción SEPARADA y opcional: comparte la foto en sí usando el "compartir"
// nativo del celular. El usuario elige a dónde enviarla (puede ser WhatsApp
// u otra app) y a qué contacto — eso ya no lo puede controlar este sitio.
// Por eso nunca reemplaza al botón principal, solo es un atajo extra.
export async function shareProductPhoto(product, imageUrl) {
  if (!imageUrl || typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
    return false;
  }
  try {
    const res = await fetch(imageUrl);
    const blob = await res.blob();
    const file = new File([blob], 'prenda.jpg', { type: blob.type || 'image/jpeg' });
    if (!navigator.canShare({ files: [file] })) return false;
    await navigator.share({ files: [file], text: product?.title || '' });
    return true;
  } catch (err) {
    return false;
  }
}