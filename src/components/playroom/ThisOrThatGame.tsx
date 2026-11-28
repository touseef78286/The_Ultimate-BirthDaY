import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Check } from 'lucide-react';
import { ThisOrThatQuestion } from '../../config/playroom';

interface ThisOrThatGameProps {
  questions: ThisOrThatQuestion[];
  recipientName: string;
  onComplete: () => void;
}

export const ThisOrThatGame: React.FC<ThisOrThatGameProps> = ({
  questions,
  recipientName,
  onComplete,
}) => {
  const [index, setIndex] = useState(0);
  const [selectedSide, setSelectedSide] = useState<'A' | 'B' | null>(null);
  const [choices, setChoices] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const handleSelect = (side: 'A' | 'B') => {
    if (selectedSide !== null) return;
    setSelectedSide(side);
    const chosenLabel = side === 'A' ? current.optionA.label : current.optionB.label;
    const nextChoices = [...choices, chosenLabel];

    window.setTimeout(() => {
      setChoices(nextChoices);
      setSelectedSide(null);
      if (index + 1 >= questions.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((prev) => prev + 1);
      }
    }, 520);
  };

  const handleRestart = () => {
    setIndex(0);
    setSelectedSide(null);
    setChoices([]);
    setFinished(false);
  };

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', padding: '1rem 0' }}
      >
        <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
          {recipientName}&rsquo;s Aesthetic Profile
        </p>
        <h3
          className="display-title"
          style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '1.25rem' }}
        >
          Your signature favourites
        </h3>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.6rem',
            marginBottom: '1.75rem',
          }}
        >
          {choices.map((choice, i) => (
            <span
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.95rem',
                borderRadius: '9999px',
                background: 'var(--blush)',
                color: 'var(--dark-plum)',
                fontSize: '0.88rem',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <Check size={13} color="#A94F69" />
              {choice}
            </span>
          ))}
        </div>
        <button type="button" onClick={handleRestart} className="btn-ghost">
          <RotateCcw size={13} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
          Play Again
        </button>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem',
          fontSize: '0.78rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}
      >
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span>Choose one</span>
      </div>
      <div
        style={{
          height: '3px',
          background: 'rgba(233,170,185,0.28)',
          borderRadius: '9999px',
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
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '1.15rem',
          }}
        >
          {(['A', 'B'] as const).map((side) => {
            const opt = side === 'A' ? current.optionA : current.optionB;
            const isSelected = selectedSide === side;
            const isFaded = selectedSide !== null && selectedSide !== side;

            return (
              <motion.button
                key={side}
                type="button"
                onClick={() => handleSelect(side)}
                whileHover={selectedSide === null ? { y: -4 } : undefined}
                animate={{
                  scale: isSelected ? 1.03 : 1,
                  opacity: isFaded ? 0.35 : 1,
                }}
                transition={{ duration: 0.28 }}
                style={{
                  padding: '2rem 1.25rem',
                  borderRadius: '18px',
                  border: isSelected
                    ? '1.5px solid var(--deep-berry)'
                    : '1px solid var(--border-hairline)',
                  background: isSelected
                    ? 'linear-gradient(145deg, #FFFCF8 0%, #F7DDE3 100%)'
                    : '#FFFCF8',
                  boxShadow: 'var(--shadow-soft)',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '2.25rem', marginBottom: '0.6rem' }} aria-hidden="true">
                  {opt.emoji}
                </div>
                <p
                  className="display-title"
                  style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}
                >
                  {opt.label}
                </p>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{opt.note}</p>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
