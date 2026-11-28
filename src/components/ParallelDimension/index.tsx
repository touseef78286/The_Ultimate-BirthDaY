import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { adventureConfig } from '../../config/adventure';
import {
  loadAdventureProgress,
  saveAdventureProgress,
  resetAdventureProgress,
  markStallComplete,
  type AdventureProgress,
} from '../../utils/adventureState';
import { WorldScene } from './WorldScene';
import { AdventureHUD } from './AdventureHUD';
import { FinalSequence } from './FinalSequence';
import { BalloonFestival } from './games/BalloonFestival';
import { RingOfWishes } from './games/RingOfWishes';
import { DuckyPond } from './games/DuckyPond';
import { MemoryMaze } from './games/MemoryMaze';
import { StarCatcher } from './games/StarCatcher';
import { MagicGiftShop } from './games/MagicGiftShop';

type PortalPhase = 'idle' | 'transitioning' | 'world' | 'finale';

export function ParallelDimension() {
  const [portalPhase, setPortalPhase] = useState<PortalPhase>('idle');
  const [adventureProgress, setAdventureProgress] = useState<AdventureProgress>(() =>
    loadAdventureProgress()
  );
  const [drivingMode, setDrivingMode] = useState<'manual' | 'auto'>('manual');
  const [nearbyStall, setNearbyStall] = useState<number | null>(null);
  const [activeGame, setActiveGame] = useState<number | null>(null);
  const [voiceToast, setVoiceToast] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [highQuality, setHighQuality] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const isSmall = window.innerWidth < 768;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !isSmall && !prefersReduced;
  });

  const keyStateRef = useRef<Record<string, boolean>>({});
  const toastTimerRef = useRef<number | null>(null);

  // Persist progress
  useEffect(() => {
    saveAdventureProgress(adventureProgress);
  }, [adventureProgress]);

  // Keyboard driving controls
  useEffect(() => {
    if (portalPhase !== 'world' || activeGame !== null) {
      keyStateRef.current = {};
      return;
    }

    const handledKeys = new Set([
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'w',
      'W',
      'a',
      'A',
      's',
      'S',
      'd',
      'D',
    ]);

    const onKeyDown = (e: KeyboardEvent) => {
      if (handledKeys.has(e.key)) {
        e.preventDefault();
        keyStateRef.current[e.key] = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (handledKeys.has(e.key)) {
        keyStateRef.current[e.key] = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      keyStateRef.current = {};
    };
  }, [portalPhase, activeGame]);

  // Cleanup toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToastMessage = useCallback((msg: string) => {
    setVoiceToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setVoiceToast(null);
    }, 4500);
  }, []);

  const playVoiceOrFallback = useCallback(
    (key: keyof typeof adventureConfig.voiceAudio) => {
      const audioPath = adventureConfig.voiceAudio[key];
      const fallback = adventureConfig.voiceFallbackText[key];
      if (!audioPath) {
        showToastMessage(fallback);
        return;
      }
      try {
        const audio = new Audio(audioPath);
        audio.onerror = () => showToastMessage(fallback);
        audio.play().catch(() => showToastMessage(fallback));
      } catch {
        showToastMessage(fallback);
      }
    },
    [showToastMessage]
  );

  const handleEnterPortal = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setAdventureProgress((prev) => ({ ...prev, adventureStarted: true }));
    setPortalPhase('transitioning');
    window.setTimeout(
      () => {
        setPortalPhase('world');
      },
      prefersReduced ? 300 : 1800
    );
  }, []);

  const handleNearStall = useCallback((index: number | null) => {
    setNearbyStall((prev) => (prev === index ? prev : index));
  }, []);

  const handleReachStaircase = useCallback(() => {
    playVoiceOrFallback('finale');
    setPortalPhase('finale');
  }, [playVoiceOrFallback]);

  const handleGameComplete = useCallback(
    (stallIndex: number, score: number) => {
      const stall = adventureConfig.stalls[stallIndex];
      const next = markStallComplete(adventureProgress, stallIndex, stall.rewardId, score);
      setAdventureProgress(next);
      setActiveGame(null);

      const completedCount = next.completedStalls.filter(Boolean).length;
      if (stall.key === 'balloon') {
        playVoiceOrFallback('balloon');
      } else if (stall.key === 'ducky') {
        playVoiceOrFallback('ducky');
      } else if (completedCount === 3) {
        playVoiceOrFallback('milestone');
      } else if (completedCount === 6) {
        showToastMessage('All 6 stalls complete! Drive down the golden road to the staircase.');
      } else {
        showToastMessage(`Unlocked: ${stall.emoji} ${stall.rewardLabel}!`);
      }
    },
    [adventureProgress, playVoiceOrFallback, showToastMessage]
  );

  const handleConfirmReset = useCallback(() => {
    const fresh = resetAdventureProgress();
    setAdventureProgress(fresh);
    setActiveGame(null);
    setNearbyStall(null);
    setShowResetConfirm(false);
    if (portalPhase === 'finale') {
      setPortalPhase('world');
    }
  }, [portalPhase]);

  const setVirtualKey = (key: string, pressed: boolean) => {
    keyStateRef.current[key] = pressed;
  };

  const completedCount = adventureProgress.completedStalls.filter(Boolean).length;

  return (
    <section
      id="parallel-dimension"
      style={{
        padding: '96px 24px',
        background: 'linear-gradient(180deg, #FFF5F5 0%, #FBEAEC 50%, #FFF5F5 100%)',
        position: 'relative',
      }}
    >
      {/* Chapter Card inside existing website */}
      <div
        style={{
          maxWidth: 820,
          margin: '0 auto',
          background: '#FFFCF8',
          border: '1.5px solid rgba(233,170,185,0.55)',
          borderRadius: 28,
          padding: '56px 32px',
          textAlign: 'center',
          boxShadow: '0 24px 64px rgba(169,79,105,0.1)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 3,
            color: '#C77D91',
            marginBottom: 14,
          }}
        >
          THE PARALLEL DIMENSION
        </div>
        <h2
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(30px, 5vw, 48px)',
            fontWeight: 700,
            color: '#39232F',
            margin: '0 0 12px',
            lineHeight: 1.15,
          }}
        >
          READY FOR AN ADVENTURE?
        </h2>
        <p
          style={{
            fontFamily: 'Playfair Display, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(15px, 2.2vw, 19px)',
            color: '#A94F69',
            maxWidth: 520,
            margin: '0 auto 28px',
            lineHeight: 1.6,
          }}
        >
          There is another little world waiting for you, {adventureConfig.recipientName}.
          Drive through a dreamy carnival, play six little games, and find what is waiting at the end of the road.
        </p>

        {completedCount > 0 && (
          <div
            style={{
              display: 'inline-block',
              marginBottom: 24,
              padding: '6px 16px',
              borderRadius: 20,
              background: '#F7DDE3',
              color: '#39232F',
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Progress saved: {completedCount}/6 stalls completed
          </div>
        )}

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={handleEnterPortal}
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2.2,
              padding: '16px 36px',
              borderRadius: 30,
              border: 'none',
              background: 'linear-gradient(135deg, #A94F69, #C77D91)',
              color: '#FFFCF8',
              cursor: 'pointer',
              boxShadow: '0 10px 28px rgba(169,79,105,0.28)',
            }}
          >
            {completedCount > 0 ? 'CONTINUE THE ADVENTURE' : 'ENTER THE PARALLEL WORLD'}
          </button>

          {completedCount > 0 && (
            <button
              onClick={() => setShowResetConfirm(true)}
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 1.5,
                padding: '16px 24px',
                borderRadius: 30,
                border: '1.5px solid #E9AAB9',
                background: 'transparent',
                color: '#A94F69',
                cursor: 'pointer',
              }}
            >
              RESET PROGRESS
            </button>
          )}
        </div>
      </div>

      {/* Portal Transition Overlay */}
      <AnimatePresence>
        {portalPhase === 'transitioning' && (
          <motion.div
            key="portal-transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 250,
              background: 'radial-gradient(circle at center, #4d2c3d 0%, #1a0f17 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 24,
              textAlign: 'center',
            }}
          >
            <motion.div
              animate={{ rotate: 360, scale: [0.9, 1.1, 1] }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
              style={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                border: '2px solid #D8B58A',
                boxShadow: '0 0 50px rgba(216,181,138,0.4), inset 0 0 30px rgba(247,221,227,0.25)',
                marginBottom: 28,
              }}
            />
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(22px, 4vw, 34px)',
                color: '#F7DDE3',
                fontStyle: 'italic',
              }}
            >
              Welcome to a little world made just for you.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen 3D World */}
      {portalPhase === 'world' && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: '#FFF5F5',
          }}
        >
          <WorldScene
            adventureProgress={adventureProgress}
            drivingMode={drivingMode}
            keyStateRef={keyStateRef}
            nearbyStall={nearbyStall}
            highQuality={highQuality}
            onNearStall={handleNearStall}
            onReachStaircase={handleReachStaircase}
          />

          <AdventureHUD
            adventureProgress={adventureProgress}
            drivingMode={drivingMode}
            nearbyStall={nearbyStall}
            onToggleDriveMode={() =>
              setDrivingMode((prev) => (prev === 'manual' ? 'auto' : 'manual'))
            }
            onEnterStall={(idx) => setActiveGame(idx)}
          />

          {/* Top-right controls */}
          <div
            style={{
              position: 'fixed',
              top: 16,
              right: 16,
              zIndex: 210,
              display: 'flex',
              gap: 8,
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
            }}
          >
            {adventureProgress.finalDestinationUnlocked && (
              <button
                onClick={() => setPortalPhase('finale')}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  padding: '9px 16px',
                  borderRadius: 20,
                  border: '1.5px solid #D8B58A',
                  background: '#D8B58A',
                  color: '#39232F',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(57,35,47,0.18)',
                }}
              >
                ✨ VISIT FINALE
              </button>
            )}
            <button
              onClick={() => setHighQuality((q) => !q)}
              title="Toggle graphics quality"
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                padding: '9px 14px',
                borderRadius: 20,
                border: '1.5px solid rgba(233,170,185,0.7)',
                background: 'rgba(255,245,245,0.9)',
                color: '#39232F',
                cursor: 'pointer',
              }}
            >
              {highQuality ? '✦ Quality: High' : '✦ Quality: Lite'}
            </button>
            <button
              onClick={() => setShowResetConfirm(true)}
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                padding: '9px 14px',
                borderRadius: 20,
                border: '1.5px solid rgba(233,170,185,0.7)',
                background: 'rgba(255,245,245,0.9)',
                color: '#A94F69',
                cursor: 'pointer',
              }}
            >
              Reset
            </button>
            <button
              onClick={() => {
                setActiveGame(null);
                setPortalPhase('idle');
              }}
              style={{
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 11,
                fontWeight: 700,
                padding: '9px 16px',
                borderRadius: 20,
                border: 'none',
                background: '#39232F',
                color: '#FFFCF8',
                cursor: 'pointer',
              }}
            >
              ← Exit World
            </button>
          </div>

          {/* Mobile / Touch Virtual Driving Controls */}
          {drivingMode === 'manual' && activeGame === null && (
            <div
              aria-label="Driving controls"
              style={{
                position: 'fixed',
                bottom: 20,
                right: 20,
                zIndex: 210,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 46px)',
                gridTemplateRows: 'repeat(2, 46px)',
                gap: 6,
                userSelect: 'none',
                touchAction: 'none',
              }}
            >
              <div />
              <button
                type="button"
                aria-label="Drive forward"
                onPointerDown={() => setVirtualKey('ArrowUp', true)}
                onPointerUp={() => setVirtualKey('ArrowUp', false)}
                onPointerLeave={() => setVirtualKey('ArrowUp', false)}
                onPointerCancel={() => setVirtualKey('ArrowUp', false)}
                style={DPAD_BTN_STYLE}
              >
                ↑
              </button>
              <div />
              <button
                type="button"
                aria-label="Steer left"
                onPointerDown={() => setVirtualKey('ArrowLeft', true)}
                onPointerUp={() => setVirtualKey('ArrowLeft', false)}
                onPointerLeave={() => setVirtualKey('ArrowLeft', false)}
                onPointerCancel={() => setVirtualKey('ArrowLeft', false)}
                style={DPAD_BTN_STYLE}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Drive reverse"
                onPointerDown={() => setVirtualKey('ArrowDown', true)}
                onPointerUp={() => setVirtualKey('ArrowDown', false)}
                onPointerLeave={() => setVirtualKey('ArrowDown', false)}
                onPointerCancel={() => setVirtualKey('ArrowDown', false)}
                style={DPAD_BTN_STYLE}
              >
                ↓
              </button>
              <button
                type="button"
                aria-label="Steer right"
                onPointerDown={() => setVirtualKey('ArrowRight', true)}
                onPointerUp={() => setVirtualKey('ArrowRight', false)}
                onPointerLeave={() => setVirtualKey('ArrowRight', false)}
                onPointerCancel={() => setVirtualKey('ArrowRight', false)}
                style={DPAD_BTN_STYLE}
              >
                →
              </button>
            </div>
          )}

          {/* Voice / Reward Fallback Toast */}
          <AnimatePresence>
            {voiceToast && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                style={{
                  position: 'fixed',
                  bottom: 24,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  zIndex: 230,
                  background: 'rgba(57,35,47,0.94)',
                  color: '#FFFCF8',
                  border: '1.5px solid #D8B58A',
                  borderRadius: 16,
                  padding: '12px 22px',
                  fontFamily: 'Playfair Display, serif',
                  fontStyle: 'italic',
                  fontSize: 14,
                  maxWidth: '90vw',
                  textAlign: 'center',
                  boxShadow: '0 10px 32px rgba(0,0,0,0.28)',
                }}
              >
                {voiceToast}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mini-game Modal Overlay */}
          <AnimatePresence>
            {activeGame !== null && (
              <motion.div
                key={`game-${activeGame}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 240,
                  background: 'rgba(57,35,47,0.72)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 16,
                  overflowY: 'auto',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    maxWidth: 680,
                    background: '#FFFCF8',
                    borderRadius: 24,
                    border: '2px solid #E9AAB9',
                    padding: 24,
                    boxShadow: '0 24px 72px rgba(57,35,47,0.35)',
                    maxHeight: '92vh',
                    overflowY: 'auto',
                  }}
                >
                  {activeGame === 0 && (
                    <BalloonFestival
                      onComplete={(score) => handleGameComplete(0, score)}
                      onClose={() => setActiveGame(null)}
                    />
                  )}
                  {activeGame === 1 && (
                    <RingOfWishes
                      onComplete={(score) => handleGameComplete(1, score)}
                      onClose={() => setActiveGame(null)}
                    />
                  )}
                  {activeGame === 2 && (
                    <DuckyPond
                      onComplete={(score) => handleGameComplete(2, score)}
                      onClose={() => setActiveGame(null)}
                    />
                  )}
                  {activeGame === 3 && (
                    <MemoryMaze
                      onComplete={(score) => handleGameComplete(3, score)}
                      onClose={() => setActiveGame(null)}
                    />
                  )}
                  {activeGame === 4 && (
                    <StarCatcher
                      onComplete={(score) => handleGameComplete(4, score)}
                      onClose={() => setActiveGame(null)}
                    />
                  )}
                  {activeGame === 5 && (
                    <MagicGiftShop
                      onComplete={(score) => handleGameComplete(5, score)}
                      onClose={() => setActiveGame(null)}
                    />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Final Sequence */}
      {portalPhase === 'finale' && (
        <FinalSequence
          adventureProgress={adventureProgress}
          onReplayAdventure={handleConfirmReset}
          onReturnToWebsite={() => setPortalPhase('idle')}
        />
      )}

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 350,
              background: 'rgba(57,35,47,0.7)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <div
              style={{
                background: '#FFFCF8',
                borderRadius: 20,
                border: '1.5px solid #E9AAB9',
                padding: '28px 32px',
                maxWidth: 400,
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              }}
            >
              <h3
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 24,
                  color: '#39232F',
                  margin: '0 0 10px',
                }}
              >
                Reset Adventure Progress?
              </h3>
              <p
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 13,
                  color: '#A94F69',
                  margin: '0 0 22px',
                  lineHeight: 1.6,
                }}
              >
                This will clear your completed stalls and collected rewards so you can replay from the beginning.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: 12,
                    fontWeight: 600,
                    padding: '10px 22px',
                    borderRadius: 20,
                    border: '1.5px solid #E9AAB9',
                    background: 'transparent',
                    color: '#39232F',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmReset}
                  style={{
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '10px 22px',
                    borderRadius: 20,
                    border: 'none',
                    background: '#A94F69',
                    color: '#FFFCF8',
                    cursor: 'pointer',
                  }}
                >
                  Yes, Reset
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

const DPAD_BTN_STYLE: React.CSSProperties = {
  width: 46,
  height: 46,
  borderRadius: 12,
  border: '1.5px solid rgba(233,170,185,0.8)',
  background: 'rgba(255,245,245,0.88)',
  color: '#39232F',
  fontSize: 18,
  fontWeight: 700,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 4px 12px rgba(57,35,47,0.16)',
};

export default ParallelDimension;
