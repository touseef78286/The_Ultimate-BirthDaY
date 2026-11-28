import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface MagicGiftShopProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

const BOXES = [
  {
    id: 'A',
    label: 'Box A',
    emoji: '🎀',
    rewards: [
      'You have a rare kindness that people remember long after the moment passes.',
      'The way you make others feel seen and heard — that is your most beautiful gift.',
      'You are the kind of person who makes ordinary days feel memorable.',
    ],
  },
  {
    id: 'B',
    label: 'Box B',
    emoji: '🎁',
    rewards: [
      'May this year bring you the kind of peace you have been quietly hoping for.',
      'Wishing you a year where every small effort pays off in beautiful ways.',
      'May every good thing you have given find its way back to you ten times over.',
    ],
  },
  {
    id: 'C',
    label: 'Box C',
    emoji: '🗝️',
    rewards: [
      'Some secrets are meant to be cherished. This one is: you are truly extraordinary.',
      'The world is genuinely better because you are in it, Sawera.',
      'Behind every beautiful moment in this experience was one thought — you deserve this.',
    ],
  },
];

export const MagicGiftShop: React.FC<MagicGiftShopProps> = ({ onComplete, onClose }) => {
  const [chosen, setChosen] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [rewardText, setRewardText] = useState('');

  const handleChoose = (boxId: string) => {
    if (chosen) return;
    const box = BOXES.find((b) => b.id === boxId)!;
    const reward = box.rewards[Math.floor(Math.random() * box.rewards.length)];
    setChosen(boxId);
    setTimeout(() => {
      setRewardText(reward);
      setRevealed(true);
    }, 650);
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 35%,#FFFCF8 0%,#FFF5F5 55%,#FBEAEC 100%)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,252,248,0.9)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(199,125,145,0.2)', zIndex: 10 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--dark-plum)' }}>🎁 Choose Your Mystery Gift</span>
        <button onClick={onClose} className="btn-ghost" style={{ padding: '0.3rem 0.7rem', fontSize: '0.72rem' }}>✕</button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', gap: '1.5rem' }}>
        {!revealed && (
          <>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--dark-plum)', textAlign: 'center', maxWidth: '400px' }}>
              Three gift boxes. Each holds a surprise. Choose one, Sawera.
            </p>
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {BOXES.map((box) => (
                <motion.button key={box.id} onClick={() => handleChoose(box.id)}
                  whileHover={!chosen ? { y: -8, scale: 1.04 } : undefined}
                  animate={chosen === box.id ? { scale: [1, 1.12, 1], y: [0, -10, 0] } : chosen ? { opacity: 0.4 } : {}}
                  transition={{ duration: 0.5 }}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.65rem', padding: '1.5rem 1.25rem', borderRadius: '18px', background: '#FFFCF8', border: chosen === box.id ? '1.5px solid var(--deep-berry)' : '1px solid var(--border-hairline)', boxShadow: 'var(--shadow-card)', cursor: chosen ? 'default' : 'pointer', minWidth: '110px' }}>
                  {/* Mini gift box SVG */}
                  <svg width="62" height="58" viewBox="0 0 62 58" fill="none" aria-hidden="true">
                    <rect x="8" y="24" width="46" height="30" rx="6" fill={box.id === 'A' ? '#F7DDE3' : box.id === 'B' ? '#E9AAB9' : '#D8B58A'} stroke="#A94F69" strokeWidth="1.1" />
                    <rect x="4" y="14" width="54" height="12" rx="5" fill={box.id === 'A' ? '#FBEAEC' : box.id === 'B' ? '#F7DDE3' : '#FFFCF8'} stroke="#A94F69" strokeWidth="1" />
                    <line x1="31" y1="4" x2="31" y2="54" stroke="#D8B58A" strokeWidth="4" />
                    <path d="M31 4 C20 4 14 14 31 14 C48 14 42 4 31 4Z" fill="#D8B58A" />
                  </svg>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--dark-plum)' }}>{box.label}</span>
                  <span style={{ fontSize: '1.4rem' }}>{box.emoji}</span>
                </motion.button>
              ))}
            </div>
          </>
        )}

        <AnimatePresence>
          {revealed && (
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: '520px', textAlign: 'center', padding: '2rem', borderRadius: '22px', background: 'rgba(255,252,248,0.95)', border: '1px solid var(--border-gold)', boxShadow: 'var(--shadow-card)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.1rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--deep-berry)' }}>
                <Sparkles size={16} />
                <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
                  {BOXES.find((b) => b.id === chosen)?.label} · Revealed
                </span>
              </div>
              <p className="display-title" style={{ fontSize: 'clamp(1.3rem,2.6vw,1.85rem)', fontStyle: 'italic' }}>"{rewardText}"</p>
              <div style={{ padding: '0.75rem 1.1rem', borderRadius: '12px', background: 'rgba(216,181,138,0.15)', border: '1px solid var(--border-gold)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--dark-plum)' }}>
                  "You've collected every little surprise.<br />But the most special one is still waiting..."
                </p>
              </div>
              <button onClick={() => onComplete(10)} className="btn-luxury">
                <span>Collect Golden Key 🗝️</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
