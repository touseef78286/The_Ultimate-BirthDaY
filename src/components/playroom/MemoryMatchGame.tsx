import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles, Heart, Star, Flower2, Gift, Cake } from 'lucide-react';

interface MemoryMatchGameProps {
  onComplete: () => void;
}

type SymbolKey = 'rose' | 'star' | 'heart' | 'cake' | 'gift' | 'sparkle';

interface CardItem {
  uid: number;
  symbol: SymbolKey;
  label: string;
}

const SYMBOLS: { symbol: SymbolKey; label: string }[] = [
  { symbol: 'rose', label: 'Rose' },
  { symbol: 'star', label: 'Star' },
  { symbol: 'heart', label: 'Heart' },
  { symbol: 'cake', label: 'Cake' },
  { symbol: 'gift', label: 'Gift' },
  { symbol: 'sparkle', label: 'Sparkle' },
];

function createDeck(): CardItem[] {
  const doubled = [...SYMBOLS, ...SYMBOLS].map((item, idx) => ({
    uid: idx,
    symbol: item.symbol,
    label: item.label,
  }));
  for (let i = doubled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

const CardIcon: React.FC<{ symbol: SymbolKey }> = ({ symbol }) => {
  const props = { size: 28, strokeWidth: 1.5, color: '#A94F69' };
  switch (symbol) {
    case 'rose':
      return <Flower2 {...props} />;
    case 'star':
      return <Star {...props} fill="#F7DDE3" />;
    case 'heart':
      return <Heart {...props} fill="#E9AAB9" />;
    case 'cake':
      return <Cake {...props} />;
    case 'gift':
      return <Gift {...props} />;
    case 'sparkle':
      return <Sparkles {...props} color="#D8B58A" />;
  }
};

export const MemoryMatchGame: React.FC<MemoryMatchGameProps> = ({ onComplete }) => {
  const [cards, setCards] = useState<CardItem[]>(() => createDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedSymbols, setMatchedSymbols] = useState<Record<string, boolean>>({});
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const isCompleted = Object.keys(matchedSymbols).length === SYMBOLS.length;

  useEffect(() => {
    if (isCompleted) {
      onComplete();
    }
  }, [isCompleted, onComplete]);

  const handleFlip = (idx: number) => {
    if (locked) return;
    if (flippedIndices.includes(idx)) return;
    if (matchedSymbols[cards[idx].symbol]) return;

    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      if (cards[firstIdx].symbol === cards[secondIdx].symbol) {
        setMatchedSymbols((prev) => ({
          ...prev,
          [cards[firstIdx].symbol]: true,
        }));
        setFlippedIndices([]);
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlippedIndices([]);
          setLocked(false);
        }, 780);
      }
    }
  };

  const handleRestart = () => {
    setCards(createDeck());
    setFlippedIndices([]);
    setMatchedSymbols({});
    setMoves(0);
    setLocked(false);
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
          marginBottom: '1.25rem',
        }}
      >
        <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Moves: <strong>{moves}</strong> · Pairs:{' '}
          <strong>
            {Object.keys(matchedSymbols).length}/{SYMBOLS.length}
          </strong>
        </span>

        <button type="button" onClick={handleRestart} className="btn-ghost">
          <RotateCcw size={13} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
          Restart
        </button>
      </div>

      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginBottom: '1.25rem',
            padding: '0.9rem 1.2rem',
            borderRadius: '14px',
            background: 'rgba(247, 221, 227, 0.55)',
            border: '1px solid var(--border-gold)',
            textAlign: 'center',
            color: 'var(--deep-berry)',
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.35rem',
          }}
        >
          ✦ Splendid! All 6 pairs matched in {moves} moves. ✦
        </motion.div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 'clamp(0.55rem, 2vw, 0.9rem)',
          maxWidth: '520px',
          marginInline: 'auto',
        }}
      >
        {cards.map((card, idx) => {
          const isMatched = Boolean(matchedSymbols[card.symbol]);
          const isRevealed = isMatched || flippedIndices.includes(idx);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(idx)}
              aria-label={isRevealed ? card.label : `Memory card ${idx + 1}`}
              aria-pressed={isRevealed}
              style={{
                aspectRatio: '1 / 1',
                perspective: '600px',
                background: 'transparent',
                border: 'none',
                padding: 0,
                cursor: isMatched ? 'default' : 'pointer',
              }}
            >
              <motion.div
                animate={{ rotateY: isRevealed ? 180 : 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Card Back */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    borderRadius: '12px',
                    background: 'linear-gradient(145deg, #F7DDE3 0%, #E9AAB9 100%)',
                    border: '1px solid rgba(169, 79, 105, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFCF8',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    boxShadow: '0 8px 18px -10px rgba(57,35,47,0.2)',
                  }}
                >
                  ✦
                </div>

                {/* Card Front */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderRadius: '12px',
                    background: '#FFFCF8',
                    border: isMatched
                      ? '1.5px solid var(--soft-gold)'
                      : '1px solid var(--border-hairline)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.2rem',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  <CardIcon symbol={card.symbol} />
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
