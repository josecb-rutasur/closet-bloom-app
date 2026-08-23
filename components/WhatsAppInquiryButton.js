'use client';
import { useEffect, useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { whatsappUrl, C } from '@/lib/palette';
import { openWhatsAppChat, shareProductPhoto } from '@/lib/shareWhatsApp';

export default function WhatsAppInquiryButton({ product, settings, imageUrl, style, disabled, children }) {
  const href = whatsappUrl(settings, product, imageUrl);
  const [shareState, setShareState] = useState('idle'); // idle | sharing | done | unsupported
  const [canShare, setCanShare] = useState(false);

  // Este chequeo depende de "navigator", que no existe en el servidor.
  // Por eso se hace en useEffect (solo corre en el navegador, después de
  // que la página ya cargó) y no directamente al renderizar — si no, el
  // HTML del servidor y el del navegador no coinciden y React tira un
  // error de "hydration".
  useEffect(() => {
    setCanShare(!disabled && typeof navigator !== 'undefined' && !!navigator.share && !!imageUrl);
  }, [disabled, imageUrl]);

  const handleClick = (e) => {
    e.preventDefault();
    if (disabled) return;
    openWhatsAppChat(product, settings, imageUrl);
  };

  const handleSharePhoto = async () => {
    setShareState('sharing');
    const ok = await shareProductPhoto(product, imageUrl);
    setShareState(ok ? 'done' : 'unsupported');
    setTimeout(() => setShareState('idle'), 2000);
  };

  if (disabled) {
    return (
      <div
        aria-disabled="true"
        className="mt-6 w-full flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold cursor-not-allowed select-none"
        style={{ backgroundColor: C.fog, color: C.ink, opacity: 0.7 }}
      >
        {children}
      </div>
    );
  }

  return (
    <div className="mt-6 w-full flex items-center gap-2">
      <a
        href={href}
        onClick={handleClick}
        className="flex-1 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white cursor-pointer"
        style={style}
      >
        {children}
      </a>
      {canShare && (
        <button
          type="button"
          onClick={handleSharePhoto}
          title="Compartir solo la foto (eliges tú a quién enviarla)"
          className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center border"
          style={{ borderColor: C.fog, color: C.green }}
        >
          {shareState === 'done' ? <Check size={17} /> : <Share2 size={16} />}
        </button>
      )}
    </div>
  );
}