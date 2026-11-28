import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, ChevronDown, ArrowRight, Sparkles, Check } from 'lucide-react';
import { playroomConfig } from '../../config/playroom';
import { ThisOrThatGame } from './ThisOrThatGame';
import { MemoryMatchGame } from './MemoryMatchGame';
import { KnowMeGame } from './KnowMeGame';
import { MysteryBoxesGame } from './MysteryBoxesGame';
import { WouldYouRatherGame } from './WouldYouRatherGame';

type GameId = 'tot' | 'memory' | 'knowme' | 'mystery' | 'wyr';

interface Game {
  id: GameId;
  number: string;
  title: string;
  description: string;
}

const GAMES: Game[] = [
  { id: 'tot', number: '01', title: 'This or That', description: 'Make quick-fire choices to reveal your aesthetic.' },
  { id: 'memory', number: '02', title: 'Memory Match', description: 'Flip and find matching pairs of floral illustrations.' },
  { id: 'knowme', number: '03', title: 'How Well Do You Know Me?', description: 'A two-player quiz to compare answers.' },
  { id: 'mystery', number: '04', title: 'Mystery Gift Boxes', description: 'Open each gift box for a randomized surprise.' },
  { id: 'wyr', number: '05', title: 'Would You Rather?', description: 'Choose between two charming scenarios.' },
];

interface PlayroomSectionProps {
  recipientName: string;
  onAllComplete: () => void;
}

export const PlayroomSection: React.FC<PlayroomSectionProps> = ({
  recipientName,
  onAllComplete,
}) => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [completedGames, setCompletedGames] = useState<Set<GameId>>(new Set());
  const [showCompletion, setShowCompletion] = useState(false);

  const markComplete = useCallback(
    (id: GameId) => {
      setCompletedGames((prev) => {
        const next = new Set(prev);
        next.add(id);
        if (next.size === GAMES.length) {
          window.setTimeout(() => setShowCompletion(true), 450);
        }
        return next;
      });
    },
    []
  );

  const allDone = completedGames.size === GAMES.length;

  return (
    <section
      id="playroom"
      aria-labelledby="playroom-heading"
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 11vw, 8.5rem) 0',
        background:
          'radial-gradient(circle at 50% 20%, #FFFCF8 0%, #FFF5F5 55%, #FBEAEC 100%)',
        borderTop: '1px solid var(--border-hairline)',
      }}
    >
      <div className="container" style={{ maxWidth: '840px' }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.85rem',
            }}
          >
            <Gamepad2 size={16} color="#A94F69" strokeWidth={1.5} />
            <span className="eyebrow">{playroomConfig.eyebrow}</span>
          </div>
          <h2
            id="playroom-heading"
            className="display-title"
            style={{
              fontSize: 'var(--text-section)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            {playroomConfig.heading}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-editorial)',
              fontStyle: 'italic',
              fontSize: 'clamp(1rem, 1.8vw, 1.3rem)',
              color: 'var(--text-secondary)',
              maxWidth: '540px',
              marginInline: 'auto',
            }}
          >
            {playroomConfig.subtitle}
          </p>

          {/* Progress Chips */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginTop: '1.5rem',
            }}
          >
            {GAMES.map((g) => {
              const done = completedGames.has(g.id);
              return (
                <span
                  key={g.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.74rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    background: done ? 'var(--blush)' : 'rgba(255,252,248,0.65)',
                    border: done ? '1px solid var(--border-gold)' : '1px solid var(--border-hairline)',
                    color: done ? 'var(--deep-berry)' : 'var(--text-muted)',
                    fontWeight: done ? 500 : 400,
                    transition: 'all 300ms ease',
                  }}
                >
                  {done && <Check size={11} color="#A94F69" />}
                  {g.title}
                </span>
              );
            })}
          </div>
        </motion.div>

        {/* Game Accordion */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {GAMES.map((game, idx) => {
            const isOpen = activeGame === game.id;
            const isDone = completedGames.has(game.id);

            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                style={{
                  borderRadius: '20px',
                  border: isOpen
                    ? '1.5px solid var(--deep-berry)'
                    : isDone
                    ? '1px solid var(--border-gold)'
                    : '1px solid var(--border-hairline)',
                  background: '#FFFCF8',
                  boxShadow: isOpen ? 'var(--shadow-card)' : 'var(--shadow-soft)',
                  overflow: 'hidden',
                  transition: 'border-color 300ms ease, box-shadow 300ms ease',
                }}
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`game-panel-${game.id}`}
                  onClick={() => setActiveGame(isOpen ? null : game.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 'clamp(1rem, 2.5vw, 1.4rem) clamp(1.1rem, 3vw, 1.7rem)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1, minWidth: 0 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.05rem',
                        fontStyle: 'italic',
                        color: isDone ? 'var(--deep-berry)' : 'rgba(57,35,47,0.35)',
                        flexShrink: 0,
                      }}
                    >
                      {isDone ? '✦' : game.number}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <p
                        style={{
                          fontFamily: 'var(--font-editorial)',
                          fontSize: 'clamp(1rem, 2vw, 1.3rem)',
                          fontWeight: 400,
                          color: 'var(--dark-plum)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {game.title}
                      </p>
                      <p
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--text-muted)',
                          marginTop: '0.1rem',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {game.description}
                      </p>
                    </div>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.28 }}
                    style={{ flexShrink: 0 }}
                  >
                    <ChevronDown size={18} color="var(--text-muted)" />
                  </motion.div>
                </button>

                {/* Accordion Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`game-panel-${game.id}`}
                      role="region"
                      aria-label={game.title}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: 'clamp(0.75rem, 2.5vw, 1.25rem) clamp(1.1rem, 3vw, 1.7rem) clamp(1.4rem, 3vw, 1.9rem)',
                          borderTop: '1px solid var(--border-hairline)',
                        }}
                      >
                        {game.id === 'tot' && (
                          <ThisOrThatGame
                            questions={playroomConfig.thisOrThat}
                            recipientName={recipientName}
                            onComplete={() => markComplete('tot')}
                          />
                        )}
                        {game.id === 'memory' && (
                          <MemoryMatchGame onComplete={() => markComplete('memory')} />
                        )}
                        {game.id === 'knowme' && (
                          <KnowMeGame
                            questions={playroomConfig.knowMe.questions}
                            playerOneLabel={playroomConfig.knowMe.playerOneLabel}
                            playerTwoLabel={playroomConfig.knowMe.playerTwoLabel}
                            onComplete={() => markComplete('knowme')}
                          />
                        )}
                        {game.id === 'mystery' && (
                          <MysteryBoxesGame
                            surprises={playroomConfig.mysterySurprises}
                            onComplete={() => markComplete('mystery')}
                          />
                        )}
                        {game.id === 'wyr' && (
                          <WouldYouRatherGame
                            questions={playroomConfig.wouldYouRather}
                            onComplete={() => markComplete('wyr')}
                          />
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* All-Games Completion Banner */}
        <AnimatePresence>
          {showCompletion && allDone && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{
                marginTop: '2.5rem',
                padding: 'clamp(2rem, 5vw, 3rem)',
                borderRadius: '24px',
                background: 'linear-gradient(145deg, #FFF5F5 0%, #FBEAEC 100%)',
                border: '1px solid var(--border-gold)',
                boxShadow: 'var(--shadow-card)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: 'var(--deep-berry)',
                  marginBottom: '0.75rem',
                }}
              >
                <Sparkles size={16} />
                <span className="eyebrow">YOU COMPLETED THE LITTLE PLAYROOM!</span>
                <Sparkles size={16} />
              </div>
              <p
                className="display-title"
                style={{
                  fontSize: 'clamp(1.5rem, 3.2vw, 2.4rem)',
                  fontStyle: 'italic',
                  marginBottom: '1.5rem',
                }}
              >
                Your final surprise is waiting, {recipientName}.
              </p>
              <button
                type="button"
                onClick={onAllComplete}
                className="btn-luxury"
              >
                <span>Continue to Your Final Surprise</span>
                <ArrowRight size={15} strokeWidth={1.7} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
