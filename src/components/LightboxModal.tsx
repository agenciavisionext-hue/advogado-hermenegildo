import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './LightboxModal.css';

export interface LightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxProps> = ({
  isOpen,
  src,
  alt,
  title,
  subtitle,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="lightbox-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        className="lightbox-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Fechar visualização da imagem"
        >
          <X size={24} />
        </button>

        <div className="lightbox-image-wrapper">
          <img
            src={src}
            alt={alt}
            className="lightbox-img"
          />
        </div>

        <div className="lightbox-caption">
          <h3 id="lightbox-title" className="lightbox-title">{title}</h3>
          {subtitle && <p className="lightbox-subtitle">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};
