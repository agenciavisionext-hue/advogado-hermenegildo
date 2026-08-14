import React from 'react';
import { Award, ShieldCheck, MapPin, CheckCircle, MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppUrl } from '../config/contact';
import './LawyerProfile.css';

export const LawyerProfile: React.FC = () => {
  return (
    <section id="advogado" className="section section-darker lawyer-section">
      <div className="container">
        <div className="lawyer-grid">
          {/* Left Column: Lawyer Portrait & Badges */}
          <div className="lawyer-visual">
            <div className="lawyer-card-box">
              <div className="lawyer-image-container">
                <img
                  src="/images/hl-advocacia/foto-advogado-04.webp"
                  alt={`Dr. Hermenegildo Lucas da Silva - ${CONTACT_CONFIG.oabNumber}`}
                  className="lawyer-image"
                  loading="lazy"
                  width={720}
                  height={960}
                />
              </div>

              <div className="lawyer-experience-floating">
                <Award size={24} className="text-gold" />
                <div>
                  <strong>+20 Anos de Advocacia</strong>
                  <span>Atuação Sólida em Rondônia</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Professional Profile Content */}
          <div className="lawyer-content">
            <div className="section-tag">
              <ShieldCheck size={14} />
              <span>Advogado Titular</span>
            </div>

            <h2 className="lawyer-name">
              {CONTACT_CONFIG.lawyerName}
            </h2>

            <div className="lawyer-credentials">
              <span className="lawyer-oab-tag">{CONTACT_CONFIG.oabNumber}</span>
              <span className="lawyer-city-tag">
                <MapPin size={14} />
                {CONTACT_CONFIG.fullLocation}
              </span>
            </div>

            <p className="lawyer-lead">
              Com <strong>mais de duas décadas de prática forense ininterrupta</strong>, o Dr. Hermenegildo Lucas consolidou sua reputação jurídica alicerçada no rigor técnico, no compromisso irrevogável com o cliente e na busca diligente pela melhor solução de direito.
            </p>

            <p className="lawyer-bio">
              Sua filosofia de trabalho baseia-se na condução direta e pessoal de cada caso, garantindo que o assistido tenha clareza processual, respostas céleres e uma estratégia jurídica sólida perante todas as instâncias do Poder Judiciário.
            </p>

            <div className="lawyer-commitments">
              <div className="commitment-item">
                <CheckCircle size={18} className="commitment-icon" />
                <span>Atendimento direto e personalizado pelo advogado titular</span>
              </div>
              <div className="commitment-item">
                <CheckCircle size={18} className="commitment-icon" />
                <span>Rigoroso zelo pelo sigilo profissional e pela ética jurídica</span>
              </div>
              <div className="commitment-item">
                <CheckCircle size={18} className="commitment-icon" />
                <span>Avaliação estratégica realista, com transparência desde o primeiro contato</span>
              </div>
              <div className="commitment-item">
                <CheckCircle size={18} className="commitment-icon" />
                <span>Atuação contenciosa e consultiva em todo o Estado de Rondônia e Tribunais Superiores</span>
              </div>
            </div>

            <div className="lawyer-actions">
              <a
                href={getWhatsAppUrl(CONTACT_CONFIG.whatsappMessages.about)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                id="lawyer-cta-whatsapp"
              >
                <MessageCircle size={18} />
                <span>Falar com o Dr. Hermenegildo Lucas</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
