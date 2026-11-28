import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

interface MemoryMazeProps {
  onComplete: (score: number) => void;
  onClose: () => void;
}

type Dir = 'up' | 'down' | 'left' | 'right';

interface PlayerPos { r: number; c: number; }

// 10×14 maze: 0=path, 1=wall, S=star, E=exit
const MAZE_COLS = 12;
const MAZE_ROWS = 10;
const CELL = 42;

// Build a simple maze procedurally
function buildMaze(): number[][] {
  const grid = Array.from({ length: MAZE_ROWS }, () => Array(MAZE_COLS).fill(1));
  // Carve using simple recursive back-tracker seed pattern
  function carve(r: number, c: number) {
    const dirs: [number, number][] = [[0, 2], [0, -2], [2, 0], [-2, 0]];
    for (let i = dirs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [dirs[i], dirs[j]] = [dirs[j], dirs[i]];
    }
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr > 0 && nr < MAZE_ROWS - 1 && nc > 0 && nc < MAZE_COLS - 1 && grid[nr][nc] === 1) {
        grid[r + dr / 2][c + dc / 2] = 0;
        grid[nr][nc] = 0;
        carve(nr, nc);
      }
    }
  }
  grid[1][1] = 0;
  carve(1, 1);
  // ensure exit
  grid[MAZE_ROWS - 2][MAZE_COLS - 2] = 0;
  grid[MAZE_ROWS - 2][MAZE_COLS - 3] = 0;
  return grid;
}

const STAR_POSITIONS: PlayerPos[] = [
  { r: 1, c: MAZE_COLS - 3 },
  { r: MAZE_ROWS - 3, c: 2 },
  { r: Math.floor(MAZE_ROWS / 2), c: Math.floor(MAZE_COLS / 2) },
];

export const MemoryMaze: React.FC<MemoryMazeProps> = ({ onComplete, onClose }) => {
  const [maze] = useState<number[][]>(() => buildMaze());
  const [player, setPlayer] = useState<PlayerPos>({ r: 1, c: 1 });
  const [collectedStars, setCollectedStars] = useState<boolean[]>([false, false, false]);
  const [won, setWon] = useState(false);

  const movePlayer = useCallback((dir: Dir) => {
    setPlayer((prev) => {
      let nr = prev.r;
      let nc = prev.c;
      if (dir === 'up') nr--;
      if (dir === 'down') nr++;
      if (dir === 'left') nc--;
      if (dir === 'right') nc++;
      if (nr < 0 || nr >= MAZE_ROWS || nc < 0 || nc >= MAZE_COLS) return prev;
      if (maze[nr][nc] === 1) return prev;
      return { r: nr, c: nc };
    });
  }, [maze]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const map: Record<string, Dir> = {
        ArrowUp: 'up', w: 'up', W: 'up',
        ArrowDown: 'down', s: 'down', S: 'down',
        ArrowLeft: 'left', a: 'left', A: 'left',
        ArrowRight: 'right', d: 'right', D: 'right',
      };
      if (map[e.key]) { e.preventDefault(); movePlayer(map[e.key]); }
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, [movePlayer]);

  // star + exit check
  useEffect(() => {
    const nextStars = [...collectedStars];
    let changed = false;
    STAR_POSITIONS.forEach((sp, i) => {
      if (!nextStars[i] && sp.r === player.r && sp.c === player.c) {
        nextStars[i] = true;
        changed = true;
      }
    });
    if (changed) setCollectedStars(nextStars);
    if (player.r === MAZE_ROWS - 2 && player.c === MAZE_COLS - 2 && nextStars.every(Boolean)) {
      setWon(true);
      onComplete(3);
    }
  }, [player]);

  const reset = () => {
    setPlayer({ r: 1, c: 1 });
    setCollectedStars([false, false, false]);
    setWon(false);
  };

  const starCountDone = collectedStars.filter(Boolean).length;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(180deg,#2A1A24,#3C2434)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(44,26,38,0.85)', zIndex: 10 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: '#FFFCF8' }}>⭐ Memory Maze — Collect {STAR_POSITIONS.length} Stars</span>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span style={{ color: '#D8B58A' }}>⭐ {starCountDone}/{STAR_POSITIONS.length}</span>
          <button onClick={reset} style={{ background: 'rgba(255,252,248,0.15)', border: '1px solid rgba(255,252,248,0.25)', color: '#FFFCF8', borderRadius: '9999px', padding: '0.25rem 0.65rem', cursor: 'pointer', fontSize: '0.72rem' }}><RotateCcw size={12} /></button>
          <button onClick={onClose} style={{ background: 'rgba(255,252,248,0.15)', border: '1px solid rgba(255,252,248,0.25)', color: '#FFFCF8', borderRadius: '9999px', padding: '0.25rem 0.65rem', cursor: 'pointer', fontSize: '0.72rem' }}>✕</button>
        </div>
      </div>

      {/* Maze grid */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', overflow: 'auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${MAZE_COLS}, ${CELL}px)`, gridTemplateRows: `repeat(${MAZE_ROWS}, ${CELL}px)`, gap: '1px', background: '#1A0F17' }}>
          {maze.map((row, r) =>
            row.map((cell, c) => {
              const isPlayer = player.r === r && player.c === c;
              const starIdx = STAR_POSITIONS.findIndex((s) => s.r === r && s.c === c);
              const hasStar = starIdx >= 0 && !collectedStars[starIdx];
              const isExit = r === MAZE_ROWS - 2 && c === MAZE_COLS - 2;
              return (
                <div key={`${r}-${c}`} style={{
                  width: CELL, height: CELL,
                  background: cell === 1 ? 'rgba(169,79,105,0.35)' : 'rgba(255,245,245,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '3px',
                  boxShadow: isExit ? 'inset 0 0 12px rgba(216,181,138,0.6)' : 'none',
                  border: isExit ? '1px solid rgba(216,181,138,0.5)' : 'none',
                }}>
                  {isPlayer && <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'radial-gradient(circle,#F7DDE3,#C77D91)', boxShadow: '0 0 10px rgba(247,221,227,0.9)', zIndex: 2 }} />}
                  {!isPlayer && hasStar && <span style={{ fontSize: '1.1rem', filter: 'drop-shadow(0 0 6px #D8B58A)' }}>⭐</span>}
                  {!isPlayer && isExit && starCountDone === STAR_POSITIONS.length && <span style={{ fontSize: '1.1rem', filter: 'drop-shadow(0 0 8px #D8B58A)' }}>🚪</span>}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Mobile D-pad */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '0.5rem 0 0.75rem', gap: '0' }}>
        {(['up', 'left', 'down', 'right'] as Dir[]).map((d) => {
          const arrows: Record<Dir, string> = { up: '▲', down: '▼', left: '◀', right: '▶' };
          return (
            <button key={d} onPointerDown={() => movePlayer(d)} style={{ width: 44, height: 44, background: 'rgba(255,252,248,0.15)', border: '1px solid rgba(255,252,248,0.25)', color: '#FFFCF8', borderRadius: '10px', cursor: 'pointer', fontSize: '1.1rem', margin: '2px', touchAction: 'none' }}>
              {arrows[d]}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {won && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', inset: 0, zIndex: 20, background: 'rgba(44,26,38,0.92)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: '#FFFCF8', textAlign: 'center', padding: '2rem' }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: '#D8B58A' }}>⭐⭐⭐</p>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.3rem', color: '#E9AAB9' }}>"Some journeys are better because of the people in them."</p>
            <button onClick={() => onComplete(3)} className="btn-luxury">Collect Three Stars ⭐</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
