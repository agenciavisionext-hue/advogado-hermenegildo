import React, { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../config/siteData';
import './LightboxModal.css';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}) => {
  const currentItem = items[currentIndex];

  const handlePrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    onNavigate(prevIndex);
  }, [currentIndex, items.length, onNavigate]);

  const handleNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % items.length;
    onNavigate(nextIndex);
  }, [currentIndex, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handlePrev, handleNext, onClose]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      className="lightbox-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de imagem"
    >
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          type="button"
          className="lightbox-btn lightbox-close"
          onClick={onClose}
          aria-label="Fechar visualizador"
        >
          <X size={24} />
        </button>

        {/* Previous Button */}
        <button
          type="button"
          className="lightbox-btn lightbox-prev"
          onClick={handlePrev}
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          className="lightbox-btn lightbox-next"
          onClick={handleNext}
          aria-label="Próxima imagem"
        >
          <ChevronRight size={28} />
        </button>

        {/* Main Image */}
        <div className="lightbox-image-wrapper">
          <img
            src={currentItem.src}
            alt={currentItem.alt}
            className="lightbox-image"
          />
        </div>

        {/* Caption */}
        <div className="lightbox-caption">
          <h3 className="lightbox-title">{currentItem.title}</h3>
          <p className="lightbox-subtitle">{currentItem.subtitle}</p>
          <span className="lightbox-counter">
            {currentIndex + 1} de {items.length}
          </span>
        </div>
      </div>
    </div>
  );
};
