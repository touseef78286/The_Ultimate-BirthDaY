import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ExperienceConfig } from '../config/experience';
import { FloralCorner } from './FloralCorner';

interface GiftRevealProps {
  config: ExperienceConfig['gift'];
  onOpenSound: () => void;
  onComplete: () => void;
}

export const GiftReveal: React.FC<GiftRevealProps> = ({
  config,
  onOpenSound,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'opened'>('closed');

  const handleOpen = () => {
    if (phase !== 'closed') return;
    onOpenSound();
    setPhase('opening');
    // Short cinematic pause after ribbon & lid animate
    window.setTimeout(() => {
      setPhase('opened');
    }, 1150);
  };

  const isOpened = phase === 'opening' || phase === 'opened';

  // Bursting gold particles & rose petals on gift open
  const burstItems = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = -Math.PI * 0.85 + (i / 17) * Math.PI * 0.7;
        const dist = 85 + (i % 4) * 32;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 20,
          rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 18),
          isPetal: i % 2 === 1,
          delay: (i % 5) * 0.06,
        };
      }),
    []
  );

  return (
    <section
      aria-label="Interactive gift reveal"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(2rem, 6vw, 4rem) 1.5rem',
        background:
          'radial-gradient(circle at 50% 45%, #FFFCF8 0%, #FFF5F5 52%, #FBEAEC 100%)',
        overflow: 'hidden',
      }}
    >
      <FloralCorner position="top-left" opacity={0.38} size={150} />
      <FloralCorner position="bottom-right" opacity={0.38} size={150} />

      {/* Gentle Ambient Lighting */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: isOpened ? [1, 1.25, 1.1] : [1, 1.06, 1],
          opacity: isOpened ? 0.85 : 0.55,
        }}
        transition={{
          duration: isOpened ? 1.4 : 4.5,
          repeat: isOpened ? 0 : Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          width: 'min(520px, 85vw)',
          height: 'min(520px, 85vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(247,221,227,0.6) 0%, rgba(216,181,138,0.16) 45%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: '640px',
          width: '100%',
          textAlign: 'center',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="eyebrow"
          style={{ marginBottom: '0.85rem' }}
        >
          {config.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="editorial-heading"
          style={{
            fontSize: 'clamp(1.8rem, 3.8vw, 3rem)',
            marginBottom: '2.75rem',
          }}
        >
          {config.heading}
        </motion.h2>

        {/* 3D-Inspired Luxury Gift Box with subtle floating motion */}
        <motion.div
          animate={
            phase === 'closed'
              ? { y: [0, -7, 0], rotateX: [0, 1.5, 0], rotateY: [-1.5, 1.5, -1.5] }
              : { y: 0, rotateX: 0, rotateY: 0 }
          }
          transition={
            phase === 'closed'
              ? { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.5 }
          }
          style={{
            position: 'relative',
            width: 'min(240px, 66vw)',
            height: '220px',
            marginInline: 'auto',
            marginBottom: '2.5rem',
            perspective: '900px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Emerging Glowing Particles & Rose Petals */}
          <AnimatePresence>
            {isOpened &&
              burstItems.map((item) => (
                <motion.div
                  key={item.id}
                  aria-hidden="true"
                  initial={{ opacity: 0, x: 0, y: 20, scale: 0.3, rotate: 0 }}
                  animate={{
                    opacity: [0, 0.95, 0],
                    x: item.x,
                    y: item.y,
                    scale: [0.4, 1.15, 0.75],
                    rotate: item.rotate,
                  }}
                  transition={{
                    duration: 1.9,
                    delay: 0.15 + item.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    position: 'absolute',
                    top: '36%',
                    left: '50%',
                    width: item.isPetal ? '13px' : '9px',
                    height: item.isPetal ? '17px' : '9px',
                    borderRadius: item.isPetal ? '80% 0 80% 0' : '50%',
                    background: item.isPetal
                      ? 'linear-gradient(135deg, #F7DDE3 0%, #E9AAB9 100%)'
                      : 'radial-gradient(circle, #D8B58A 0%, rgba(216,181,138,0) 75%)',
                    boxShadow: item.isPetal
                      ? '0 4px 10px rgba(169, 79, 105, 0.15)'
                      : '0 0 14px rgba(216, 181, 138, 0.85)',
                    pointerEvents: 'none',
                  }}
                />
              ))}
          </AnimatePresence>

          {/* Soft Contact Shadow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '2px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '82%',
              height: '22px',
              borderRadius: '50%',
              background:
                'radial-gradient(ellipse, rgba(57,35,47,0.18) 0%, rgba(57,35,47,0) 72%)',
            }}
          />

          {/* Interactive Box Button */}
          <button
            type="button"
            onClick={handleOpen}
            aria-label={phase === 'closed' ? 'Open your birthday gift' : 'Gift opened'}
            disabled={phase !== 'closed'}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              background: 'transparent',
              border: 'none',
              cursor: phase === 'closed' ? 'pointer' : 'default',
              padding: 0,
            }}
          >
            {/* Box Base */}
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '10%',
                width: '80%',
                height: '130px',
                borderRadius: '10px',
                background:
                  'linear-gradient(145deg, #F7DDE3 0%, #E9AAB9 65%, #DF98AA 100%)',
                boxShadow:
                  'inset 0 2px 6px rgba(255,252,248,0.6), 0 18px 34px -14px rgba(57,35,47,0.22)',
                overflow: 'hidden',
              }}
            >
              {/* Vertical Satin Ribbon */}
              <motion.div
                animate={isOpened ? { scaleY: 0.9, opacity: 0.55 } : { scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.55 }}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '28px',
                  background:
                    'linear-gradient(90deg, #C9A070 0%, #E9CFA8 48%, #C9A070 100%)',
                  boxShadow: '0 0 10px rgba(57,35,47,0.1)',
                }}
              />
              {/* Inner Glow when lid opens */}
              <motion.div
                animate={{ opacity: isOpened ? 0.92 : 0 }}
                transition={{ duration: 0.65 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(255,252,248,0.95) 0%, transparent 68%)',
                }}
              />
            </div>

            {/* Box Lid + Bow */}
            <motion.div
              animate={
                isOpened
                  ? { y: -48, rotateX: 56, rotateZ: -9, opacity: 0.9 }
                  : { y: 0, rotateX: 0, rotateZ: 0, opacity: 1 }
              }
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                top: '44px',
                left: '6%',
                width: '88%',
                height: '36px',
                transformOrigin: 'top center',
                borderRadius: '8px',
                background:
                  'linear-gradient(145deg, #FBEAEC 0%, #F7DDE3 55%, #E9AAB9 100%)',
                boxShadow:
                  '0 10px 20px -8px rgba(57,35,47,0.22), inset 0 1px 4px rgba(255,252,248,0.85)',
              }}
            >
              {/* Lid Horizontal Ribbon */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '28px',
                  background:
                    'linear-gradient(90deg, #C9A070 0%, #E9CFA8 48%, #C9A070 100%)',
                }}
              />

              {/* Sculpted Rose-Gold Bow (animates untying first) */}
              <motion.svg
                aria-hidden="true"
                width="96"
                height="48"
                viewBox="0 0 96 48"
                fill="none"
                animate={
                  isOpened
                    ? { scale: 1.15, y: -14, opacity: 0 }
                    : { scale: 1, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  top: '-34px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
              >
                <path
                  d="M48 34 C30 34, 14 26, 16 14 C18 4, 34 8, 48 28 Z"
                  fill="url(#bowGold)"
                  stroke="#B88B58"
                  strokeWidth="1"
                />
                <path
                  d="M48 34 C66 34, 82 26, 80 14 C78 4, 62 8, 48 28 Z"
                  fill="url(#bowGold)"
                  stroke="#B88B58"
                  strokeWidth="1"
                />
                <circle
                  cx="48"
                  cy="31"
                  r="6.5"
                  fill="#E9CFA8"
                  stroke="#B88B58"
                  strokeWidth="1"
                />
                <defs>
                  <linearGradient id="bowGold" x1="16" y1="8" x2="80" y2="34" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#E9CFA8" />
                    <stop offset="0.5" stopColor="#D8B58A" />
                    <stop offset="1" stopColor="#C19462" />
                  </linearGradient>
                </defs>
              </motion.svg>
            </motion.div>
          </button>
        </motion.div>

        {/* Action or Revealed Message */}
        <AnimatePresence mode="wait">
          {phase !== 'opened' ? (
            <motion.div
              key="cta"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <button
                type="button"
                onClick={handleOpen}
                className="btn-luxury"
                disabled={phase !== 'closed'}
              >
                <Sparkles size={15} strokeWidth={1.6} color="#A94F69" />
                <span>{config.ctaLabel}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '1.9rem 2.1rem',
                borderRadius: '22px',
                background: 'var(--surface-glass-strong)',
                border: '1px solid var(--border-gold)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <p
                className="display-title"
                style={{
                  fontSize: 'clamp(1.4rem, 2.7vw, 2rem)',
                  fontStyle: 'italic',
                  color: 'var(--dark-plum)',
                  marginBottom: '1.5rem',
                }}
              >
                “{config.revealedMessage}”
              </p>
              <button type="button" onClick={onComplete} className="btn-luxury">
                <span>{config.continueLabel}</span>
                <ArrowRight size={15} strokeWidth={1.7} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
