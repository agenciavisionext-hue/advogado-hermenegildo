import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppUrl } from '../config/contact';
import { NAV_LINKS } from '../config/siteData';
import './Header.css';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section
      const sections = NAV_LINKS.map(link => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        {/* Brand / Logo */}
        <a href="#inicio" className="header-brand" onClick={closeMobileMenu}>
          <div className="brand-emblem">
            <span>HL</span>
          </div>
          <div className="brand-text">
            <span className="brand-title">{CONTACT_CONFIG.firmName}</span>
            <span className="brand-lawyer">{CONTACT_CONFIG.lawyerShortName} • {CONTACT_CONFIG.oabNumber}</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="header-nav" aria-label="Navegação Principal">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href} className="nav-item">
                  <a
                    href={link.href}
                    className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Header Action Button */}
        <div className="header-actions">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-header-cta desktop-only-cta"
            aria-label="Falar com o escritório pelo WhatsApp"
          >
            <MessageCircle size={17} />
            <span>Falar com o escritório</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`mobile-drawer ${mobileMenuOpen ? 'mobile-drawer-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-inner">
          <nav className="mobile-nav" aria-label="Navegação Mobile">
            <ul className="mobile-nav-list">
              {NAV_LINKS.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <li key={link.href} className="mobile-nav-item">
                    <a
                      href={link.href}
                      className={`mobile-nav-link ${isActive ? 'mobile-nav-link-active' : ''}`}
                      onClick={closeMobileMenu}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-drawer-footer">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mobile-drawer-btn"
              onClick={closeMobileMenu}
            >
              <MessageCircle size={18} />
              <span>Atendimento via WhatsApp</span>
            </a>
            <div className="mobile-info">
              <p className="mobile-info-item">{CONTACT_CONFIG.lawyerName}</p>
              <p className="mobile-info-sub">{CONTACT_CONFIG.oabNumber} • {CONTACT_CONFIG.city}/{CONTACT_CONFIG.state}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
