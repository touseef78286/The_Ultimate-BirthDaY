import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface RingOfWishesProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

interface Ring { id: number; x: number; y: number; vx: number; vy: number; active: boolean; }
interface Target { id: number; x: number; y: number; points: number; label: string; hit: boolean; }

const RINGS_TOTAL = 5;
const TARGET_SCORE = 30;

function createTargets(): Target[] {
  return [
    { id: 0, x: 20, y: 35, points: 5, label: '5', hit: false },
    { id: 1, x: 50, y: 28, points: 10, label: '10', hit: false },
    { id: 2, x: 80, y: 35, points: 5, label: '5', hit: false },
    { id: 3, x: 35, y: 55, points: 8, label: '8', hit: false },
    { id: 4, x: 65, y: 55, points: 8, label: '8', hit: false },
    { id: 5, x: 50, y: 70, points: 15, label: '15★', hit: false },
  ];
}

export const RingOfWishes: React.FC<RingOfWishesProps> = ({ onComplete, onClose }) => {
  const [rings, setRings] = useState(RINGS_TOTAL);
  const [score, setScore] = useState(0);
  const [targets, setTargets] = useState<Target[]>(() => createTargets());
  const [activeRings, setActiveRings] = useState<Ring[]>([]);
  const [aiming, setAiming] = useState(false);
  const [aimStart, setAimStart] = useState({ x: 0, y: 0 });
  const [aimCurrent, setAimCurrent] = useState({ x: 0, y: 0 });
  const [phase, setPhase] = useState<'playing' | 'done'>('playing');
  const nextId = useRef(0);
  const areaRef = useRef<HTMLDivElement>(null);

  const getRelPos = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = areaRef.current!.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    return { x: ((clientX - rect.left) / rect.width) * 100, y: ((clientY - rect.top) / rect.height) * 100 };
  };

  const startAim = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (rings <= 0 || phase !== 'playing') return;
    const pos = getRelPos(e);
    setAiming(true);
    setAimStart(pos);
    setAimCurrent(pos);
  }, [rings, phase]);

  const updateAim = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!aiming) return;
    setAimCurrent(getRelPos(e));
  }, [aiming]);

  const throwRing = useCallback(() => {
    if (!aiming || rings <= 0) return;
    setAiming(false);
    const dx = aimStart.x - aimCurrent.x;
    const dy = aimStart.y - aimCurrent.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 3) return;
    const speed = Math.min(dist * 0.18, 4.5);
    const vx = (dx / dist) * speed;
    const vy = (dy / dist) * speed;
    const newRing: Ring = { id: nextId.current++, x: aimStart.x, y: aimStart.y + 15, vx, vy, active: true };
    setRings((r) => r - 1);

    // Animate ring
    let frame = 0;
    let rx = newRing.x;
    let ry = newRing.y;
    let rvx = newRing.vx;
    let rvy = newRing.vy;

    const animate = () => {
      frame++;
      rvy += 0.08; // gravity
      rx += rvx;
      ry -= rvy;

      setActiveRings((prev) => prev.map((r) => r.id === newRing.id ? { ...r, x: rx, y: ry } : r));

      // Check hits
      let hit = false;
      setTargets((prev) => {
        const updated = prev.map((t) => {
          if (!t.hit && Math.abs(t.x - rx) < 7 && Math.abs(t.y - ry) < 7) {
            hit = true;
            setScore((s) => {
              const ns = s + t.points;
              if (ns >= TARGET_SCORE || (rings <= 1 && frame > 5)) {
                window.setTimeout(() => { setPhase('done'); onComplete(ns); }, 400);
              }
              return ns;
            });
            return { ...t, hit: true };
          }
          return t;
        });
        return updated;
      });

      if (hit || rx < -10 || rx > 110 || ry > 110 || frame > 120) {
        setActiveRings((prev) => prev.filter((r) => r.id !== newRing.id));
        // check if no rings left
        if (rings <= 1) {
          window.setTimeout(() => { setPhase((p) => { if (p === 'playing') { onComplete(score); return 'done'; } return p; }); }, 600);
        }
        return;
      }
      requestAnimationFrame(animate);
    };

    setActiveRings((prev) => [...prev, newRing]);
    requestAnimationFrame(animate);
  }, [aiming, aimStart, aimCurrent, rings, score]);

  const restart = () => {
    setRings(RINGS_TOTAL);
    setScore(0);
    setTargets(createTargets());
    setActiveRings([]);
    setPhase('playing');
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(180deg,#FFF5F5,#FBEAEC)', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,252,248,0.9)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(199,125,145,0.2)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--dark-plum)' }}>💍 Score {TARGET_SCORE} Points!</span>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ color: 'var(--deep-berry)', fontWeight: 600 }}>Score: {score}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Rings: {rings}</span>
          <button onClick={onClose} className="btn-ghost" style={{ padding: '0.3rem 0.7rem', fontSize: '0.72rem' }}>✕</button>
        </div>
      </div>

      {/* Play area */}
      <div ref={areaRef} onMouseDown={startAim} onMouseMove={updateAim} onMouseUp={throwRing} onTouchStart={startAim} onTouchMove={updateAim} onTouchEnd={throwRing}
        style={{ position: 'absolute', inset: 0, top: '56px', cursor: rings > 0 && phase === 'playing' ? 'crosshair' : 'default', userSelect: 'none', touchAction: 'none' }}>

        {/* Stall decoration */}
        <div style={{ position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--deep-berry)', opacity: 0.7 }}>Ring Toss</div>
        </div>

        {/* Targets (bottles) */}
        {targets.map((t) => (
          <div key={t.id} style={{ position: 'absolute', left: `${t.x}%`, top: `${t.y}%`, transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
            <div style={{ width: '36px', height: '48px', borderRadius: '6px 6px 10px 10px', background: t.hit ? 'rgba(216,181,138,0.3)' : 'linear-gradient(180deg,rgba(233,170,185,0.9),rgba(199,125,145,0.9))', border: `1px solid ${t.hit ? 'rgba(216,181,138,0.5)' : '#A94F69'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: t.hit ? 'none' : '0 4px 12px rgba(169,79,105,0.3)', opacity: t.hit ? 0.4 : 1 }}>
              <span style={{ fontSize: '0.68rem', color: '#FFFCF8', fontWeight: 600 }}>{t.label}</span>
            </div>
          </div>
        ))}

        {/* Flying rings */}
        {activeRings.map((r) => (
          <div key={r.id} style={{ position: 'absolute', left: `${r.x}%`, top: `${r.y}%`, transform: 'translate(-50%,-50%)', width: '28px', height: '28px', borderRadius: '50%', border: '3px solid #D8B58A', background: 'rgba(216,181,138,0.2)', boxShadow: '0 0 8px rgba(216,181,138,0.5)', pointerEvents: 'none' }} />
        ))}

        {/* Aim guide */}
        {aiming && rings > 0 && (
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <line x1={`${aimStart.x}%`} y1={`${aimStart.y + 15}%`} x2={`${aimStart.x + (aimStart.x - aimCurrent.x) * 0.5}%`} y2={`${aimStart.y + 15 - (aimStart.y - aimCurrent.y) * 0.5}%`} stroke="rgba(216,181,138,0.6)" strokeWidth="2" strokeDasharray="6,4" />
          </svg>
        )}

        {/* Throw from zone indicator */}
        <div style={{ position: 'absolute', bottom: '5%', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', textAlign: 'center' }}>
          {rings > 0 ? 'Drag & release to throw' : 'No rings left'}
        </div>
      </div>

      <AnimatePresence>
        {phase === 'done' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', inset: 0, zIndex: 20, background: 'rgba(255,245,245,0.94)', backdropFilter: 'blur(8px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', textAlign: 'center', padding: '2rem' }}>
            {score >= TARGET_SCORE ? (
              <>
                <p className="display-title" style={{ fontSize: 'clamp(1.4rem,3vw,2rem)' }}>💍 Target Reached! {score} pts</p>
                <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.2rem', color: 'var(--deep-berry)' }}>"You make even the little moments special."</p>
                <button onClick={() => onComplete(score)} className="btn-luxury">Collect Magical Flower 🌸</button>
              </>
            ) : (
              <>
                <p className="display-title" style={{ fontSize: '1.6rem' }}>Score: {score} pts</p>
                <p style={{ color: 'var(--text-secondary)' }}>Need {TARGET_SCORE} to win. Try again?</p>
                <button onClick={restart} className="btn-luxury"><RotateCcw size={14} style={{ marginRight: '0.4rem' }} />Try Again</button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
