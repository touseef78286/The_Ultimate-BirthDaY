import React from 'react';

interface FloralCornerProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  opacity?: number;
  size?: number;
}

const transformMap: Record<FloralCornerProps['position'], string> = {
  'top-left': 'none',
  'top-right': 'scaleX(-1)',
  'bottom-left': 'scaleY(-1)',
  'bottom-right': 'scale(-1, -1)',
};

const positionStyleMap: Record<FloralCornerProps['position'], React.CSSProperties> = {
  'top-left': { top: 0, left: 0 },
  'top-right': { top: 0, right: 0 },
  'bottom-left': { bottom: 0, left: 0 },
  'bottom-right': { bottom: 0, right: 0 },
};

export const FloralCorner: React.FC<FloralCornerProps> = ({
  position,
  opacity = 0.55,
  size = 180,
}) => {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        opacity,
        transform: transformMap[position],
        ...positionStyleMap[position],
      }}
    >
      {/* Delicate stem */}
      <path
        d="M12 180 C24 128, 52 78, 118 28"
        stroke="#C77D91"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M36 122 C65 110, 96 96, 140 62"
        stroke="#C77D91"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Leaves */}
      <path
        d="M52 108 C42 86, 62 72, 76 86 C68 98, 58 106, 52 108 Z"
        fill="#E9AAB9"
        fillOpacity="0.32"
        stroke="#C77D91"
        strokeWidth="0.9"
      />
      <path
        d="M84 74 C98 56, 120 62, 114 82 C102 84, 90 80, 84 74 Z"
        fill="#D8B58A"
        fillOpacity="0.22"
        stroke="#C77D91"
        strokeWidth="0.9"
      />
      {/* Main Rose Blossom */}
      <g transform="translate(36, 36)">
        <circle cx="0" cy="0" r="24" fill="#F7DDE3" fillOpacity="0.55" />
        <path
          d="M0 -22 C14 -20, 22 -8, 18 6 C14 18, -2 22, -14 14 C-24 6, -20 -14, 0 -22 Z"
          fill="#E9AAB9"
          fillOpacity="0.45"
          stroke="#A94F69"
          strokeWidth="0.95"
        />
        <path
          d="M-4 -12 C6 -14, 14 -6, 10 5 C6 12, -6 12, -10 4 C-14 -4, -8 -10, -4 -12 Z"
          fill="#F7DDE3"
          fillOpacity="0.7"
          stroke="#A94F69"
          strokeWidth="0.85"
        />
        <path
          d="M-2 -4 C3 -6, 6 -1, 4 3 C1 6, -4 4, -4 0 C-4 -2, -3 -3, -2 -4 Z"
          fill="#C77D91"
          fillOpacity="0.45"
          stroke="#A94F69"
          strokeWidth="0.8"
        />
      </g>
      {/* Secondary Bud */}
      <g transform="translate(116, 28) rotate(22)">
        <ellipse cx="0" cy="0" rx="8" ry="12" fill="#E9AAB9" fillOpacity="0.5" stroke="#A94F69" strokeWidth="0.85" />
        <path d="M-4 -6 C0 -10, 4 -6, 3 4" stroke="#A94F69" strokeWidth="0.7" fill="none" />
      </g>
      {/* Gold Accent Dots */}
      <circle cx="76" cy="40" r="2.2" fill="#D8B58A" opacity="0.75" />
      <circle cx="24" cy="86" r="1.8" fill="#D8B58A" opacity="0.65" />
      <circle cx="145" cy="58" r="2" fill="#D8B58A" opacity="0.6" />
    </svg>
  );
};
