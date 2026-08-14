import React from 'react';
import { Shield, MessageCircle, ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppUrl } from '../config/contact';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="hero-section" aria-label="Apresentação Principal">
      <div className="hero-background-glow" aria-hidden="true" />
      
      <div className="container hero-container">
        {/* Left Column: Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <Shield size={14} className="hero-badge-icon" />
            <span>Advocacia &amp; Consultoria Jurídica</span>
          </div>

          <h1 className="hero-title">
            Defesa séria, ética e experiente para os seus{' '}
            <span className="text-gold-gradient">direitos e patrimônio</span>.
          </h1>

          <p className="hero-description">
            Comandado pelo <strong>{CONTACT_CONFIG.lawyerName}</strong> ({CONTACT_CONFIG.oabNumber}), 
            nosso escritório oferece atendimento personalizado, assessoria jurídica preventiva e representação 
            contenciosa dedicada em <strong>Porto Velho e em todo o Estado de Rondônia</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <a
              href={getWhatsAppUrl(CONTACT_CONFIG.whatsappMessages.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hero-btn-whatsapp"
              id="hero-cta-whatsapp"
            >
              <MessageCircle size={20} />
              <span>Falar no WhatsApp</span>
            </a>

            <a
              href="#areas"
              className="btn btn-outline hero-btn-more"
              id="hero-cta-areas"
            >
              <span>Conhecer Atuação</span>
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="hero-trust-bar">
            <div className="trust-item">
              <Award className="trust-icon" size={20} />
              <div>
                <strong>+20 Anos de Atuação</strong>
                <span>Tradição em Rondônia</span>
              </div>
            </div>
            
            <div className="trust-divider" />

            <div className="trust-item">
              <CheckCircle2 className="trust-icon" size={20} />
              <div>
                <strong>Atendimento Direto</strong>
                <span>Pelo Advogado Titular</span>
              </div>
            </div>

            <div className="trust-divider" />

            <div className="trust-item">
              <Shield className="trust-icon" size={20} />
              <div>
                <strong>Inscrição OAB/RO 1497</strong>
                <span>Registro Oficial Regular</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Layered Visual Composition with Real Photos 01 & 02 */}
        <div className="hero-visual">
          <div className="hero-composition">
            {/* Primary Frame: Foto Advogado 01 (Em pé no gabinete) */}
            <div className="hero-main-frame">
              <div className="hero-image-wrapper primary-wrapper">
                <img
                  src="/images/hl-advocacia/foto-advogado-01.webp"
                  alt={`Retrato oficial do advogado ${CONTACT_CONFIG.lawyerName} no gabinete`}
                  className="hero-img-primary"
                  width={765}
                  height={1020}
                  fetchPriority="high"
                />
              </div>
              <div className="hero-main-caption">
                <span className="hero-lawyer-name">{CONTACT_CONFIG.lawyerShortName}</span>
                <span className="hero-lawyer-oab">Advogado Titular — {CONTACT_CONFIG.oabNumber}</span>
              </div>
            </div>

            {/* Secondary Floating Card: Foto Advogado 02 (Sentado na estação de trabalho) */}
            <div className="hero-companion-card">
              <div className="hero-companion-image-wrapper">
                <img
                  src="/images/hl-advocacia/foto-advogado-02.webp"
                  alt={`Dr. Hermenegildo Lucas da Silva no atendimento ao cliente`}
                  className="hero-img-companion"
                  width={765}
                  height={1020}
                  loading="lazy"
                />
              </div>
              <div className="hero-companion-badge">
                <CheckCircle2 size={16} className="text-gold" />
                <span>Atendimento Presencial e Consultoria</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
