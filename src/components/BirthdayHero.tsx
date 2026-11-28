import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FloralCorner } from './FloralCorner';
import { ExperienceConfig } from '../config/experience';

interface BirthdayHeroProps {
  config: ExperienceConfig['hero'];
  recipientName: string;
  birthdayDate: string;
}

export const BirthdayHero: React.FC<BirthdayHeroProps> = ({
  config,
  recipientName,
  birthdayDate,
}) => {
  // Restrained celebratory gold & blush confetti motes
  const confetti = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const radius = 130 + (i % 3) * 60;
        return {
          id: i,
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius * 0.72,
          color: i % 3 === 0 ? '#D8B58A' : i % 2 === 0 ? '#E9AAB9' : '#C77D91',
          size: 5 + (i % 4),
          delay: 1.15 + (i % 5) * 0.08,
        };
      }),
    []
  );

  const nameLetters = useMemo(() => recipientName.toUpperCase().split(''), [recipientName]);

  return (
    <section
      id="birthday-hero"
      aria-label="Grand birthday reveal"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(5.5rem, 11vw, 7.5rem) 1.5rem 4.5rem',
        background:
          'radial-gradient(circle at 50% 38%, #FFFCF8 0%, #FFF5F5 52%, #FBEAEC 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Brief Luminous Soft Wash on Arrival */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,252,248,0.95) 0%, rgba(247,221,227,0.4) 65%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 6,
        }}
      />

      <FloralCorner position="top-left" opacity={0.44} size={185} />
      <FloralCorner position="bottom-right" opacity={0.44} size={185} />

      {/* Gentle Light Rays */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.48, scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          width: 'min(780px, 95vw)',
          height: 'min(780px, 95vw)',
          borderRadius: '50%',
          background:
            'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(216,181,138,0.12) 25deg, transparent 55deg, rgba(247,221,227,0.22) 115deg, transparent 155deg, rgba(216,181,138,0.1) 225deg, transparent 275deg, rgba(247,221,227,0.18) 325deg, transparent 360deg)',
          filter: 'blur(18px)',
          pointerEvents: 'none',
        }}
      />

      {/* Restrained Confetti Burst */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '48%',
          left: '50%',
          pointerEvents: 'none',
        }}
      >
        {confetti.map((item) => (
          <motion.span
            key={item.id}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.85, 0],
              x: item.x,
              y: item.y,
              scale: [0.4, 1.15, 0.7],
            }}
            transition={{
              duration: 2.5,
              delay: item.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              position: 'absolute',
              width: `${item.size}px`,
              height: `${item.size}px`,
              borderRadius: item.id % 2 === 0 ? '50%' : '2px',
              backgroundColor: item.color,
            }}
          />
        ))}
      </div>

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 5,
          textAlign: 'center',
          maxWidth: '900px',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="eyebrow"
          style={{ marginBottom: '1rem' }}
        >
          {config.eyebrow} · {birthdayDate}
        </motion.p>

        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          style={{
            fontFamily: 'var(--font-editorial)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2.2vw, 1.55rem)',
            color: 'var(--text-secondary)',
            maxWidth: '540px',
            marginInline: 'auto',
            marginBottom: '1.5rem',
          }}
        >
          {config.preTitle}
        </motion.p>

        {/* HAPPY BIRTHDAY */}
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="display-title"
          style={{
            fontSize: 'clamp(2.4rem, 5.8vw, 5.4rem)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            fontWeight: 400,
          }}
        >
          {config.headline}
        </motion.h1>

        {/* Letter-by-letter SAWERA reveal */}
        <div
          aria-label={recipientName}
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: 'clamp(0.25rem, 1vw, 0.65rem)',
            marginTop: '0.5rem',
            marginBottom: '1.75rem',
          }}
        >
          {nameLetters.map((char, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 26, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.65,
                delay: 1.05 + idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.3rem, 8.2vw, 6.75rem)',
                fontWeight: 500,
                lineHeight: 1.02,
                color: 'var(--deep-berry)',
                textShadow: '0 10px 30px rgba(169, 79, 105, 0.15)',
                display: 'inline-block',
              }}
            >
              {char}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="hairline-divider"
          style={{ marginBottom: '1.65rem' }}
        >
          <span style={{ color: 'var(--soft-gold)', fontSize: '0.9rem' }}>✦</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.75 }}
          style={{
            fontFamily: 'var(--font-editorial)',
            fontStyle: 'italic',
            fontSize: 'var(--text-subheading)',
            color: 'var(--text-secondary)',
            maxWidth: '580px',
            marginInline: 'auto',
          }}
        >
          {config.subtitle}
        </motion.p>
      </div>

      {/* Scroll Cue */}
      <motion.a
        href="#surprise-card"
        aria-label="Scroll to continue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 2.1, duration: 0.8 },
          y: { delay: 2.1, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{
          position: 'absolute',
          bottom: '1.85rem',
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.25rem',
          color: 'var(--deep-berry)',
          textDecoration: 'none',
          fontSize: '0.68rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <ChevronDown size={16} />
      </motion.a>
    </section>
  );
};
