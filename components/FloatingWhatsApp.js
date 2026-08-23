import { MessageCircle } from 'lucide-react';
import { C, whatsappUrl } from '@/lib/palette';

export default function FloatingWhatsApp({ settings }) {
  return (
    <a
      href={whatsappUrl(settings, null)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex items-center justify-center rounded-full shadow-lg w-14 h-14"
      style={{ backgroundColor: C.mauve }}
      aria-label="Escribenos por WhatsApp"
    >
      <MessageCircle color="#fff" size={26} />
    </a>
  );
}
