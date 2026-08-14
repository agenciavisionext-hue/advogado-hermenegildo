import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/contact';
import './WhatsAppFloatingButton.css';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-floating-btn"
      aria-label="Conversar com advogado pelo WhatsApp"
      title="Fale diretamente com o Dr. Hermenegildo pelo WhatsApp"
    >
      <div className="whatsapp-pulse-ring" aria-hidden="true" />
      <div className="whatsapp-icon-inner">
        <MessageCircle size={28} className="whatsapp-svg" />
      </div>
      <span className="whatsapp-tooltip">Atendimento Online</span>
    </a>
  );
};
