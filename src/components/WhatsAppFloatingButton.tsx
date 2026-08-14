import React from 'react';
import { getWhatsAppUrl } from '../config/contact';
import './WhatsAppFloatingButton.css';

export const WhatsAppFloatingButton: React.FC = () => {
  const whatsappUrl = getWhatsAppUrl('Olá, vim pelo site da HL Advocacia e gostaria de informações sobre atendimento.');

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-floating-btn"
      aria-label="Atendimento via WhatsApp com a HL Advocacia"
    >
      <img
        src="https://app.smartarget.online/assets/appsIcons/whatsapp.svg"
        alt="WhatsApp"
        className="whatsapp-floating-img"
        width={40}
        height={40}
      />
    </a>
  );
};
