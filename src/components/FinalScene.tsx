import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Heart, Sparkles } from 'lucide-react';
import { FloralCorner } from './FloralCorner';
import { ExperienceConfig } from '../config/experience';

interface FinalSceneProps {
  config: ExperienceConfig['finalScene'];
  recipientName: string;
  senderName: string;
  onOneLastThing?: () => void;
  onReplay: () => void;
}

export const FinalScene: React.FC<FinalSceneProps> = ({
  config,
  recipientName,
  senderName,
  onOneLastThing,
  onReplay,
}) => {
  const [showSecretEnding, setShowSecretEnding] = useState(false);

  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const seed = (i * 53 + 17) % 100;
        return {
          id: i,
          left: (i * 3.7 + seed) % 98,
          top: (i * 5.3 + seed * 0.7) % 92,
          size: 1.5 + (seed % 3),
          delay: (seed % 20) * 0.15,
          duration: 2.5 + (seed % 3),
        };
      }),
    []
  );

  const handleOpenSecretEnding = () => {
    if (onOneLastThing) onOneLastThing();
    setShowSecretEnding(true);
  };

  return (
    <>
      <section
        id="final-scene"
        aria-label="Final birthday message"
        style={{
          position: 'relative',
          minHeight: '88svh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(5rem, 10vw, 8rem) 1.5rem',
          background:
            'radial-gradient(circle at 50% 45%, #FFFCF8 0%, #FFF5F5 50%, #FBEAEC 100%)',
          overflow: 'hidden',
          textAlign: 'center',
        }}
      >
        <FloralCorner position="bottom-left" opacity={0.45} size={170} />
        <FloralCorner position="bottom-right" opacity={0.45} size={170} />

        <div className="container" style={{ maxWidth: '760px', position: 'relative', zIndex: 5 }}>
          <motion.blockquote
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="display-title"
            style={{
              fontSize: 'clamp(1.65rem, 3.6vw, 2.9rem)',
              fontStyle: 'italic',
              lineHeight: 1.38,
              color: 'var(--dark-plum)',
              marginBottom: '2.25rem',
            }}
          >
            “{config.quoteLineOne}
            <br />
            {config.quoteLineTwo}
            <br />
            {config.quoteLineThree}”
          </motion.blockquote>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.2 }}
          >
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: 'clamp(1.35rem, 2.8vw, 2.2rem)',
                color: 'var(--deep-berry)',
                marginBottom: '0.4rem',
              }}
            >
              {config.closingLine}{' '}
              <span
                style={{
                  fontFamily: 'var(--font-signature)',
                  fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                }}
              >
                {recipientName}.
              </span>
            </p>

            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.14, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                display: 'inline-flex',
                marginBlock: '1.25rem 1.75rem',
                color: 'var(--deep-berry)',
              }}
            >
              <Heart size={20} fill="#E9AAB9" stroke="#A94F69" strokeWidth={1.5} />
            </motion.div>

            <p
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '2.75rem',
              }}
            >
              Crafted for you by {senderName}
            </p>

            {/* Unexpected Final Surprise Trigger */}
            <div
              style={{
                paddingTop: '1.75rem',
                borderTop: '1px solid var(--border-hairline)',
                maxWidth: '420px',
                marginInline: 'auto',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1.35rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '1rem',
                }}
              >
                {config.beforeYouLeavePrompt}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.85rem',
                }}
              >
                <button
                  type="button"
                  onClick={handleOpenSecretEnding}
                  className="btn-luxury"
                  style={{
                    boxShadow: '0 0 28px rgba(216, 181, 138, 0.45)',
                  }}
                >
                  <Sparkles size={15} strokeWidth={1.6} color="#A94F69" />
                  <span>{config.oneLastThingButton}</span>
                </button>

                <button type="button" onClick={onReplay} className="btn-ghost">
                  <RotateCcw size={14} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
                  <span>{config.replayLabel}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-Screen Dreamy Starry Closing Scene */}
      <AnimatePresence>
        {showSecretEnding && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Final keepsake message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 95,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem 1.5rem',
              textAlign: 'center',
              background:
                'radial-gradient(circle at 50% 35%, #553345 0%, #39232F 55%, #23141C 100%)',
              color: '#FFFCF8',
              overflow: 'hidden',
            }}
          >
            {/* Tiny Twinkling Stars */}
            {stars.map((star) => (
              <motion.span
                key={star.id}
                aria-hidden="true"
                animate={{ opacity: [0.25, 0.95, 0.25] }}
                transition={{
                  duration: star.duration,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  position: 'absolute',
                  top: `${star.top}%`,
                  left: `${star.left}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  borderRadius: '50%',
                  backgroundColor: star.id % 4 === 0 ? '#D8B58A' : '#FFFCF8',
                  boxShadow: '0 0 8px rgba(255, 252, 248, 0.65)',
                  pointerEvents: 'none',
                }}
              />
            ))}

            <div style={{ position: 'relative', zIndex: 5, maxWidth: '680px' }}>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.35 }}
                className="display-title"
                style={{
                  fontSize: 'clamp(1.7rem, 3.8vw, 2.85rem)',
                  fontStyle: 'italic',
                  lineHeight: 1.45,
                  color: '#FFFCF8',
                  marginBottom: '2rem',
                }}
              >
                “{config.secretFinalLineOne}
                <br />
                {config.secretFinalLineTwo}”
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.95 }}
                style={{
                  fontFamily: 'var(--font-signature)',
                  fontSize: 'clamp(2.8rem, 6vw, 4.4rem)',
                  color: '#E9AAB9',
                  marginBottom: '0.6rem',
                }}
              >
                Happy Birthday, {recipientName}.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.82 }}
                transition={{ duration: 0.9, delay: 1.35 }}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontStyle: 'italic',
                  fontSize: '1.25rem',
                  color: '#D8B58A',
                  marginBottom: '2.75rem',
                }}
              >
                {config.secretSignature}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.75 }}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.85rem',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setShowSecretEnding(false);
                    onReplay();
                  }}
                  className="btn-luxury"
                >
                  <RotateCcw size={15} strokeWidth={1.7} />
                  <span>{config.replayLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSecretEnding(false)}
                  className="btn-ghost"
                  style={{ color: '#F7DDE3', borderColor: 'rgba(247,221,227,0.35)' }}
                >
                  Return
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
