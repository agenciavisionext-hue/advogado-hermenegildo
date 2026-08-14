import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Shield } from 'lucide-react';
import { CONTACT_CONFIG, getWhatsAppUrl } from '../config/contact';
import { NAV_LINKS } from '../config/siteData';
import './Header.css';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      {/* Top Notification Bar */}
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <div className="header-topbar-left">
            <Shield size={14} className="text-gold" />
            <span className="oab-info">
              <strong>{CONTACT_CONFIG.lawyerName}</strong> — {CONTACT_CONFIG.oabNumber}
            </span>
          </div>
          <div className="header-topbar-right">
            <span className="location-info">{CONTACT_CONFIG.fullLocation}</span>
            <span className="topbar-divider">•</span>
            <a
              href={`tel:${CONTACT_CONFIG.phoneRaw}`}
              className="phone-link"
            >
              <Phone size={13} />
              <span>{CONTACT_CONFIG.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="header-main">
        <div className="container header-main-inner">
          {/* Logo / Brand */}
          <a href="#inicio" className="brand" onClick={closeMobileMenu}>
            <div className="brand-emblem">
              <span className="emblem-letters">HL</span>
            </div>
            <div className="brand-text">
              <span className="brand-title">{CONTACT_CONFIG.firmName}</span>
              <span className="brand-subtitle">{CONTACT_CONFIG.lawyerName}</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Navegação Principal">
            <ul className="nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="nav-item">
                  <a href={link.href} className="nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Action Button */}
          <div className="header-actions">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp header-cta-btn"
            >
              <Phone size={16} />
              <span>Fale Conosco</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              className="mobile-toggle"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div
        className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />
      <div className={`mobile-menu-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <div className="brand-text">
            <span className="brand-title">{CONTACT_CONFIG.firmName}</span>
            <span className="brand-subtitle">{CONTACT_CONFIG.oabNumber}</span>
          </div>
          <button
            type="button"
            className="mobile-close-btn"
            aria-label="Fechar menu"
            onClick={closeMobileMenu}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mobile-nav" aria-label="Navegação Mobile">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu-footer">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mobile-cta-btn"
            onClick={closeMobileMenu}
          >
            <Phone size={18} />
            <span>Atendimento via WhatsApp</span>
          </a>
          <p className="mobile-address-note">
            {CONTACT_CONFIG.addressLine1}, {CONTACT_CONFIG.fullLocation}
          </p>
        </div>
      </div>
    </header>
  );
};
