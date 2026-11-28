import React, { useMemo } from 'react';

interface ParticleBackgroundProps {
  density?: 'subtle' | 'normal' | 'celebration';
}

interface PetalSpec {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  spin: number;
  isGold: boolean;
}

export const ParticleBackground: React.FC<ParticleBackgroundProps> = ({
  density = 'normal',
}) => {
  const count = density === 'subtle' ? 8 : density === 'celebration' ? 18 : 12;

  const petals = useMemo<PetalSpec[]>(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 37 + 13) % 100;
      return {
        id: i,
        left: (i * (100 / count) + (seed % 7)) % 98,
        size: 10 + (seed % 10),
        duration: 13 + (seed % 9),
        delay: -(seed % 14),
        drift: ((seed % 2 === 0 ? 1 : -1) * (24 + (seed % 46))),
        spin: (seed % 2 === 0 ? 1 : -1) * (160 + (seed % 140)),
        isGold: i % 4 === 0,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          style={
            {
              position: 'absolute',
              top: '-6vh',
              left: `${petal.left}%`,
              width: `${petal.size}px`,
              height: `${petal.isGold ? petal.size : petal.size * 1.35}px`,
              borderRadius: petal.isGold ? '50%' : '80% 0 80% 0',
              background: petal.isGold
                ? 'radial-gradient(circle, rgba(216,181,138,0.75) 0%, rgba(216,181,138,0) 72%)'
                : 'linear-gradient(135deg, rgba(247,221,227,0.85) 0%, rgba(233,170,185,0.55) 100%)',
              boxShadow: petal.isGold
                ? '0 0 12px rgba(216,181,138,0.45)'
                : '0 4px 10px rgba(169, 79, 105, 0.08)',
              animation: `petalFall ${petal.duration}s linear ${petal.delay}s infinite`,
              '--drift': `${petal.drift}px`,
              '--spin': `${petal.spin}deg`,
              willChange: 'transform, opacity',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
