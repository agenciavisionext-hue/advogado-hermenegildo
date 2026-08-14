import React from 'react';
import { Scale, Users, Shield, FileText, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { PRACTICE_AREAS, PracticeArea } from '../config/siteData';
import { getWhatsAppUrl } from '../config/contact';
import './PracticeAreas.css';

export const PracticeAreas: React.FC = () => {
  const getIcon = (iconName: PracticeArea['icon']) => {
    switch (iconName) {
      case 'scale':
        return <Scale size={28} className="practice-icon" />;
      case 'users':
        return <Users size={28} className="practice-icon" />;
      case 'shield':
        return <Shield size={28} className="practice-icon" />;
      case 'file-text':
        return <FileText size={28} className="practice-icon" />;
      default:
        return <Scale size={28} className="practice-icon" />;
    }
  };

  return (
    <section id="areas" className="section practice-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Scale size={14} />
            <span>Áreas de Atuação</span>
          </div>
          <h2 className="section-title">
            Atuação Jurídica Estratégica e Especializada
          </h2>
          <p className="section-subtitle">
            Prestação de serviços jurídicos com rigor técnico, análise minuciosa e atendimento humanizado em diversas searas do Direito.
          </p>
        </div>

        {/* Practice Cards Grid */}
        <div className="practice-grid">
          {PRACTICE_AREAS.map((area) => (
            <div key={area.id} className="practice-card card-law">
              <div className="practice-card-header">
                <div className="practice-icon-box">
                  {getIcon(area.icon)}
                </div>
                <h3 className="practice-title">{area.title}</h3>
              </div>

              <p className="practice-short-desc">{area.shortDesc}</p>
              <p className="practice-full-desc">{area.fullDesc}</p>

              <div className="practice-items-wrapper">
                <h4 className="practice-items-title">Principais Atuações:</h4>
                <ul className="practice-items-list">
                  {area.items.map((item, idx) => (\n                    <li key={idx}>\n                      <Check size={14} className="practice-check-icon" />\n                      <span>{item}</span>\n                    </li>\n                  ))}
                </ul>
              </div>

              <div className="practice-card-footer">
                <a
                  href={getWhatsAppUrl(`Olá, gostaria de informações sobre atendimento na área de ${area.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="practice-cta-link"
                  aria-label={`Consultar sobre ${area.title} pelo WhatsApp`}
                >
                  <span>Falar sobre esta área</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Practice Bottom CTA Notice */}
        <div className="practice-bottom-notice">
          <div className="practice-notice-card">
            <div className="practice-notice-text">
              <h4>Tem alguma dúvida sobre a sua situação jurídica?</h4>
              <p>O escritório analisa individualmente a viabilidade de cada demanda para indicar a conduta mais adequada.</p>
            </div>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp practice-notice-btn"
            >
              <MessageCircle size={18} />
              <span>Fale com a HL Advocacia</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
