import React, { useState, useEffect, useRef } from 'react';
import { GALLERY_ITEMS } from '../data/gameData';
import { PixelStarIcon } from './PixelIcons';
import './GallerySection.css';

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const isOpen = lightboxIndex !== null;
  const activeItem = isOpen ? GALLERY_ITEMS[lightboxIndex] : null;

  const openLightbox = (idx, triggerEl) => {
    lastTriggerRef.current = triggerEl || null;
    setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
      lastTriggerRef.current.focus();
    }
  };

  const showPrev = () => {
    setLightboxIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  const showNext = () => {
    setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <section id="gallery" className="section section-parchment">
      <div className="container">
        <div className="section-header">
          <span className="wood-plaque">
            <PixelStarIcon size={15} />
            <span>Gameplay Gallery</span>
          </span>
          <h2 className="section-title">Inside the Meadow</h2>
          <p className="section-lead">
            Preview four vertical gameplay moments showcasing watering, seed planting, twilight
            gatherings, and nursery crafting. Click any frame to inspect it up close.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card wood-panel"
              onClick={(e) => openLightbox(idx, e.currentTarget)}
              aria-label={`Open ${item.title} screenshot (${idx + 1} of ${GALLERY_ITEMS.length})`}
            >
              <div className="gallery-thumb-wrap">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="gallery-thumb"
                  loading="lazy"
                />
                <span className="gallery-zoom-tag font-pixel">Expand</span>
              </div>
              <div className="gallery-card-meta">
                <h3 className="gallery-card-title">{item.title}</h3>
                <p className="gallery-card-caption">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {isOpen && activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="lightbox-dialog wood-panel">
            <div className="lightbox-topbar">
              <span className="lightbox-counter font-pixel" aria-live="polite">
                {lightboxIndex + 1} / {GALLERY_ITEMS.length}
              </span>
              <h3 id="lightbox-title" className="lightbox-title font-pixel">
                {activeItem.title}
              </h3>
              <button
                ref={closeBtnRef}
                type="button"
                className="pixel-btn pixel-btn-secondary lightbox-close-btn"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
              >
                Close ×
              </button>
            </div>

            <div className="lightbox-body">
              <button
                type="button"
                className="pixel-btn pixel-btn-gold lightbox-nav-btn lightbox-prev"
                onClick={showPrev}
                aria-label="Previous screenshot"
              >
                &lt; Prev
              </button>

              <div className="lightbox-image-frame">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="lightbox-image"
                />
              </div>

              <button
                type="button"
                className="pixel-btn pixel-btn-gold lightbox-nav-btn lightbox-next"
                onClick={showNext}
                aria-label="Next screenshot"
              >
                Next &gt;
              </button>
            </div>

            <div className="parchment-box lightbox-caption-bar">
              <p>{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
