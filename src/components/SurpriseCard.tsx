import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ExperienceConfig } from '../config/experience';

interface SurpriseCardProps {
  config: ExperienceConfig['surprise'];
  onReveal: () => void;
}

export const SurpriseCard: React.FC<SurpriseCardProps> = ({ config, onReveal }) => {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    if (revealed) return;
    onReveal();
    setRevealed(true);
  };

  const floatingPetals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        startX: -180 + i * 32,
        endX: -140 + i * 36 + (i % 2 === 0 ? 28 : -24),
        delay: i * 0.08,
        size: 10 + (i % 4) * 3,
      })),
    []
  );

  return (
    <section
      id="surprise-card"
      aria-label="Little surprise"
      style={{
        position: 'relative',
        padding: 'clamp(3.5rem, 8vw, 5.5rem) 1.25rem',
        background: revealed
          ? 'radial-gradient(circle at 50% 50%, #F7DDE3 0%, #39232F 135%)'
          : 'linear-gradient(180deg, #FBEAEC 0%, #FFF5F5 100%)',
        transition: 'background 900ms ease',
        overflow: 'hidden',
      }}
    >
      {/* Floating petals across the screen when revealed */}
      <AnimatePresence>
        {revealed &&
          floatingPetals.map((petal) => (
            <motion.div
              key={petal.id}
              aria-hidden="true"
              initial={{ opacity: 0, x: petal.startX, y: 120, rotate: 0 }}
              animate={{
                opacity: [0, 0.85, 0],
                x: petal.endX,
                y: -160,
                rotate: 220,
              }}
              transition={{ duration: 2.8, delay: petal.delay, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: '55%',
                left: '50%',
                width: `${petal.size}px`,
                height: `${petal.size * 1.35}px`,
                borderRadius: '80% 0 80% 0',
                background: 'linear-gradient(135deg, #FFFCF8 0%, #E9AAB9 100%)',
                pointerEvents: 'none',
              }}
            />
          ))}
      </AnimatePresence>

      <div className="container" style={{ maxWidth: '640px', position: 'relative', zIndex: 4 }}>
        <motion.div
          layout
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            textAlign: 'center',
            padding: revealed ? 'clamp(2.25rem, 5vw, 3.25rem)' : 'clamp(1.75rem, 4vw, 2.5rem)',
            borderRadius: '24px',
            background: 'rgba(255, 252, 248, 0.92)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid var(--border-gold)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div
                key="mystery"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <p
                  className="display-title"
                  style={{
                    fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
                    fontStyle: 'italic',
                    marginBottom: '1.5rem',
                    color: 'var(--dark-plum)',
                  }}
                >
                  {config.prompt}
                </p>
                <button type="button" onClick={handleReveal} className="btn-luxury">
                  <Sparkles size={15} strokeWidth={1.6} color="#A94F69" />
                  <span>{config.buttonLabel}</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="revealed-surprise"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                  {config.revealedHeading}
                </p>
                <p
                  className="display-title"
                  style={{
                    fontSize: 'clamp(1.35rem, 2.6vw, 1.85rem)',
                    fontStyle: 'italic',
                    lineHeight: 1.5,
                    color: 'var(--dark-plum)',
                  }}
                >
                  “{config.revealedMessage}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
