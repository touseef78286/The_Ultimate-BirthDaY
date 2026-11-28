import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type MotionStyle } from 'framer-motion';
import { adventureConfig } from '../../config/adventure';
import type { AdventureProgress } from '../../utils/adventureState';

type FinalPhase = 'signboard' | 'gift-video' | 'gift-chest' | 'gift-letter' | 'closing';

interface FinalSequenceProps {
  adventureProgress: AdventureProgress;
  onReplayAdventure: () => void;
  onReturnToWebsite: () => void;
}

const OVERLAY: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  zIndex: 300,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(57,35,47,0.97)',
  overflow: 'hidden',
};

function FloatingPetals() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: 10 + Math.random() * 12,
            height: 10 + Math.random() * 12,
            borderRadius: '50% 10%',
            background: ['#F7DDE3', '#E9AAB9', '#D8B58A', '#FBEAEC'][i % 4],
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: 0.7,
          }}
          animate={{
            y: [0, -300 - Math.random() * 200],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [0.7, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

function GoldParticles() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {Array.from({ length: 24 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: 4,
            height: 4,
            borderRadius: '50%',
            background: '#D8B58A',
            left: `${Math.random() * 100}%`,
            top: '100%',
          }}
          animate={{ y: [-20, -window.innerHeight - 100], opacity: [1, 0] }}
          transition={{
            duration: 3 + Math.random() * 3,
            delay: Math.random() * 4,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

// ─── Phase 1: Signboard reveal ────────────────────────────────────────────────
function SignboardScene({ onContinue }: { onContinue: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1200);
    const t2 = setTimeout(() => setStep(2), 3200);
    const t3 = setTimeout(() => setStep(3), 5500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div style={{ ...OVERLAY, background: 'linear-gradient(180deg, #39232F 0%, #1a0f17 100%)' }}>
      <FloatingPetals />
      <GoldParticles />
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 32px' }}>
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              key="sign"
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background: 'linear-gradient(135deg, #D8B58A, #C4A882)',
                border: '3px solid rgba(216,181,138,0.6)',
                borderRadius: 20,
                padding: '32px 48px',
                marginBottom: 32,
                boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 80px rgba(216,181,138,0.15)',
              }}
            >
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(14px, 2.5vw, 20px)', fontWeight: 700, color: '#39232F', letterSpacing: 3, lineHeight: 1.4 }}>
                {adventureConfig.signboardText}
              </div>
            </motion.div>
          )}
          {step >= 2 && (
            <motion.p
              key="made-it"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              style={{ fontFamily: 'Great Vibes, cursive', fontSize: 'clamp(28px, 5vw, 44px)', color: '#F7DDE3', marginBottom: 12 }}
            >
              You made it, {adventureConfig.recipientName}.
            </motion.p>
          )}
          {step >= 3 && (
            <motion.button
              key="cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              onClick={onContinue}
              style={{
                marginTop: 24,
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 2,
                padding: '14px 36px',
                border: '1.5px solid #D8B58A',
                borderRadius: 24,
                background: 'transparent',
                color: '#D8B58A',
                cursor: 'pointer',
              }}
            >
              OPEN YOUR FINAL GIFT →
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Phase 2a: Video ──────────────────────────────────────────────────────────
function VideoReveal({ onContinue }: { onContinue: () => void }) {
  const videoUrl = adventureConfig.finalGift.videoUrl;
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
      style={{ ...(OVERLAY as MotionStyle), background: '#1a0f17' }}
    >
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 680, padding: '0 24px' }}>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(18px,3vw,26px)', color: '#F7DDE3', marginBottom: 24 }}>
          A little something just for you, {adventureConfig.recipientName}.
        </p>
        {videoUrl ? (
          <video
            src={videoUrl}
            controls
            style={{ width: '100%', maxHeight: 360, borderRadius: 16, border: '2px solid rgba(216,181,138,0.4)' }}
          />
        ) : (
          <div style={{
            background: 'rgba(216,181,138,0.08)',
            border: '2px dashed rgba(216,181,138,0.4)',
            borderRadius: 16,
            padding: '48px 32px',
            color: 'rgba(216,181,138,0.6)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 13,
            lineHeight: 1.7,
          }}>
            🎥 Add your personal video at<br />
            <code style={{ fontSize: 12, opacity: 0.7 }}>public/your-video.mp4</code><br />
            and update <code style={{ fontSize: 12, opacity: 0.7 }}>finalGift.videoUrl</code> in the config.
          </div>
        )}
        <button
          onClick={onContinue}
          style={{
            marginTop: 28,
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 2,
            padding: '12px 32px',
            border: '1.5px solid #D8B58A',
            borderRadius: 24,
            background: 'transparent',
            color: '#D8B58A',
            cursor: 'pointer',
          }}
        >
          NEXT →
        </button>
      </div>
    </motion.div>
  );
}

// ─── Phase 2b: Treasure chest ─────────────────────────────────────────────────
function TreasureChest({ onContinue }: { onContinue: () => void }) {
  const [opened, setOpened] = useState(false);
  const photos = adventureConfig.finalGift.photos;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
      style={{ ...(OVERLAY as MotionStyle), background: '#1a0f17', overflowY: 'auto' }}
    >
      <FloatingPetals />
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 700, padding: '40px 24px', width: '100%' }}>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(18px,3vw,24px)', color: '#F7DDE3', marginBottom: 32 }}>
          A chest of little memories...
        </p>

        {/* Animated chest */}
        <div
          style={{ display: 'inline-block', cursor: 'pointer', marginBottom: 32 }}
          onClick={() => setOpened(true)}
        >
          <div style={{ position: 'relative', width: 100, height: 80, margin: '0 auto' }}>
            {/* Chest body */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              width: 100,
              height: 55,
              background: 'linear-gradient(135deg, #D8B58A, #C4A882)',
              borderRadius: '0 0 12px 12px',
              border: '2px solid #A94F69',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: '50%',
                background: '#D8B58A', border: '2px solid #39232F',
              }} />
            </div>
            {/* Lid */}
            <motion.div
              animate={opened ? { rotateX: -130, y: -20, originY: 1 } : { rotateX: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'absolute',
                top: 0,
                width: 100,
                height: 32,
                background: 'linear-gradient(135deg, #E9AAB9, #D8B58A)',
                borderRadius: '12px 12px 0 0',
                border: '2px solid #A94F69',
                transformOrigin: 'bottom center',
              }}
            />
            {!opened && (
              <div style={{ position: 'absolute', top: 70, left: 0, right: 0, fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#D8B58A', textAlign: 'center' }}>
                tap to open
              </div>
            )}
          </div>
        </div>

        {/* Photos grid after opening */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
                {photos.map((photo, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,245,245,0.06)',
                    border: '1.5px solid rgba(216,181,138,0.3)',
                    borderRadius: 14,
                    overflow: 'hidden',
                    textAlign: 'center',
                    padding: photo.src ? 0 : 32,
                  }}>
                    {photo.src ? (
                      <img src={photo.src} alt={photo.caption} style={{ width: '100%', display: 'block' }} />
                    ) : (
                      <div style={{ color: 'rgba(216,181,138,0.4)', fontSize: 32 }}>📷</div>
                    )}
                    <div style={{
                      padding: '10px 12px',
                      fontFamily: 'Caveat, cursive',
                      fontSize: 14,
                      color: '#F7DDE3',
                      fontStyle: 'italic',
                    }}>
                      {photo.caption}
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={onContinue}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2,
                  padding: '12px 32px',
                  border: '1.5px solid #D8B58A',
                  borderRadius: 24,
                  background: 'transparent',
                  color: '#D8B58A',
                  cursor: 'pointer',
                }}
              >
                READ THE LETTER →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        {!opened && (
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: 'rgba(216,181,138,0.5)', marginTop: 60 }}>
            Click the chest to reveal its treasures.
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Phase 2c: Letter ─────────────────────────────────────────────────────────
function PersonalLetter({ onContinue }: { onContinue: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
      style={{ ...(OVERLAY as MotionStyle), background: '#1a0f17', overflowY: 'auto' }}
    >
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 580, margin: '0 auto', padding: '48px 24px', width: '100%' }}>
        <div style={{
          background: '#FFFCF8',
          borderRadius: 20,
          padding: '48px 40px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          position: 'relative',
        }}>
          {/* Wax seal */}
          <div style={{
            position: 'absolute',
            top: -20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: '#A94F69',
            border: '3px solid #39232F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
          }}>❤</div>

          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(14px, 2vw, 18px)', color: '#39232F', lineHeight: 1.9, textAlign: 'center', marginBottom: 32 }}>
            Dear {adventureConfig.recipientName},
          </p>
          <p style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(16px, 2.5vw, 22px)', color: '#39232F', lineHeight: 1.8, textAlign: 'center' }}>
            You just completed a whole little world I built for you. Every stall, every game, every moment — it was all made with one person in mind. You.
          </p>
          <p style={{ fontFamily: 'Caveat, cursive', fontSize: 'clamp(15px, 2vw, 20px)', color: '#A94F69', lineHeight: 1.8, textAlign: 'center', marginTop: 20 }}>
            I hope this birthday felt a little bit magical. Because you deserve magic — every single day.
          </p>
          <p style={{ fontFamily: 'Great Vibes, cursive', fontSize: 'clamp(24px, 4vw, 36px)', color: '#39232F', textAlign: 'center', marginTop: 32 }}>
            Always yours, {adventureConfig.senderName}
          </p>
        </div>
        <button
          onClick={onContinue}
          style={{
            display: 'block',
            margin: '32px auto 0',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 2,
            padding: '12px 32px',
            border: '1.5px solid #D8B58A',
            borderRadius: 24,
            background: 'transparent',
            color: '#D8B58A',
            cursor: 'pointer',
          }}
        >
          THE FINAL SCENE →
        </button>
      </div>
    </motion.div>
  );
}

// ─── Phase 3: Closing scene ───────────────────────────────────────────────────
function ClosingScene({ onReplay, onReturn }: { onReplay: () => void; onReturn: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1000);
    const t2 = setTimeout(() => setStep(2), 3000);
    const t3 = setTimeout(() => setStep(3), 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div style={{ ...OVERLAY, background: 'linear-gradient(180deg, #39232F 0%, #1a0f17 100%)' }}>
      <FloatingPetals />
      <GoldParticles />
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 32px', maxWidth: 600 }}>
        <AnimatePresence>
          {step >= 1 && (
            <motion.p
              key="line1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(18px,3vw,26px)', color: '#F7DDE3', marginBottom: 16 }}
            >
              Every little adventure led to you.
            </motion.p>
          )}
          {step >= 2 && (
            <motion.h1
              key="hb"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(32px,7vw,64px)', fontWeight: 700, color: '#D8B58A', letterSpacing: 4, margin: '0 0 12px' }}
            >
              HAPPY BIRTHDAY
            </motion.h1>
          )}
          {step >= 2 && (
            <motion.h2
              key="name"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ fontFamily: 'Great Vibes, cursive', fontSize: 'clamp(36px,8vw,72px)', color: '#F7DDE3', margin: '0 0 32px' }}
            >
              {adventureConfig.recipientName}
            </motion.h2>
          )}
          {step >= 3 && (
            <motion.div
              key="btns"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
            >
              <button
                onClick={onReplay}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2,
                  padding: '12px 28px',
                  border: '1.5px solid #E9AAB9',
                  borderRadius: 24,
                  background: 'transparent',
                  color: '#E9AAB9',
                  cursor: 'pointer',
                }}
              >
                ↺ REPLAY ADVENTURE
              </button>
              <button
                onClick={onReturn}
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2,
                  padding: '12px 28px',
                  border: '1.5px solid #D8B58A',
                  borderRadius: 24,
                  background: '#D8B58A',
                  color: '#39232F',
                  cursor: 'pointer',
                }}
              >
                ← RETURN TO WEBSITE
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Main exported FinalSequence ──────────────────────────────────────────────
export function FinalSequence({ adventureProgress, onReplayAdventure, onReturnToWebsite }: FinalSequenceProps) {
  const [phase, setPhase] = useState<FinalPhase>('signboard');
  void adventureProgress;

  return (
    <AnimatePresence mode="wait">
      {phase === 'signboard' && (
        <motion.div key="signboard">
          <SignboardScene onContinue={() => setPhase('gift-video')} />
        </motion.div>
      )}
      {phase === 'gift-video' && (
        <motion.div key="gift-video">
          <VideoReveal onContinue={() => setPhase('gift-chest')} />
        </motion.div>
      )}
      {phase === 'gift-chest' && (
        <motion.div key="gift-chest">
          <TreasureChest onContinue={() => setPhase('gift-letter')} />
        </motion.div>
      )}
      {phase === 'gift-letter' && (
        <motion.div key="gift-letter">
          <PersonalLetter onContinue={() => setPhase('closing')} />
        </motion.div>
      )}
      {phase === 'closing' && (
        <motion.div key="closing">
          <ClosingScene onReplay={onReplayAdventure} onReturn={onReturnToWebsite} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
