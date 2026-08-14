import React, { useState, useEffect, useCallback } from 'react';
import { Building2, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { OFFICE_GALLERY_ITEMS, GalleryItem } from '../config/siteData';
import './OfficeGallery.css';

export const OfficeGallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const openLightbox = (photo: GalleryItem, index: number) => {
    setSelectedPhoto(photo);
    setCurrentIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setSelectedPhoto(null);
    document.body.style.overflow = '';
  }, []);

  const nextPhoto = useCallback(() => {
    const newIndex = (currentIndex + 1) % OFFICE_GALLERY_ITEMS.length;
    setCurrentIndex(newIndex);
    setSelectedPhoto(OFFICE_GALLERY_ITEMS[newIndex]);
  }, [currentIndex]);

  const prevPhoto = useCallback(() => {
    const newIndex = (currentIndex - 1 + OFFICE_GALLERY_ITEMS.length) % OFFICE_GALLERY_ITEMS.length;
    setCurrentIndex(newIndex);
    setSelectedPhoto(OFFICE_GALLERY_ITEMS[newIndex]);
  }, [currentIndex]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, closeLightbox, nextPhoto, prevPhoto]);

  return (
    <section id="espaco" className="section office-gallery-section" aria-label="Conheça Nosso Escritório">
      <div className="container">
        <div className="section-header text-center">
          <div className="section-tag justify-center">
            <Building2 size={14} />
            <span>Estrutura Física Própria</span>
          </div>
          <h2 className="section-title">
            Conheça Nosso Escritório em Porto Velho
          </h2>
          <p className="section-subtitle">
            Um ambiente seguro, discreto e estruturado para garantir conforto, sigilo profissional e atendimento de excelência aos nossos clientes.
          </p>
        </div>

        {/* 4-Item Responsive Grid with Real Interior Photos */}
        <div className="office-gallery-grid">
          {OFFICE_GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              className={`office-gallery-card card-${index}`}
              onClick={() => openLightbox(item, index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(item, index);
                }
              }}
              aria-label={`Ampliar imagem: ${item.title}`}
            >
              <div className="office-gallery-image-wrapper">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="office-gallery-img"
                  loading="lazy"
                  width={765}
                  height={1020}
                />
                <div className="office-gallery-overlay">
                  <div className="office-gallery-zoom-icon">
                    <ZoomIn size={20} />
                  </div>
                  <span className="office-gallery-view-hint">Clique para ampliar</span>
                </div>
              </div>

              <div className="office-gallery-card-info">
                <h3 className="office-gallery-item-title">{item.title}</h3>
                <p className="office-gallery-item-subtitle">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedPhoto && (
        <div 
          className="lightbox-overlay" 
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
            <button 
              className="lightbox-close-btn" 
              onClick={closeLightbox}
              aria-label="Fechar visualização"
            >
              <X size={24} />
            </button>

            <button 
              className="lightbox-nav-btn lightbox-prev-btn" 
              onClick={prevPhoto}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={28} />
            </button>

            <button 
              className="lightbox-nav-btn lightbox-next-btn" 
              onClick={nextPhoto}
              aria-label="Próxima foto"
            >
              <ChevronRight size={28} />
            </button>

            <div className="lightbox-media-wrapper">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="lightbox-image"
              />
            </div>

            <div className="lightbox-details">
              <h4 className="lightbox-title">{selectedPhoto.title}</h4>
              <p className="lightbox-subtitle">{selectedPhoto.subtitle}</p>
              <span className="lightbox-counter">
                {currentIndex + 1} de {OFFICE_GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
