import React from 'react';
import { MapPin, Clock, Phone, ExternalLink, Navigation, Compass, Building } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import './LocationSection.css';

export const LocationSection: React.FC = () => {
  return (
    <section id="localizacao" className="section section-darker location-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <MapPin size={14} />
            <span>Localização &amp; Sede Própria</span>
          </div>
          <h2 className="section-title">
            Onde Estamos em Porto Velho
          </h2>
          <p className="section-subtitle">
            Sede física de fácil acesso na Av. Calama, preparada para receber você com total comodidade e discrição.
          </p>
        </div>

        {/* Visual Recognition Cards: Real External Photos */}
        <div className="location-visual-recognition">
          <div className="location-recognition-card">
            <div className="recognition-image-wrapper">
              <img
                src="/images/hl-advocacia/frente-advocacia.webp"
                alt="Fachada oficial e entrada da HL Advocacia na Av. Calama"
                className="recognition-img"
                loading="lazy"
                width={765}
                height={1020}
              />
            </div>
            <div className="recognition-info">
              <Building size={16} className="text-gold" />
              <div>
                <strong>Fachada Institucional</strong>
                <span>Av. Calama, 1996 - São João Bosco</span>
              </div>
            </div>
          </div>

          <div className="location-recognition-card">
            <div className="recognition-image-wrapper">
              <img
                src="/images/hl-advocacia/frente-placa-advocacia.webp"
                alt="Totem de identificação ADVOCACIA na calçada"
                className="recognition-img"
                loading="lazy"
                width={765}
                height={1020}
              />
            </div>
            <div className="recognition-info">
              <Compass size={16} className="text-gold" />
              <div>
                <strong>Totem na Calçada</strong>
                <span>Identificação visual em frente ao escritório</span>
              </div>
            </div>
          </div>
        </div>

        {/* Location Grid: Details & Interactive Map */}
        <div className="location-grid">
          {/* Left Column: Details & Instructions */}
          <div className="location-info-card card-law">
            <h3 className="location-card-title">{CONTACT_CONFIG.firmName}</h3>
            <p className="location-card-lawyer">
              {CONTACT_CONFIG.lawyerName} ({CONTACT_CONFIG.oabNumber})
            </p>

            <div className="location-details-list">
              <div className="location-detail-item">
                <div className="location-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <div>
                  <strong>Endereço Completo</strong>
                  <p>{CONTACT_CONFIG.addressLine1}</p>
                  <p className="text-muted">{CONTACT_CONFIG.fullLocation}</p>
                </div>
              </div>

              <div className="location-detail-item">
                <div className="location-icon-wrapper">
                  <Clock size={20} />
                </div>
                <div>
                  <strong>Horário de Atendimento</strong>
                  <p>{CONTACT_CONFIG.businessHours}</p>
                  <p className="text-muted">Atendimentos presenciais e consultorias sob agendamento</p>
                </div>
              </div>

              <div className="location-detail-item">
                <div className="location-icon-wrapper">
                  <Phone size={20} />
                </div>
                <div>
                  <strong>Contato Telefônico e WhatsApp</strong>
                  <p>{CONTACT_CONFIG.whatsappDisplay}</p>
                  <p className="text-muted">Canal direto para informações e agendamentos</p>
                </div>
              </div>
            </div>

            <div className="location-actions">
              <a
                href={CONTACT_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary location-btn-map"
                id="location-cta-maps"
              >
                <Navigation size={18} />
                <span>Abrir no Google Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="location-map-frame">
            <iframe
              title="Localização da HL Advocacia em Porto Velho - RO"
              src={CONTACT_CONFIG.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="location-iframe"
            />
            <div className="map-badge">
              <MapPin size={16} className="text-gold" />
              <span>Porto Velho • Rondônia</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
