import React, { useState } from 'react';
import { Mail, Clock, MapPin, MessageCircle, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppUrl } from '../config/contact';
import './ContactSection.css';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    nome: '',
    telefone: '',
    assunto: 'Direito Cível',
    mensagem: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Prepara mensagem para redirecionar diretamente para o WhatsApp do escritório
    const message = `Olá, meu nome é ${formState.nome}. Gostaria de informações sobre atendimento jurídico na área de ${formState.assunto}.\n\nMensagem: ${formState.mensagem}`;
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setFormSubmitted(true);
  };

  return (
    <section id="contato" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Mail size={14} />
            <span>Atendimento</span>
          </div>
          <h2 className="section-title">
            Entre em Contato
          </h2>
          <p className="section-subtitle">
            Para esclarecimento de dúvidas sobre demandas jurídicas ou agendamento de atendimento com o Dr. Hermenegildo Lucas, utilize nossos canais oficiais.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Contact Info */}
          <div className="contact-info-panel">
            <h3 className="contact-panel-title">Canais Oficiais de Atendimento</h3>
            <p className="contact-panel-desc">
              Nosso atendimento preza pelo acolhimento com discrição, ética e respeito ao sigilo das informações prestadas.
            </p>

            <div className="contact-cards-list">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card-link"
              >
                <div className="contact-card-icon whatsapp-bg">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <span className="contact-card-label">WhatsApp Oficial</span>
                  <strong className="contact-card-val">{CONTACT_CONFIG.whatsappDisplay}</strong>
                  <span className="contact-card-sub">Atendimento rápido em horário comercial</span>
                </div>
              </a>

              <div className="contact-card-static">
                <div className="contact-card-icon">
                  <Clock size={22} />
                </div>
                <div>
                  <span className="contact-card-label">Horário de Atendimento</span>
                  <strong className="contact-card-val">{CONTACT_CONFIG.businessHours}</strong>
                  <span className="contact-card-sub">Atendimento presencial sob agendamento</span>
                </div>
              </div>

              <div className="contact-card-static">
                <div className="contact-card-icon">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="contact-card-label">Localização</span>
                  <strong className="contact-card-val">{CONTACT_CONFIG.fullLocation}</strong>
                  <span className="contact-card-sub">{CONTACT_CONFIG.addressLine1}</span>
                </div>
              </div>

              <div className="contact-card-static">
                <div className="contact-card-icon">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="contact-card-label">E-mail Institucional</span>
                  <strong className="contact-card-val">{CONTACT_CONFIG.email}</strong>
                  <span className="contact-card-sub">Para envio de documentos e expedientes</span>
                </div>
              </div>
            </div>

            <div className="contact-oab-assurance">
              <ShieldCheck size={20} className="text-gold" />
              <span>HL Advocacia • {CONTACT_CONFIG.lawyerName} ({CONTACT_CONFIG.oabNumber})</span>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="contact-form-panel card-law">
            <h3 className="form-title">Envie uma Mensagem</h3>
            <p className="form-desc">
              Preencha os campos abaixo para direcionar sua solicitação diretamente ao WhatsApp do escritório.
            </p>

            {formSubmitted ? (
              <div className="form-success-box">
                <CheckCircle2 size={36} className="text-gold" />
                <h4>Solicitação Encaminhada</h4>
                <p>Você foi direcionado ao nosso canal de atendimento via WhatsApp. Responderemos com brevidade.</p>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setFormSubmitted(false)}
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="nome">Nome Completo</label>
                  <input
                    type="text"
                    id="nome"
                    required
                    placeholder="Seu nome completo"
                    value={formState.nome}
                    onChange={(e) => setFormState({ ...formState, nome: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefone">Telefone / WhatsApp</label>
                  <input
                    type="tel"
                    id="telefone"
                    required
                    placeholder="(69) 99999-9999"
                    value={formState.telefone}
                    onChange={(e) => setFormState({ ...formState, telefone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="assunto">Área Jurídica de Interesse</label>
                  <select
                    id="assunto"
                    value={formState.assunto}
                    onChange={(e) => setFormState({ ...formState, assunto: e.target.value })}
                  >
                    <option value="Direito Cível">Direito Cível</option>
                    <option value="Direito de Família">Direito de Família e Sucessões</option>
                    <option value="Direito Criminal">Direito Criminal</option>
                    <option value="Outras Demandas Jurídicas">Outras Demandas Jurídicas</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="mensagem">Breve Resumo da Demanda</label>
                  <textarea
                    id="mensagem"
                    rows={4}
                    required
                    placeholder="Descreva resumidamente sua dúvida ou necessidade de atendimento..."
                    value={formState.mensagem}
                    onChange={(e) => setFormState({ ...formState, mensagem: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-whatsapp form-submit-btn">
                  <Send size={18} />
                  <span>Enviar pelo WhatsApp</span>
                </button>

                <p className="form-privacy-note">
                  Seus dados são tratados com estrito sigilo profissional e utilizados exclusivamente para o retorno do atendimento.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
