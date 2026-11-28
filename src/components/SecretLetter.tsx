import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExperienceConfig } from '../config/experience';

interface SecretLetterProps {
  config: ExperienceConfig['letter'];
  senderName: string;
  onBreakSeal: () => void;
}

export const SecretLetter: React.FC<SecretLetterProps> = ({
  config,
  senderName,
  onBreakSeal,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    onBreakSeal();
    setIsOpen(true);
  };

  return (
    <section
      id="secret-letter"
      aria-labelledby="letter-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 11vw, 8.5rem) 0',
        background:
          'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
      }}
    >
      <div className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          style={{ marginBottom: '2.75rem' }}
        >
          <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {config.eyebrow}
          </p>
          <h2 id="letter-heading" className="editorial-heading">
            {config.heading}
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope-closed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.55 }}
              style={{ maxWidth: '420px', marginInline: 'auto' }}
            >
              <button
                type="button"
                onClick={handleOpen}
                aria-label={config.tapPrompt}
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1.48 / 1',
                  borderRadius: '14px',
                  border: '1px solid rgba(199, 125, 145, 0.35)',
                  background:
                    'linear-gradient(145deg, #FFFCF8 0%, #F7DDE3 100%)',
                  boxShadow: 'var(--shadow-card)',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 270"
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                  }}
                >
                  <path
                    d="M0 0 L200 148 L400 0"
                    fill="rgba(255, 252, 248, 0.65)"
                    stroke="rgba(199, 125, 145, 0.35)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M0 270 L155 140 M400 270 L245 140"
                    stroke="rgba(199, 125, 145, 0.25)"
                    strokeWidth="1.2"
                  />
                </svg>

                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  style={{
                    position: 'relative',
                    zIndex: 4,
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    background:
                      'radial-gradient(circle at 35% 30%, #C77D91 0%, #A94F69 65%, #7D3349 100%)',
                    boxShadow:
                      '0 10px 24px rgba(57, 35, 47, 0.28), inset 0 2px 5px rgba(255, 252, 248, 0.35)',
                    border: '2px solid rgba(216, 181, 138, 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-signature)',
                    fontSize: '2.1rem',
                    color: '#FFFCF8',
                  }}
                >
                  {config.monogram}
                </motion.div>
              </button>

              <p
                style={{
                  marginTop: '1.15rem',
                  fontSize: '0.78rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--deep-berry)',
                }}
              >
                {config.tapPrompt}
              </p>
            </motion.div>
          ) : (
            <motion.article
              key="letter-opened"
              initial={{ opacity: 0, y: 30, rotateX: -24, scaleY: 0.84 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scaleY: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                textAlign: 'left',
                padding: 'clamp(2rem, 5vw, 3.75rem)',
                borderRadius: '18px',
                background: '#FFFCF8',
                border: '1px solid var(--border-gold)',
                boxShadow:
                  '0 28px 65px -20px rgba(57, 35, 47, 0.2), 0 6px 20px -4px rgba(169, 79, 105, 0.08)',
                position: 'relative',
              }}
            >
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25 }}
                style={{
                  fontFamily: 'var(--font-handwritten)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                  color: 'var(--deep-berry)',
                  marginBottom: '1.25rem',
                }}
              >
                {config.greeting}
              </motion.p>

              <div style={{ display: 'grid', gap: '1.15rem', marginBottom: '2rem' }}>
                {config.paragraphs.map((p, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, delay: 0.45 + idx * 0.22 }}
                    style={{
                      fontFamily: 'var(--font-handwritten)',
                      fontSize: 'clamp(1.32rem, 2.1vw, 1.58rem)',
                      lineHeight: 1.6,
                      color: 'var(--dark-plum)',
                    }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.75, delay: 1.15 }}
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  paddingTop: '1.25rem',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-handwritten)',
                    fontSize: '1.45rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {config.closing}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-signature)',
                    fontSize: '2.5rem',
                    color: 'var(--deep-berry)',
                    marginTop: '0.2rem',
                  }}
                >
                  {senderName}
                </p>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
