import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppUrl } from '../config/contact';
import { NAV_LINKS, PRACTICE_AREAS } from '../config/siteData';
import './Footer.css';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Column 1: Brand & Lawyer Info */}
          <div className="footer-col footer-col-brand">
            <div className="footer-brand">
              <div className="footer-emblem">
                <span>HL</span>
              </div>
              <div>
                <span className="footer-title">{CONTACT_CONFIG.firmName}</span>
                <span className="footer-subtitle">{CONTACT_CONFIG.lawyerName}</span>
              </div>
            </div>

            <div className="footer-oab-badge">
              <ShieldCheck size={16} className="text-gold" />
              <span>Inscrição Profissional: <strong>{CONTACT_CONFIG.oabNumber}</strong></span>
            </div>

            <p className="footer-bio">
              Mais de 20 anos de atuação jurídica pautada pela seriedade, responsabilidade e dedicação individualizada a cada demanda em Porto Velho e no estado de Rondônia.
            </p>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp footer-whatsapp-cta"
            >
              <MessageCircle size={18} />
              <span>Atendimento via WhatsApp</span>
            </a>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col">
            <h3 className="footer-heading">Navegação</h3>
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div className="footer-col">
            <h3 className="footer-heading">Áreas de Atuação</h3>
            <ul className="footer-links">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <a href="#areas">{area.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="footer-col">
            <h3 className="footer-heading">Informações de Contato</h3>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="footer-icon" />
                <span>{CONTACT_CONFIG.addressLine1}, {CONTACT_CONFIG.fullLocation}</span>
              </li>
              <li>
                <Clock size={18} className="footer-icon" />
                <span>{CONTACT_CONFIG.businessHours}</span>
              </li>
              <li>
                <Mail size={18} className="footer-icon" />
                <a href={`mailto:${CONTACT_CONFIG.email}`}>{CONTACT_CONFIG.email}</a>
              </li>
              <li>
                <Phone size={18} className="footer-icon" />
                <span>{CONTACT_CONFIG.whatsappDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-disclaimer">
            <p>
              <strong>Aviso Institucional:</strong> Este site possui caráter estritamente informativo e institucional, em total conformidade com o Código de Ética e Disciplina da OAB e o Provimento nº 205/2021 do Conselho Federal da OAB. Não realizamos consultoria jurídica como promessa de resultado nem captação indevida de clientela.
            </p>
          </div>

          <div className="footer-copyright">
            <p>
              © {currentYear} {CONTACT_CONFIG.firmName} — {CONTACT_CONFIG.lawyerName} ({CONTACT_CONFIG.oabNumber}). Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
