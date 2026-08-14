import React from 'react';
import { Compass, Scale, CheckCircle2 } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import './About.css';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="section section-darker about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Visual Composition with Real Physical Building */}
          <div className="about-visuals">
            <div className="about-img-main-wrapper">
              <img
                src="/images/hl-advocacia/frente-advocacia.webp"
                alt="Fachada oficial da HL Advocacia na Av. Calama em Porto Velho"
                className="about-img-main"
                loading="lazy"
                width={765}
                height={1020}
              />
              <div className="about-experience-tag">
                <span className="about-tag-years">+20</span>
                <span className="about-tag-text">Anos de Atuação Dedicada</span>
              </div>
            </div>

            <div className="about-img-secondary-wrapper">
              <img
                src="/images/hl-advocacia/sala-escritorio.webp"
                alt="Gabinete de atendimento e biblioteca da HL Advocacia"
                className="about-img-secondary"
                loading="lazy"
                width={765}
                height={1020}
              />
            </div>
          </div>

          {/* Right Column: Institutional Content */}
          <div className="about-content">
            <div className="section-tag">
              <Compass size={14} />
              <span>O Escritório</span>
            </div>

            <h2 className="section-title">
              Tradição, compromisso ético e proximidade com o assistido.
            </h2>

            <p className="about-lead">
              A <strong>{CONTACT_CONFIG.firmName}</strong> é uma sociedade de advocacia estabelecida em Porto Velho/RO, estruturada para oferecer orientação clara, acompanhamento diligente e consultoria estratégica em diversas frentes do direito.
            </p>

            <p className="about-text">
              Com sede própria na Avenida Calama, o escritório alia sólida experiência forense a um padrão de atendimento personalizado, onde cada causa é examinada minuciosamente para encontrar as soluções jurídicas mais adequadas e seguras.
            </p>

            <div className="about-pillars">
              <div className="pillar-item">
                <CheckCircle2 size={20} className="pillar-icon" />
                <div>
                  <h4>Análise Técnica Criteriosa</h4>
                  <p>Estudo aprofundado dos aspectos fáticos e da jurisprudência recente antes de qualquer medida.</p>
                </div>
              </div>

              <div className="pillar-item">
                <CheckCircle2 size={20} className="pillar-icon" />
                <div>
                  <h4>Sigilo e Discrição Absolutos</h4>
                  <p>Rigoroso respeito à confidencialidade das informações e dados de cada cliente.</p>
                </div>
              </div>

              <div className="pillar-item">
                <CheckCircle2 size={20} className="pillar-icon" />
                <div>
                  <h4>Transparência nas Orientações</h4>
                  <p>Comunicação direta, honesta e realista sobre os riscos, custos e possibilidades processuais.</p>
                </div>
              </div>
            </div>

            <div className="about-footer-info">
              <div className="about-location-badge">
                <Scale size={16} className="text-gold" />
                <span>Atuação em primeira e segunda instâncias e perante os Tribunais Superiores (STJ e STF).</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
