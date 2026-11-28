import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { MysterySurprise } from '../../config/playroom';

interface MysteryBoxesGameProps {
  surprises: MysterySurprise[];
  onComplete: () => void;
}

function pickThreeRandom(pool: MysterySurprise[]): MysterySurprise[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 3);
}

export const MysteryBoxesGame: React.FC<MysteryBoxesGameProps> = ({
  surprises,
  onComplete,
}) => {
  const [boxSurprises, setBoxSurprises] = useState<MysterySurprise[]>(() =>
    pickThreeRandom(surprises)
  );
  const [opened, setOpened] = useState<boolean[]>([false, false, false]);

  const handleOpen = (idx: number) => {
    if (opened[idx]) return;
    const next = [...opened];
    next[idx] = true;
    setOpened(next);
    if (next.every(Boolean)) {
      onComplete();
    }
  };

  const handleReplay = () => {
    setBoxSurprises(pickThreeRandom(surprises));
    setOpened([false, false, false]);
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '1.5rem',
        }}
      >
        <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Tap each gift box to reveal a randomized surprise.
        </span>
        <button type="button" onClick={handleReplay} className="btn-ghost">
          <RotateCcw size={13} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
          Shuffle Boxes
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {boxSurprises.map((surprise, idx) => {
          const isOpen = opened[idx];
          return (
            <div
              key={`${surprise.id}-${idx}`}
              style={{
                minHeight: '215px',
                borderRadius: '18px',
                border: isOpen
                  ? '1px solid var(--border-gold)'
                  : '1px solid var(--border-hairline)',
                background: isOpen ? '#FFFCF8' : 'rgba(255,252,248,0.7)',
                padding: '1.5rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <AnimatePresence mode="wait">
                {!isOpen ? (
                  <motion.button
                    key="closed"
                    type="button"
                    onClick={() => handleOpen(idx)}
                    whileHover={{ y: -5, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    aria-label={`Open mystery box ${idx + 1}`}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.85rem',
                    }}
                  >
                    {/* Mini Blush Gift Box */}
                    <div
                      style={{
                        position: 'relative',
                        width: '74px',
                        height: '66px',
                        borderRadius: '8px',
                        background: 'linear-gradient(145deg, #F7DDE3 0%, #E9AAB9 100%)',
                        boxShadow: '0 12px 22px -10px rgba(57,35,47,0.25)',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          top: '-8px',
                          left: '-4px',
                          right: '-4px',
                          height: '16px',
                          borderRadius: '5px',
                          background: 'linear-gradient(145deg, #FBEAEC 0%, #E9AAB9 100%)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: '-8px',
                          bottom: 0,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '14px',
                          background: 'linear-gradient(90deg, #C9A070, #E9CFA8, #C9A070)',
                        }}
                      />
                    </div>
                    <span className="eyebrow" style={{ fontSize: '0.7rem' }}>
                      Mystery Box 0{idx + 1}
                    </span>
                  </motion.button>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ opacity: 0, scale: 0.92, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                  >
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--deep-berry)',
                        marginBottom: '0.55rem',
                      }}
                    >
                      <Sparkles size={14} />
                      <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
                        {surprise.category}
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontStyle: 'italic',
                        fontSize: '1.22rem',
                        lineHeight: 1.45,
                        color: 'var(--dark-plum)',
                      }}
                    >
                      “{surprise.text}”
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
