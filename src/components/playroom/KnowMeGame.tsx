import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Check, X } from 'lucide-react';
import { KnowMeQuestion } from '../../config/playroom';

interface KnowMeGameProps {
  questions: KnowMeQuestion[];
  playerOneLabel: string;
  playerTwoLabel: string;
  onComplete: () => void;
}

type Phase = 'player-one' | 'player-two' | 'results';

export const KnowMeGame: React.FC<KnowMeGameProps> = ({
  questions,
  playerOneLabel,
  playerTwoLabel,
  onComplete,
}) => {
  const [phase, setPhase] = useState<Phase>('player-one');
  const [answersOne, setAnswersOne] = useState<string[]>(Array(questions.length).fill(''));
  const [answersTwo, setAnswersTwo] = useState<string[]>(Array(questions.length).fill(''));

  const matches = questions.map((_, i) => {
    const a = answersOne[i].trim().toLowerCase();
    const b = answersTwo[i].trim().toLowerCase();
    return a.length > 0 && b.length > 0 && a === b;
  });
  const matchCount = matches.filter(Boolean).length;

  const handleSubmitOne = () => {
    if (answersOne.some((a) => a.trim() === '')) return;
    setPhase('player-two');
  };

  const handleSubmitTwo = () => {
    if (answersTwo.some((a) => a.trim() === '')) return;
    setPhase('results');
    onComplete();
  };

  const handleRestart = () => {
    setPhase('player-one');
    setAnswersOne(Array(questions.length).fill(''));
    setAnswersTwo(Array(questions.length).fill(''));
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.65rem 0.9rem',
    borderRadius: '10px',
    border: '1px solid var(--border-hairline)',
    background: '#FFFCF8',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    color: 'var(--dark-plum)',
    outline: 'none',
  };

  if (phase === 'results') {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
            Results
          </p>
          <p
            className="display-title"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', marginBottom: '0.35rem' }}
          >
            {matchCount} of {questions.length} matched!
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {matchCount === questions.length
              ? '✦ Perfect score — you know each other so well!'
              : matchCount >= 4
              ? 'Wonderful! You two are very in sync.'
              : matchCount >= 2
              ? 'A lovely connection — keep discovering each other.'
              : 'More adventures await — you are just getting started!'}
          </p>
        </div>

        <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {questions.map((q, i) => (
            <div
              key={q.id}
              style={{
                padding: '0.85rem 1.1rem',
                borderRadius: '14px',
                background: matches[i] ? 'rgba(247,221,227,0.42)' : '#FFFCF8',
                border: matches[i]
                  ? '1px solid var(--border-gold)'
                  : '1px solid var(--border-hairline)',
              }}
            >
              <p
                style={{
                  fontSize: '0.78rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--deep-berry)',
                  marginBottom: '0.5rem',
                }}
              >
                {q.question}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.95rem', color: 'var(--dark-plum)' }}>
                  <strong>{playerOneLabel}:</strong> {answersOne[i] || '—'}
                </span>
                <span>
                  {matches[i] ? (
                    <Check size={18} color="#A94F69" />
                  ) : (
                    <X size={18} color="rgba(57,35,47,0.3)" />
                  )}
                </span>
                <span style={{ fontSize: '0.95rem', color: 'var(--dark-plum)', textAlign: 'right' }}>
                  <strong>{playerTwoLabel}:</strong> {answersTwo[i] || '—'}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button type="button" onClick={handleRestart} className="btn-ghost">
            <RotateCcw size={13} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
            Play Again
          </button>
        </div>
      </motion.div>
    );
  }

  const isPlayerOne = phase === 'player-one';
  const currentAnswers = isPlayerOne ? answersOne : answersTwo;
  const setCurrentAnswers = isPlayerOne ? setAnswersOne : setAnswersTwo;
  const label = isPlayerOne ? playerOneLabel : playerTwoLabel;
  const submitLabel = isPlayerOne ? `Next — ${playerTwoLabel}'s turn` : 'See Results';
  const handleSubmit = isPlayerOne ? handleSubmitOne : handleSubmitTwo;
  const canSubmit = currentAnswers.every((a) => a.trim() !== '');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={phase}
        initial={{ opacity: 0, x: isPlayerOne ? 0 : 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -18 }}
        transition={{ duration: 0.32 }}
      >
        <div
          style={{
            padding: '0.65rem 1.1rem',
            borderRadius: '10px',
            background: 'var(--blush)',
            marginBottom: '1.25rem',
            fontSize: '0.84rem',
            color: 'var(--dark-plum)',
          }}
        >
          <strong>{label}</strong> — fill in your answers.{' '}
          {!isPlayerOne && `(${playerOneLabel} — look away! 🙈)`}
        </div>

        <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '1.5rem' }}>
          {questions.map((q, i) => (
            <div key={q.id}>
              <label
                htmlFor={`km-${phase}-${i}`}
                style={{
                  display: 'block',
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: 'var(--deep-berry)',
                  marginBottom: '0.3rem',
                  letterSpacing: '0.08em',
                }}
              >
                {q.question}
              </label>
              <input
                id={`km-${phase}-${i}`}
                type="text"
                value={currentAnswers[i]}
                onChange={(e) => {
                  const copy = [...currentAnswers];
                  copy[i] = e.target.value;
                  setCurrentAnswers(copy);
                }}
                placeholder={isPlayerOne ? q.placeholderA : q.placeholderB}
                style={inputStyle}
                autoComplete="off"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="btn-luxury"
          style={{ opacity: canSubmit ? 1 : 0.5, cursor: canSubmit ? 'pointer' : 'default' }}
        >
          {submitLabel}
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
