import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Trophy } from 'lucide-react';

interface BalloonFestivalProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

interface BalloonItem {
  id: number;
  x: number;
  popped: boolean;
  speed: number;
  color: string;
  size: number;
  offset: number;
}

const COLORS = ['#F7DDE3', '#E9AAB9', '#D8B58A', '#FBEAEC', '#C77D91'];
const TOTAL = 15;
const TIME_LIMIT = 30;
const TARGET = 10;

export const BalloonFestival: React.FC<BalloonFestivalProps> = ({ onComplete, onClose }) => {
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [phase, setPhase] = useState<'playing' | 'done'>('playing');
  const timerRef = useRef<number | null>(null);
  const scoreRef = useRef(0);

  const spawnBalloons = () => {
    const items: BalloonItem[] = Array.from({ length: TOTAL }, (_, i) => ({
      id: i,
      x: 8 + (i * (84 / TOTAL)),
      popped: false,
      speed: 6 + Math.random() * 7,
      color: COLORS[i % COLORS.length],
      size: 36 + Math.random() * 20,
      offset: Math.random() * 100,
    }));
    setBalloons(items);
  };

  useEffect(() => {
    spawnBalloons();
    timerRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(timerRef.current!);
          setPhase('done');
          onComplete(scoreRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, []);

  const popBalloon = (id: number) => {
    setBalloons((prev) => {
      const balloon = prev.find((b) => b.id === id);
      if (!balloon || balloon.popped) return prev;
      const next = prev.map((b) => b.id === id ? { ...b, popped: true } : b);
      const newScore = scoreRef.current + 1;
      scoreRef.current = newScore;
      setScore(newScore);
      if (newScore >= TOTAL) {
        window.clearInterval(timerRef.current!);
        setPhase('done');
        onComplete(newScore);
      }
      return next;
    });
  };

  const restart = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(TIME_LIMIT);
    setPhase('playing');
    spawnBalloons();
    timerRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(timerRef.current!);
          setPhase('done');
          onComplete(scoreRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const pct = (timeLeft / TIME_LIMIT) * 100;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: 'linear-gradient(180deg, #FBEAEC 0%, #FFF5F5 100%)' }}>
      {/* Header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,252,248,0.88)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(199,125,145,0.2)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--dark-plum)' }}>🎈 Pop {TARGET} Balloons!</span>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--deep-berry)', fontWeight: 600 }}>Score: {score}/{TOTAL}</span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: timeLeft <= 10 ? '#C77D91' : 'var(--text-muted)' }}>{timeLeft}s</span>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '0.3rem 0.7rem', fontSize: '0.72rem' }}>✕ Exit</button>
        </div>
      </div>

      {/* Timer bar */}
      <div style={{ position: 'absolute', top: '52px', left: 0, right: 0, height: '3px', background: 'rgba(233,170,185,0.3)', zIndex: 10 }}>
        <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg,#E9AAB9,#A94F69)', transition: 'width 1s linear' }} />
      </div>

      {/* Balloon area */}
      <div style={{ position: 'absolute', inset: 0, top: '56px' }}>
        {balloons.map((b) => (
          <motion.button
            key={b.id}
            aria-label={`Pop balloon ${b.id + 1}`}
            onClick={() => popBalloon(b.id)}
            animate={b.popped ? { scale: 0, opacity: 0 } : { y: [0, -8, 0], transition: { duration: b.speed, repeat: Infinity, ease: 'easeInOut', delay: b.offset * 0.06 } }}
            initial={{ opacity: 1, scale: 1 }}
            transition={b.popped ? { duration: 0.2 } : {}}
            disabled={b.popped || phase === 'done'}
            style={{
              position: 'absolute',
              left: `${b.x}%`,
              top: `${15 + (b.id % 4) * 18}%`,
              width: `${b.size}px`,
              height: `${b.size * 1.2}px`,
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              background: `radial-gradient(circle at 35% 32%, rgba(255,252,248,0.6), ${b.color})`,
              border: 'none',
              cursor: b.popped ? 'default' : 'pointer',
              boxShadow: `0 6px 18px -6px rgba(169,79,105,0.3)`,
              transform: 'translateX(-50%)',
            }}
          />
        ))}
      </div>

      {/* Done overlay */}
      <AnimatePresence>
        {phase === 'done' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,245,245,0.92)', backdropFilter: 'blur(8px)', zIndex: 20, flexDirection: 'column', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
            <Trophy size={36} color="#D8B58A" />
            <p className="eyebrow">Result</p>
            <p className="display-title" style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)' }}>
              {score >= TOTAL ? '🎉 Perfect Score!' : score >= TARGET ? '✦ Wonderful!' : 'Good Try!'}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>You popped <strong>{score}</strong> balloon{score !== 1 ? 's' : ''}!</p>
            {score >= TARGET && <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.2rem', color: 'var(--deep-berry)' }}>"Here's your first little surprise!"</p>}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {score < TARGET && <button onClick={restart} className="btn-luxury">Try Again <RotateCcw size={14} /></button>}
              {score >= TARGET && <button onClick={() => onComplete(score)} className="btn-luxury">Collect Reward 🎈</button>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
