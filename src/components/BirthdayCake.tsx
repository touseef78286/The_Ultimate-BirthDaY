import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles, ArrowDown } from 'lucide-react';
import { ExperienceConfig } from '../config/experience';

interface BirthdayCakeProps {
  config: ExperienceConfig['cake'];
  onBlowCandle: () => void;
  onAllOut: () => void;
  onContinueToLetter: () => void;
}

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({
  config,
  onBlowCandle,
  onAllOut,
  onContinueToLetter,
}) => {
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: config.candleCount }, () => true)
  );
  const [finaleActive, setFinaleActive] = useState(false);

  const remaining = litCandles.filter(Boolean).length;
  const allExtinguished = remaining === 0;
  const isFinalCandleOnly = remaining === 1;

  const petalBurst = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const radius = 110 + (i % 4) * 45;
        return {
          id: i,
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius * 0.75 - 30,
          rotate: (i % 2 === 0 ? 1 : -1) * (130 + i * 20),
          delay: (i % 4) * 0.06,
        };
      }),
    []
  );

  const extinguish = (index: number) => {
    if (!litCandles[index]) return;
    onBlowCandle();
    const next = [...litCandles];
    next[index] = false;
    setLitCandles(next);
    if (next.every((lit) => !lit)) {
      // Brief cinematic pause before dreamy pink finale
      window.setTimeout(() => {
        setFinaleActive(true);
        onAllOut();
      }, 450);
    }
  };

  const relightAll = () => {
    setFinaleActive(false);
    setLitCandles(Array.from({ length: config.candleCount }, () => true));
  };

  const candlePositions = [76, 113, 150, 187, 224];

  return (
    <section
      id="birthday-cake"
      aria-labelledby="cake-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 11vw, 8.5rem) 0',
        background: finaleActive
          ? 'radial-gradient(circle at 50% 45%, #FFF5F5 0%, #F7DDE3 55%, #FBEAEC 100%)'
          : 'var(--warm-ivory)',
        borderTop: '1px solid var(--border-hairline)',
        borderBottom: '1px solid var(--border-hairline)',
        transition: 'background 1100ms ease',
        overflow: 'hidden',
      }}
    >
      {/* Rose Petal Celebration Burst */}
      <AnimatePresence>
        {finaleActive && (
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '44%',
              left: '50%',
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            {petalBurst.map((petal) => (
              <motion.div
                key={petal.id}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  opacity: [0, 0.9, 0],
                  x: petal.x,
                  y: petal.y,
                  scale: [0.5, 1.15, 0.8],
                  rotate: petal.rotate,
                }}
                transition={{
                  duration: 2.6,
                  delay: petal.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: 'absolute',
                  width: '13px',
                  height: '18px',
                  borderRadius: '80% 0 80% 0',
                  background: 'linear-gradient(135deg, #FFFCF8 0%, #E9AAB9 100%)',
                  boxShadow: '0 4px 12px rgba(169, 79, 105, 0.16)',
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="container" style={{ maxWidth: '740px', textAlign: 'center', position: 'relative', zIndex: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
        >
          <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {config.eyebrow}
          </p>
          <h2 id="cake-heading" className="editorial-heading" style={{ marginBottom: '0.85rem' }}>
            {config.heading}
          </h2>
          <p
            style={{
              color: isFinalCandleOnly ? 'var(--deep-berry)' : 'var(--text-secondary)',
              fontWeight: isFinalCandleOnly ? 500 : 400,
              marginBottom: '2.25rem',
              transition: 'color 300ms ease',
            }}
          >
            {allExtinguished
              ? 'All candles gently blown out.'
              : isFinalCandleOnly
              ? 'One final candle left — make your biggest wish!'
              : `${config.instruction} (${remaining} remaining)`}
          </p>
        </motion.div>

        {/* Interactive Cake SVG (preserved design) */}
        <div
          style={{
            position: 'relative',
            width: 'min(320px, 86vw)',
            marginInline: 'auto',
            marginBottom: '2rem',
          }}
        >
          <svg
            viewBox="0 0 300 265"
            width="100%"
            height="auto"
            role="group"
            aria-label="Interactive birthday cake with candles"
          >
            <ellipse cx="150" cy="244" rx="118" ry="13" fill="rgba(57, 35, 47, 0.12)" />
            <ellipse cx="150" cy="238" rx="108" ry="12" fill="#FFFCF8" stroke="#D8B58A" strokeWidth="1.5" />

            {/* Bottom Cake Tier */}
            <rect
              x="54"
              y="168"
              width="192"
              height="68"
              rx="14"
              fill="#F7DDE3"
              stroke="#C77D91"
              strokeWidth="1.2"
            />
            <path
              d="M54 176 Q74 192 94 178 Q114 194 134 178 Q150 192 166 178 Q186 194 206 178 Q226 192 246 176 L246 168 Q246 160 236 160 L64 160 Q54 160 54 168 Z"
              fill="#FFFCF8"
            />
            {[74, 112, 150, 188, 226].map((cx) => (
              <circle key={cx} cx={cx} cy="222" r="3.2" fill="#D8B58A" />
            ))}

            {/* Top Cake Tier */}
            <rect
              x="76"
              y="112"
              width="148"
              height="52"
              rx="12"
              fill="#E9AAB9"
              stroke="#A94F69"
              strokeWidth="1.1"
            />
            <path
              d="M76 122 Q94 136 112 122 Q130 136 150 122 Q170 136 188 122 Q206 136 224 122 L224 114 Q224 106 214 106 L86 106 Q76 106 76 114 Z"
              fill="#FFFCF8"
            />

            {/* Candles */}
            {candlePositions.slice(0, config.candleCount).map((x, idx) => {
              const isLit = litCandles[idx];
              const isSpecialFinal = isLit && isFinalCandleOnly;
              return (
                <g
                  key={idx}
                  transform={`translate(${x}, 56)`}
                  onClick={() => extinguish(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      extinguish(idx);
                    }
                  }}
                  role="button"
                  tabIndex={isLit ? 0 : -1}
                  aria-label={
                    isLit
                      ? `Blow out candle ${idx + 1}`
                      : `Candle ${idx + 1} extinguished`
                  }
                  style={{ cursor: isLit ? 'pointer' : 'default' }}
                >
                  <rect x="-14" y="-18" width="28" height="72" fill="transparent" />

                  <rect
                    x="-4.5"
                    y="14"
                    width="9"
                    height="38"
                    rx="3"
                    fill="#FFFCF8"
                    stroke="#D8B58A"
                    strokeWidth="1.1"
                  />
                  <path d="M-4 26 L4 22 M-4 36 L4 32 M-4 46 L4 42" stroke="#E9AAB9" strokeWidth="1.5" />
                  <line x1="0" y1="8" x2="0" y2="14" stroke="#39232F" strokeWidth="1.4" />

                  {isLit ? (
                    <g style={{ transformOrigin: '0px 8px', animation: 'candleFlicker 1.4s ease-in-out infinite' }}>
                      <ellipse
                        cx="0"
                        cy="0"
                        rx={isSpecialFinal ? 13 : 8}
                        ry={isSpecialFinal ? 16 : 11}
                        fill={isSpecialFinal ? 'rgba(216,181,138,0.48)' : 'rgba(216,181,138,0.28)'}
                      />
                      <path
                        d="M0 -9 C4 -3, 5 3, 0 8 C-5 3, -4 -3, 0 -9 Z"
                        fill="#F4B860"
                      />
                      <path
                        d="M0 -5 C2.2 -1, 2.5 3, 0 6 C-2.5 3, -2.2 -1, 0 -5 Z"
                        fill="#FFF5D6"
                      />
                    </g>
                  ) : (
                    <motion.path
                      initial={{ opacity: 0.75, y: 0 }}
                      animate={{ opacity: 0, y: -18 }}
                      transition={{ duration: 1.3 }}
                      d="M0 6 Q-4 -2 2 -10"
                      stroke="rgba(57,35,47,0.38)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Final Wish Celebration */}
        <AnimatePresence>
          {finaleActive && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: '2.1rem 2rem',
                borderRadius: 'var(--radius-lg)',
                background: 'rgba(255, 252, 248, 0.92)',
                border: '1px solid var(--border-gold)',
                boxShadow: 'var(--shadow-card)',
                marginBottom: '1.25rem',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  color: 'var(--deep-berry)',
                  marginBottom: '0.75rem',
                }}
              >
                <Sparkles size={16} />
                <span className="eyebrow">{config.finalWishHeading}</span>
              </div>

              <p
                className="display-title"
                style={{
                  fontSize: 'clamp(1.4rem, 2.7vw, 1.95rem)',
                  fontStyle: 'italic',
                  marginBottom: '1.65rem',
                }}
              >
                “{config.finalWishText}”
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.85rem',
                }}
              >
                <button
                  type="button"
                  onClick={onContinueToLetter}
                  className="btn-luxury"
                >
                  <span>{config.continueToLetterLabel}</span>
                  <ArrowDown size={15} strokeWidth={1.7} />
                </button>

                <button
                  type="button"
                  onClick={relightAll}
                  className="btn-ghost"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <RotateCcw size={13} />
                  <span>Relight Candles</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
