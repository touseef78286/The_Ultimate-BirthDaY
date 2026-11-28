import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ExperienceConfig, GardenWish } from '../config/experience';

interface FlowerGardenProps {
  config: ExperienceConfig['garden'];
  onBloomReveal?: () => void;
}

const BloomIllustration: React.FC<{
  type: GardenWish['flowerType'];
  index: number;
  isBloomed: boolean;
}> = ({ type, index, isBloomed }) => {
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Soft Glowing Particles around bloom */}
      {isBloomed && (
        <>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.9, 0.4], scale: [0.5, 1.1, 0.9], y: [-4, -14, -8] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '6px',
              left: '8px',
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#D8B58A',
              boxShadow: '0 0 10px rgba(216,181,138,0.85)',
              pointerEvents: 'none',
            }}
          />
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.85, 0.3], scale: [0.4, 1.05, 0.8], y: [0, -12, -4] }}
            transition={{ duration: 3.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '18px',
              right: '6px',
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: '#E9AAB9',
              boxShadow: '0 0 10px rgba(233,170,185,0.85)',
              pointerEvents: 'none',
            }}
          />
        </>
      )}

      <motion.svg
        aria-hidden="true"
        width="92"
        height="108"
        viewBox="0 0 90 110"
        fill="none"
        initial={{ scale: 0.55, opacity: 0 }}
        whileInView={{ scale: isBloomed ? 1.12 : 0.96, opacity: 1 }}
        animate={{ scale: isBloomed ? 1.12 : 0.96 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{
          duration: 0.9,
          delay: index * 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          transformOrigin: 'bottom center',
          animation: `gentleSway ${4.5 + index * 0.7}s ease-in-out infinite`,
        }}
      >
        {/* Stem & Leaves */}
        <path
          d="M45 104 Q43 76 45 48"
          stroke="#8C9E82"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M44 82 C30 78, 26 66, 36 64 C42 68, 44 76, 44 82 Z"
          fill="#B6C7AD"
          fillOpacity="0.6"
          stroke="#7D9174"
          strokeWidth="1"
        />
        <path
          d="M46 74 C60 70, 64 58, 54 56 C48 60, 46 68, 46 74 Z"
          fill="#B6C7AD"
          fillOpacity="0.55"
          stroke="#7D9174"
          strokeWidth="1"
        />

        {/* Flower Head */}
        {type === 'peony' && (
          <g transform="translate(45, 36)">
            <circle cx="0" cy="0" r="24" fill="#F7DDE3" fillOpacity="0.7" />
            <circle cx="-10" cy="-4" r="14" fill="#E9AAB9" fillOpacity="0.55" stroke="#C77D91" strokeWidth="0.9" />
            <circle cx="10" cy="-4" r="14" fill="#E9AAB9" fillOpacity="0.55" stroke="#C77D91" strokeWidth="0.9" />
            <circle cx="0" cy="-10" r="13" fill="#FBEAEC" fillOpacity="0.85" stroke="#C77D91" strokeWidth="0.9" />
            <circle cx="0" cy="3" r="12" fill="#F7DDE3" fillOpacity="0.85" stroke="#A94F69" strokeWidth="0.9" />
            <circle cx="0" cy="-2" r="5" fill="#D8B58A" fillOpacity="0.8" />
          </g>
        )}

        {type === 'rose' && (
          <g transform="translate(45, 36)">
            <path
              d="M0 -22 C16 -20, 22 -4, 16 10 C8 20, -8 20, -16 10 C-22 -4, -16 -20, 0 -22 Z"
              fill="#E9AAB9"
              fillOpacity="0.65"
              stroke="#A94F69"
              strokeWidth="1"
            />
            <path
              d="M-3 -12 C9 -14, 15 -3, 10 7 C4 14, -7 12, -10 3 C-12 -5, -7 -11, -3 -12 Z"
              fill="#F7DDE3"
              fillOpacity="0.85"
              stroke="#A94F69"
              strokeWidth="0.9"
            />
            <path
              d="M-1 -4 C4 -6, 7 -1, 4 4 C0 7, -5 4, -4 -1 C-4 -3, -2 -4, -1 -4 Z"
              fill="#C77D91"
              fillOpacity="0.7"
            />
          </g>
        )}

        {type === 'blossom' && (
          <g transform="translate(45, 36)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-13"
                rx="8.5"
                ry="13"
                transform={`rotate(${deg})`}
                fill="#F7DDE3"
                fillOpacity="0.85"
                stroke="#C77D91"
                strokeWidth="0.9"
              />
            ))}
            <circle cx="0" cy="0" r="5.5" fill="#D8B58A" />
          </g>
        )}
      </motion.svg>
    </div>
  );
};

export const FlowerGarden: React.FC<FlowerGardenProps> = ({ config, onBloomReveal }) => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleBloom = (id: string) => {
    setRevealedIds((prev) => {
      const nextState = !prev[id];
      if (nextState && onBloomReveal) {
        onBloomReveal();
      }
      return { ...prev, [id]: nextState };
    });
  };

  return (
    <section
      id="flower-garden"
      aria-labelledby="garden-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 11vw, 8.5rem) 0',
        background:
          'radial-gradient(circle at 50% 25%, #FFFCF8 0%, #FFF5F5 60%, #FBEAEC 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Soft Sunlight Wash */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(760px, 95vw)',
          height: '320px',
          background:
            'radial-gradient(ellipse, rgba(216,181,138,0.16) 0%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          style={{
            textAlign: 'center',
            maxWidth: '680px',
            marginInline: 'auto',
            marginBottom: '3.5rem',
          }}
        >
          <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {config.eyebrow}
          </p>
          <h2 id="garden-heading" className="editorial-heading" style={{ marginBottom: '1rem' }}>
            {config.heading}
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Tap each flower to let it bloom and reveal its wish.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {config.wishes.map((item, idx) => {
            const isBloomed = Boolean(revealedIds[item.id]);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: idx * 0.12 }}
              >
                <motion.button
                  type="button"
                  onClick={() => toggleBloom(item.id)}
                  aria-expanded={isBloomed}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.985 }}
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: '2rem 1.75rem 2.25rem',
                    borderRadius: 'var(--radius-lg)',
                    background: isBloomed
                      ? 'rgba(255, 252, 248, 0.92)'
                      : 'var(--surface-glass)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: isBloomed
                      ? '1px solid var(--border-gold)'
                      : '1px solid var(--border-hairline)',
                    boxShadow: isBloomed ? 'var(--shadow-card)' : 'var(--shadow-soft)',
                    cursor: 'pointer',
                    transition: 'background 350ms ease, border-color 350ms ease, box-shadow 350ms ease',
                  }}
                >
                  <BloomIllustration type={item.flowerType} index={idx} isBloomed={isBloomed} />

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.65rem',
                      fontWeight: 500,
                      color: 'var(--deep-berry)',
                      marginTop: '0.75rem',
                      marginBottom: '0.65rem',
                    }}
                  >
                    {item.title}
                  </h3>

                  <AnimatePresence mode="wait">
                    {isBloomed ? (
                      <motion.p
                        key="wish"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          fontSize: '0.98rem',
                          lineHeight: 1.75,
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {item.wish}
                      </motion.p>
                    ) : (
                      <motion.span
                        key="prompt"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.78 }}
                        exit={{ opacity: 0 }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          fontSize: '0.76rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: 'var(--rose-accent)',
                          marginTop: '0.25rem',
                        }}
                      >
                        <Sparkles size={13} />
                        <span>Tap to bloom</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
