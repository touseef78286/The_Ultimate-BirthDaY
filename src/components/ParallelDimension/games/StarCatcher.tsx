import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface StarCatcherProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

interface StarItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  isGold: boolean;
  caught: boolean;
}

const TIME_LIMIT = 30;
const TARGET = 15;
const STAR_INTERVAL = 900;

export const StarCatcher: React.FC<StarCatcherProps> = ({ onComplete, onClose }) => {
  const [stars, setStars] = useState<StarItem[]>([]);
  const [basketX, setBasketX] = useState(50);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [phase, setPhase] = useState<'playing' | 'done'>('playing');
  const scoreRef = useRef(0);
  const nextId = useRef(0);
  const areaRef = useRef<HTMLDivElement>(null);
  const keyState = useRef<Record<string, boolean>>({});

  // keyboard basket movement
  useEffect(() => {
    const down = (e: KeyboardEvent) => { keyState.current[e.key] = true; };
    const up = (e: KeyboardEvent) => { keyState.current[e.key] = false; };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  // basket movement loop
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setBasketX((x) => {
        const left = keyState.current['ArrowLeft'] || keyState.current['a'] || keyState.current['A'];
        const right = keyState.current['ArrowRight'] || keyState.current['d'] || keyState.current['D'];
        if (left) return Math.max(5, x - 3.5);
        if (right) return Math.min(95, x + 3.5);
        return x;
      });
    }, 30);
    return () => window.clearInterval(id);
  }, [phase]);

  // stars spawn
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setStars((prev) => {
        const newStar: StarItem = {
          id: nextId.current++,
          x: 5 + Math.random() * 90,
          y: 0,
          speed: 1.5 + Math.random() * 2.2,
          isGold: Math.random() < 0.25,
          caught: false,
        };
        return [...prev.filter((s) => s.y < 100 && !s.caught), newStar];
      });
    }, STAR_INTERVAL);
    return () => window.clearInterval(id);
  }, [phase]);

  // fall + catch check
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setStars((prev) => {
        const updated = prev.map((s) => {
          if (s.caught) return s;
          const newY = s.y + s.speed;
          // catch zone: y 83-95, x within 10% of basket
          if (newY >= 83 && newY <= 97 && Math.abs(s.x - basketX) < 11) {
            const pts = s.isGold ? 2 : 1;
            scoreRef.current += pts;
            setScore(scoreRef.current);
            if (scoreRef.current >= TARGET) setPhase('done');
            return { ...s, y: newY, caught: true };
          }
          return { ...s, y: newY };
        }).filter((s) => s.y < 102);
        return updated;
      });
    }, 40);
    return () => window.clearInterval(id);
  }, [phase, basketX]);

  // countdown
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { setPhase('done'); onComplete(scoreRef.current); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') onComplete(scoreRef.current);
  }, [phase]);

  const restart = () => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(TIME_LIMIT);
    setStars([]);
    setBasketX(50);
    setPhase('playing');
  };

  const handleTouch = useCallback((e: React.TouchEvent) => {
    if (!areaRef.current) return;
    const rect = areaRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const pct = ((touch.clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(5, Math.min(95, pct)));
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: 'linear-gradient(180deg, #2C1A26 0%, #3D2535 40%, #553345 100%)' }}>
      {/* Stars bg */}
      {Array.from({ length: 24 }, (_, i) => (
        <motion.span key={i} animate={{ opacity: [0.2, 0.9, 0.2] }} transition={{ duration: 2 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
          style={{ position: 'absolute', top: `${(i * 7.3) % 65}%`, left: `${(i * 11.7) % 98}%`, width: '3px', height: '3px', borderRadius: '50%', background: i % 5 === 0 ? '#D8B58A' : '#FFFCF8', pointerEvents: 'none' }} />
      ))}

      {/* Header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(44,26,38,0.85)', backdropFilter: 'blur(8px)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#FFFCF8' }}>✨ Catch {TARGET} Stars!</span>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: '#D8B58A', fontWeight: 600 }}>{score}</span>
          <span style={{ color: timeLeft <= 10 ? '#E9AAB9' : '#FFFCF8' }}>{timeLeft}s</span>
          <button onClick={onClose} style={{ background: 'rgba(255,252,248,0.15)', border: '1px solid rgba(255,252,248,0.3)', color: '#FFFCF8', borderRadius: '9999px', padding: '0.3rem 0.7rem', cursor: 'pointer', fontSize: '0.72rem', letterSpacing: '0.12em' }}>✕</button>
        </div>
      </div>
      <div style={{ position: 'absolute', top: '52px', left: 0, right: 0, height: '3px', background: 'rgba(233,170,185,0.2)', zIndex: 10 }}>
        <div style={{ height: '100%', width: `${(timeLeft / TIME_LIMIT) * 100}%`, background: 'linear-gradient(90deg,#E9AAB9,#D8B58A)', transition: 'width 1s linear' }} />
      </div>

      {/* Play area */}
      <div ref={areaRef} onTouchMove={handleTouch} onMouseMove={(e) => { const r = areaRef.current!.getBoundingClientRect(); setBasketX(((e.clientX - r.left) / r.width) * 100); }}
        style={{ position: 'absolute', inset: 0, top: '56px', cursor: 'none', userSelect: 'none' }}>
        {/* Falling stars */}
        {stars.filter((s) => !s.caught).map((s) => (
          <div key={s.id} style={{ position: 'absolute', left: `${s.x}%`, top: `${s.y}%`, transform: 'translate(-50%,-50%)', fontSize: s.isGold ? '1.6rem' : '1.2rem', filter: s.isGold ? 'drop-shadow(0 0 8px #D8B58A)' : 'none', pointerEvents: 'none' }}>
            {s.isGold ? '⭐' : '✦'}
          </div>
        ))}
        {/* Basket */}
        <div style={{ position: 'absolute', bottom: '8%', left: `${basketX}%`, transform: 'translateX(-50%)', width: '80px', height: '36px', borderRadius: '0 0 24px 24px', background: 'linear-gradient(145deg, #F7DDE3, #E9AAB9)', border: '2px solid #C77D91', boxShadow: '0 4px 16px rgba(169,79,105,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'var(--dark-plum)' }}>🌸</div>
      </div>

      {/* Done */}
      <AnimatePresence>
        {phase === 'done' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', inset: 0, zIndex: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', background: 'rgba(44,26,38,0.92)', color: '#FFFCF8', textAlign: 'center', padding: '2rem' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: '#D8B58A' }}>✦ Stars Collected!</p>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255,252,248,0.85)' }}>You caught <strong>{score}</strong> star{score !== 1 ? 's' : ''}.</p>
            {score >= TARGET ? (
              <>
                <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.2rem', color: '#E9AAB9' }}>"Even the stars wanted to celebrate you."</p>
                <button onClick={() => onComplete(score)} className="btn-luxury">Collect Sawera Constellation ✨</button>
              </>
            ) : (
              <button onClick={restart} className="btn-ghost" style={{ color: '#FFFCF8', borderColor: 'rgba(255,252,248,0.3)' }}><RotateCcw size={14} style={{ marginRight: '0.4rem' }} />Try Again</button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
