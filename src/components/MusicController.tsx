import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicControllerProps {
  isPlaying: boolean;
  trackTitle: string;
  onToggle: () => void;
}

export const MusicController: React.FC<MusicControllerProps> = ({
  isPlaying,
  trackTitle,
  onToggle,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? `Mute background music (${trackTitle})` : `Play background music (${trackTitle})`}
      aria-pressed={isPlaying}
      style={{
        position: 'fixed',
        bottom: '1.25rem',
        right: '1.25rem',
        zIndex: 80,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.55rem',
        padding: '0.6rem 1rem',
        minHeight: '42px',
        borderRadius: '9999px',
        border: '1px solid rgba(199, 125, 145, 0.35)',
        background: 'rgba(255, 252, 248, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        color: 'var(--dark-plum)',
        boxShadow: '0 10px 30px -10px rgba(57, 35, 47, 0.2)',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: '0.72rem',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        transition: 'transform 220ms ease, border-color 220ms ease',
      }}
    >
      {isPlaying ? (
        <Volume2 size={15} strokeWidth={1.7} color="#A94F69" />
      ) : (
        <VolumeX size={15} strokeWidth={1.7} color="#39232F" />
      )}
      <span>{isPlaying ? 'Sound On' : 'Sound Off'}</span>
    </button>
  );
};
