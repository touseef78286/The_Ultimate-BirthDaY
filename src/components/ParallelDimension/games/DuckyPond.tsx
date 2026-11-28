import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface DuckyPondProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

interface DuckItem {
  id: number;
  x: number;
  y: number;
  isGolden: boolean;
  speed: number;
  dir: number;
  caught: boolean;
  message: string;
}

const DUCK_COUNT = 8;
const TARGET_CATCHES = 5;
const FUNNY = [
  'Quack! You found me! 🦆',
  'Nothing here but quacks! 🎉',
  'Lucky duck, you! ✨',
  'A tiny wish just for you 🌸',
  'You deserve all the good things 💕',
];

function createDucks(): DuckItem[] {
  const goldenIdx = Math.floor(Math.random() * DUCK_COUNT);
  return Array.from({ length: DUCK_COUNT }, (_, i) => ({
    id: i,
    x: 10 + (i * (80 / DUCK_COUNT)) + Math.random() * 5,
    y: 25 + (Math.random() * 50),
    isGolden: i === goldenIdx,
    speed: 0.5 + Math.random() * 0.8,
    dir: Math.random() > 0.5 ? 1 : -1,
    caught: false,
    message: i === goldenIdx ? '🌟 The Golden Duck! You deserve every little bit of happiness!' : FUNNY[i % FUNNY.length],
  }));
}

export const DuckyPond: React.FC<DuckyPondProps> = ({ onComplete, onClose }) => {
  const [ducks, setDucks] = useState<DuckItem[]>(() => createDucks());
  const [caught, setCaught] = useState(0);
  const [lastMessage, setLastMessage] = useState('');
  const [goldenFound, setGoldenFound] = useState(false);
  const [phase, setPhase] = useState<'playing' | 'done'>('playing');

  // Animate duck positions
  React.useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setDucks((prev) => prev.map((d) => {
        if (d.caught) return d;
        let nx = d.x + d.speed * d.dir;
        let nd = d.dir;
        if (nx > 90 || nx < 5) { nd = -nd; nx = d.x + d.speed * nd; }
        const ny = d.y + Math.sin(Date.now() * 0.002 + d.id) * 0.3;
        return { ...d, x: nx, y: Math.min(78, Math.max(22, ny)), dir: nd };
      }));
    }, 60);
    return () => window.clearInterval(id);
  }, [phase]);

  const catchDuck = (id: number) => {
    setDucks((prev) => {
      const duck = prev.find((d) => d.id === id);
      if (!duck || duck.caught) return prev;
      setLastMessage(duck.message);
      if (duck.isGolden) setGoldenFound(true);
      const nextCaught = caught + 1;
      setCaught(nextCaught);
      if (nextCaught >= TARGET_CATCHES) {
        setPhase('done');
        onComplete(nextCaught);
      }
      return prev.map((d) => d.id === id ? { ...d, caught: true } : d);
    });
  };

  const restart = () => {
    setDucks(createDucks());
    setCaught(0);
    setLastMessage('');
    setGoldenFound(false);
    setPhase('playing');
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* Pond background */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#B2D4E8 0%,#8BB8D4 50%,#6A9EBF 100%)' }}>
        <svg style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} viewBox="0 0 400 80" preserveAspectRatio="none" height="80">
          <ellipse cx="200" cy="80" rx="220" ry="80" fill="rgba(106,158,191,0.5)" />
          <ellipse cx="200" cy="80" rx="180" ry="65" fill="rgba(255,252,248,0.08)" />
        </svg>
        {/* Ripple effects */}
        {[20, 55, 80].map((x, i) => (
          <motion.div key={i} animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2.5 + i, repeat: Infinity, delay: i * 0.8 }}
            style={{ position: 'absolute', top: `${40 + i * 12}%`, left: `${x}%`, width: '40px', height: '16px', borderRadius: '50%', border: '1px solid rgba(255,252,248,0.4)' }} />
        ))}
        {/* Flowers */}
        {[8, 92, 50].map((x, i) => (
          <div key={i} style={{ position: 'absolute', bottom: '8%', left: `${x}%`, fontSize: '1.4rem' }}>🌸</div>
        ))}
      </div>

      {/* Header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,252,248,0.88)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(199,125,145,0.2)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--dark-plum)' }}>🐥 Catch {TARGET_CATCHES} Lucky Ducks!</span>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span style={{ color: 'var(--deep-berry)', fontWeight: 600 }}>{caught}/{TARGET_CATCHES}</span>
          <button onClick={restart} title="Restart" className="btn-ghost" style={{ padding: '0.3rem 0.6rem', fontSize: '0.72rem' }}><RotateCcw size={12} /></button>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '0.3rem 0.7rem', fontSize: '0.72rem' }}>✕</button>
        </div>
      </div>

      {/* Ducks */}
      {ducks.filter((d) => !d.caught).map((d) => (
        <motion.button key={d.id} onClick={() => catchDuck(d.id)} whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
          style={{ position: 'absolute', left: `${d.x}%`, top: `${d.y}%`, transform: 'translate(-50%,-50%)', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: d.isGolden ? '2.6rem' : '1.9rem', filter: d.isGolden ? 'drop-shadow(0 0 10px #D8B58A)' : 'none', zIndex: 5, padding: '0.25rem' }}>
          {d.isGolden ? '🌟' : '🐥'}
        </motion.button>
      ))}

      {/* Message bubble */}
      <AnimatePresence>
        {lastMessage && (
          <motion.div key={lastMessage} initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
            style={{ position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)', background: 'rgba(255,252,248,0.95)', border: '1px solid var(--border-gold)', borderRadius: '14px', padding: '0.65rem 1.1rem', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.05rem', color: 'var(--dark-plum)', textAlign: 'center', zIndex: 15, maxWidth: '80%', boxShadow: 'var(--shadow-soft)' }}>
            {lastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'done' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', inset: 0, zIndex: 20, background: 'rgba(255,245,245,0.94)', backdropFilter: 'blur(8px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', textAlign: 'center', padding: '2rem' }}>
            <p style={{ fontSize: '2.5rem' }}>{goldenFound ? '🌟🐥🌟' : '🐥🐥🐥'}</p>
            <p className="display-title" style={{ fontSize: 'clamp(1.4rem,3vw,2rem)' }}>All Ducks Caught!</p>
            {goldenFound && <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--deep-berry)' }}>"Look at you finding the lucky one!"</p>}
            <button onClick={() => onComplete(caught)} className="btn-luxury">Collect Lucky Duck 🐥</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
