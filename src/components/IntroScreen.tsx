import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { FloralCorner } from './FloralCorner';
import { ExperienceConfig } from '../config/experience';

interface IntroScreenProps {
  config: ExperienceConfig['intro'];
  onEnter: () => void;
  onSkip: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  config,
  onEnter,
  onSkip,
}) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = () => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(() => {
      onEnter();
    }, 950);
  };

  return (
    <motion.section
      aria-label="Cinematic introduction"
      initial={{ opacity: 0 }}
      animate={
        isExiting
          ? { opacity: 0, scale: 1.07 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'relative',
        minHeight: '100svh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(2rem, 6vw, 4rem)',
        background:
          'radial-gradient(circle at 50% 42%, #FFFCF8 0%, #FFF5F5 48%, #FBEAEC 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Delicate Floral Corners */}
      <FloralCorner position="top-left" opacity={0.5} size={170} />
      <FloralCorner position="top-right" opacity={0.45} size={150} />
      <FloralCorner position="bottom-left" opacity={0.45} size={150} />
      <FloralCorner position="bottom-right" opacity={0.5} size={170} />

      {/* Soft Radial Glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 'min(540px, 85vw)',
          height: 'min(540px, 85vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(247,221,227,0.45) 0%, rgba(255,245,245,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Skip Button */}
      <button
        type="button"
        onClick={onSkip}
        className="btn-ghost"
        style={{
          position: 'absolute',
          top: 'clamp(1rem, 3vw, 1.75rem)',
          right: 'clamp(1rem, 3vw, 2rem)',
          zIndex: 10,
        }}
      >
        {config.skipLabel}
      </button>

      {/* Center Narrative */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: '720px',
          textAlign: 'center',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="display-title"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 3.2rem)',
            fontStyle: 'italic',
            color: 'var(--text-secondary)',
            marginBottom: '0.65rem',
          }}
        >
          {config.lineOne}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="display-title"
          style={{
            fontSize: 'clamp(2.2rem, 5.2vw, 4.25rem)',
            color: 'var(--dark-plum)',
            marginBottom: '2.5rem',
          }}
        >
          {config.lineTwo}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <button type="button" onClick={handleEnter} className="btn-luxury">
            <Sparkles size={15} strokeWidth={1.6} color="#A94F69" />
            <span>{config.ctaLabel}</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
};
