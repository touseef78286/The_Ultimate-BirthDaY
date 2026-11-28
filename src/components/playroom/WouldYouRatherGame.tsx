import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ChevronRight } from 'lucide-react';
import { WouldYouRatherQuestion } from '../../config/playroom';

interface WouldYouRatherGameProps {
  questions: WouldYouRatherQuestion[];
  onComplete: () => void;
}

export const WouldYouRatherGame: React.FC<WouldYouRatherGameProps> = ({
  questions,
  onComplete,
}) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<'A' | 'B' | null>(null);
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const isLast = index === questions.length - 1;

  const handlePick = (side: 'A' | 'B') => {
    if (selected !== null) return;
    setSelected(side);
  };

  const handleNext = () => {
    if (isLast) {
      setFinished(true);
      onComplete();
    } else {
      setSelected(null);
      setIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', padding: '0.5rem 0' }}
      >
        <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
          All done!
        </p>
        <p
          className="display-title"
          style={{
            fontSize: 'clamp(1.4rem, 2.8vw, 2rem)',
            fontStyle: 'italic',
            marginBottom: '1.5rem',
          }}
        >
          Your choices tell a beautiful story, Sawera.
        </p>
        <button type="button" onClick={handleRestart} className="btn-ghost">
          <RotateCcw size={13} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
          Play Again
        </button>
      </motion.div>
    );
  }

  const responseText =
    selected === 'A' ? current.optionA.response : current.optionB.response;

  return (
    <div>
      {/* Progress bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.75rem',
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}
      >
        <span>
          {index + 1} / {questions.length}
        </span>
        <span>Would you rather…</span>
      </div>
      <div
        style={{
          height: '3px',
          borderRadius: '9999px',
          background: 'rgba(233,170,185,0.28)',
          marginBottom: '1.75rem',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${((index + 1) / questions.length) * 100}%`,
            background: 'linear-gradient(90deg, #E9AAB9, #A94F69)',
            transition: 'width 350ms ease',
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: selected ? '1.25rem' : '0',
            }}
          >
            {(['A', 'B'] as const).map((side) => {
              const opt = side === 'A' ? current.optionA : current.optionB;
              const isSelected = selected === side;
              const isFaded = selected !== null && selected !== side;

              return (
                <motion.button
                  key={side}
                  type="button"
                  onClick={() => handlePick(side)}
                  whileHover={selected === null ? { y: -4 } : undefined}
                  animate={{
                    scale: isSelected ? 1.025 : 1,
                    opacity: isFaded ? 0.35 : 1,
                  }}
                  transition={{ duration: 0.26 }}
                  style={{
                    padding: '1.65rem 1.1rem',
                    borderRadius: '18px',
                    border: isSelected
                      ? '1.5px solid var(--deep-berry)'
                      : '1px solid var(--border-hairline)',
                    background: isSelected
                      ? 'linear-gradient(145deg, #FFFCF8 0%, #F7DDE3 100%)'
                      : '#FFFCF8',
                    boxShadow: 'var(--shadow-soft)',
                    cursor: selected === null ? 'pointer' : 'default',
                    textAlign: 'left',
                  }}
                >
                  <p
                    style={{
                      fontSize: '0.72rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--deep-berry)',
                      marginBottom: '0.5rem',
                      fontWeight: 500,
                    }}
                  >
                    Option {side}
                  </p>
                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.97rem',
                      lineHeight: 1.55,
                      color: 'var(--dark-plum)',
                    }}
                  >
                    {opt.title}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Response reveal */}
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                style={{
                  padding: '1rem 1.25rem',
                  borderRadius: '14px',
                  background: 'rgba(247,221,227,0.42)',
                  border: '1px solid var(--border-gold)',
                  marginBottom: '1.25rem',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.18rem',
                    color: 'var(--dark-plum)',
                  }}
                >
                  {responseText}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {selected && (
            <motion.button
              type="button"
              onClick={handleNext}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="btn-luxury"
            >
              <span>{isLast ? 'Finish' : 'Next'}</span>
              <ChevronRight size={15} />
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
