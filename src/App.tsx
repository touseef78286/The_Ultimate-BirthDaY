import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { experienceConfig } from './config/experience';
import { soundEngine } from './utils/soundEngine';
import { ParticleBackground } from './components/ParticleBackground';
import { MusicController } from './components/MusicController';
import { Navigation, NavSection } from './components/Navigation';
import { IntroScreen } from './components/IntroScreen';
import { GiftReveal } from './components/GiftReveal';
import { BirthdayHero } from './components/BirthdayHero';
import { SurpriseCard } from './components/SurpriseCard';
import { BirthdayMessage } from './components/BirthdayMessage';
import { MemoryGallery } from './components/MemoryGallery';
import { FlowerGarden } from './components/FlowerGarden';
import { BirthdayCake } from './components/BirthdayCake';
import { SecretLetter } from './components/SecretLetter';
import { FinalScene } from './components/FinalScene';
import { PlayroomSection } from './components/playroom/PlayroomSection';

const ParallelDimension = lazy(() => import('./components/ParallelDimension'));

type Stage = 'intro' | 'gift' | 'story';

const STORY_SECTIONS: NavSection[] = [
  { id: 'birthday-hero', label: 'Birthday Reveal' },
  { id: 'surprise-card', label: 'Little Surprise' },
  { id: 'love-note', label: 'Love Note' },
  { id: 'memory-gallery', label: 'Memory Scrapbook' },
  { id: 'flower-garden', label: 'Flower Garden' },
  { id: 'birthday-cake', label: 'Make a Wish' },
  { id: 'secret-letter', label: 'Secret Letter' },
  { id: 'playroom', label: 'Little Playroom' },
  { id: 'parallel-dimension', label: 'The Parallel Dimension' },
  { id: 'final-scene', label: 'Always Yours' },
];

export default function App() {
  const [stage, setStage] = useState<Stage>('intro');
  const [musicEnabled, setMusicEnabled] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSectionId, setActiveSectionId] = useState<string>('birthday-hero');

  useEffect(() => {
    soundEngine.configure(experienceConfig.music.audioUrl);
  }, []);

  const handleToggleMusic = useCallback(() => {
    const nextState = soundEngine.toggleMusic();
    setMusicEnabled(nextState);
  }, []);

  const handleEnterFromIntro = useCallback(() => {
    if (soundEngine.getSavedPreference() || experienceConfig.music.defaultEnabled) {
      setMusicEnabled(soundEngine.startMusic());
    }
    if (soundEngine.getPlaying()) {
      soundEngine.playTransitionChime();
    }
    setStage('gift');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSkipIntro = useCallback(() => {
    if (musicEnabled) soundEngine.playTransitionChime();
    setStage('story');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [musicEnabled]);

  const handleCompleteGift = useCallback(() => {
    if (musicEnabled) soundEngine.playTransitionChime();
    setStage('story');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [musicEnabled]);

  const handleReplay = useCallback(() => {
    if (musicEnabled) soundEngine.playTransitionChime();
    setStage('intro');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [musicEnabled]);

  const handleJumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    if (stage !== 'story') return;

    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      setScrollProgress(ratio);

      for (let i = STORY_SECTIONS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(STORY_SECTIONS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            setActiveSectionId(STORY_SECTIONS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [stage]);

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="film-grain" aria-hidden="true" />
      <ParticleBackground density={stage === 'story' ? 'normal' : 'subtle'} />

      <MusicController
        isPlaying={musicEnabled}
        trackTitle={experienceConfig.music.trackTitle}
        onToggle={handleToggleMusic}
      />

      <AnimatePresence mode="wait">
        {stage === 'intro' && (
          <motion.div key="stage-intro" exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
            <IntroScreen
              config={experienceConfig.intro}
              onEnter={handleEnterFromIntro}
              onSkip={handleSkipIntro}
            />
          </motion.div>
        )}

        {stage === 'gift' && (
          <motion.div
            key="stage-gift"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <GiftReveal
              config={experienceConfig.gift}
              onOpenSound={() => {
                if (musicEnabled) soundEngine.playGiftReveal();
              }}
              onComplete={handleCompleteGift}
            />
          </motion.div>
        )}

        {stage === 'story' && (
          <motion.div
            key="stage-story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75 }}
          >
            <Navigation
              sections={STORY_SECTIONS}
              activeSectionId={activeSectionId}
              progress={scrollProgress}
              recipientName={experienceConfig.recipientName}
              onSelectSection={handleJumpToSection}
            />

            <main>
              <BirthdayHero
                config={experienceConfig.hero}
                recipientName={experienceConfig.recipientName}
                birthdayDate={experienceConfig.birthdayDate}
              />

              <SurpriseCard
                config={experienceConfig.surprise}
                onReveal={() => {
                  if (musicEnabled) soundEngine.playMagicalSparkle();
                }}
              />

              <BirthdayMessage config={experienceConfig.loveNote} />

              <MemoryGallery config={experienceConfig.gallery} />

              <FlowerGarden
                config={experienceConfig.garden}
                onBloomReveal={() => {
                  if (musicEnabled) soundEngine.playMagicalSparkle();
                }}
              />

              <BirthdayCake
                config={experienceConfig.cake}
                onBlowCandle={() => {
                  if (musicEnabled) soundEngine.playCandleBlow();
                }}
                onAllOut={() => {
                  if (musicEnabled) soundEngine.playCelebrationChord();
                }}
                onContinueToLetter={() => handleJumpToSection('secret-letter')}
              />

              <SecretLetter
                config={experienceConfig.letter}
                senderName={experienceConfig.senderName}
                onBreakSeal={() => {
                  if (musicEnabled) soundEngine.playSealBreak();
                }}
              />

              <PlayroomSection
                recipientName={experienceConfig.recipientName}
                onAllComplete={() => handleJumpToSection('final-scene')}
              />

              <Suspense
                fallback={
                  <div
                    style={{
                      minHeight: '360px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '20px',
                      color: '#A94F69',
                    }}
                  >
                    Loading The Parallel Dimension...
                  </div>
                }
              >
                <ParallelDimension />
              </Suspense>

              <FinalScene
                config={experienceConfig.finalScene}
                recipientName={experienceConfig.recipientName}
                senderName={experienceConfig.senderName}
                onOneLastThing={() => {
                  if (musicEnabled) soundEngine.playMagicalSparkle();
                }}
                onReplay={handleReplay}
              />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
