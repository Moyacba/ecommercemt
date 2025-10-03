import React from 'react';
import { WhatsAppIcon } from './icons';

const WHATSAPP_LINK = 'https://api.whatsapp.com/send?phone=+543512515756&text=Hola%20MODOTECNO!%20Tengo%20una%20consulta%20sobre%20la%20web:';

const FloatingWhatsappButton: React.FC = () => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed z-50 bottom-6 right-6 group shadow-lg rounded-full"
      style={{ textDecoration: 'none' }}
    >
      <span
        className="flex items-center justify-center w-14 h-14 rounded-full shadow-lg bg-[#25D366] transition hover:scale-105 hover:shadow-xl"
        style={{ boxShadow: '0 2px 12px 0 rgba(0,0,0,0.12)' }}
      >
        <WhatsAppIcon width={32} height={32} className="text-white" />
      </span>
    </a>
  );
};

export default FloatingWhatsappButton;
