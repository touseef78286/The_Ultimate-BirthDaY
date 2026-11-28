import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Camera } from 'lucide-react';
import { ExperienceConfig, MemoryItem } from '../config/experience';

interface MemoryGalleryProps {
  config: ExperienceConfig['gallery'];
}

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({ config }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + config.items.length) % config.items.length
    );
  }, [config.items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % config.items.length
    );
  }, [config.items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem: MemoryItem | null =
    selectedIndex !== null ? config.items[selectedIndex] : null;

  return (
    <section
      id="memory-gallery"
      aria-labelledby="gallery-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 11vw, 8.5rem) 0',
        background:
          'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', maxWidth: '660px', marginInline: 'auto', marginBottom: '3.5rem' }}
        >
          <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {config.eyebrow}
          </p>
          <h2 id="gallery-heading" className="editorial-heading" style={{ marginBottom: '1rem' }}>
            {config.heading}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
            {config.subtitle}
          </p>
        </motion.div>

        {/* Asymmetric Polaroid Scrapbook Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'clamp(1.5rem, 3.5vw, 2.5rem)',
            alignItems: 'start',
          }}
        >
          {config.items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.1 }}
              style={{
                marginTop: idx % 2 === 1 ? 'clamp(0rem, 2.5vw, 2.25rem)' : '0',
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View memory: ${item.caption}`}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: '#FFFCF8',
                  padding: '0.95rem 0.95rem 1.45rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(199, 125, 145, 0.22)',
                  boxShadow: 'var(--shadow-card)',
                  transform: `rotate(${item.rotation}deg)`,
                  cursor: 'pointer',
                  transition: 'transform 320ms var(--ease-luxury), box-shadow 320ms var(--ease-luxury)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'rotate(0deg) translateY(-6px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = `rotate(${item.rotation}deg)`;
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio:
                      item.aspect === 'portrait'
                        ? '4 / 5'
                        : item.aspect === 'landscape'
                        ? '4 / 3'
                        : '1 / 1',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    background:
                      'linear-gradient(145deg, #FFF5F5 0%, #F7DDE3 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                  }}
                >
                  {item.src ? (
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        textAlign: 'center',
                        padding: '1.5rem',
                        color: 'var(--deep-berry)',
                      }}
                    >
                      <Camera
                        size={26}
                        strokeWidth={1.3}
                        style={{ marginBottom: '0.6rem', opacity: 0.7 }}
                      />
                      <p
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontStyle: 'italic',
                          fontSize: '1.05rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        Your photograph here
                      </p>
                    </div>
                  )}
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-handwritten)',
                    fontSize: '1.35rem',
                    lineHeight: 1.25,
                    color: 'var(--dark-plum)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {item.caption}
                </p>
                <p
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                  }}
                >
                  {item.dateLabel}
                </p>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              background: 'rgba(57, 35, 47, 0.84)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: 'min(540px, 100%)',
                background: '#FFFCF8',
                padding: '1.25rem 1.25rem 1.75rem',
                borderRadius: '14px',
                boxShadow: '0 32px 70px rgba(0,0,0,0.35)',
              }}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close memory viewer"
                style={{
                  position: 'absolute',
                  top: '0.8rem',
                  right: '0.8rem',
                  zIndex: 5,
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-hairline)',
                  background: 'rgba(255, 252, 248, 0.92)',
                  color: 'var(--dark-plum)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  width: '100%',
                  aspectRatio: '4 / 3',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  background: 'linear-gradient(145deg, #FFF5F5 0%, #F7DDE3 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.15rem',
                }}
              >
                {activeItem.src ? (
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <Camera size={32} strokeWidth={1.3} color="#A94F69" />
                    <p
                      style={{
                        marginTop: '0.75rem',
                        fontFamily: 'var(--font-display)',
                        fontStyle: 'italic',
                        fontSize: '1.25rem',
                        color: 'var(--dark-plum)',
                      }}
                    >
                      Add your photo in src/config/experience.ts
                    </p>
                  </div>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <p
                    style={{
                      fontFamily: 'var(--font-handwritten)',
                      fontSize: '1.55rem',
                      color: 'var(--dark-plum)',
                    }}
                  >
                    {activeItem.caption}
                  </p>
                  <p
                    style={{
                      fontSize: '0.74rem',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {activeItem.dateLabel}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous memory"
                    className="btn-ghost"
                    style={{ padding: '0.5rem', minWidth: '40px' }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next memory"
                    className="btn-ghost"
                    style={{ padding: '0.5rem', minWidth: '40px' }}
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
