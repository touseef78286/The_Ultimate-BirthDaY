export interface StallConfig {
  id: number;
  key: string;
  name: string;
  subtitle: string;
  emoji: string;
  rewardId: string;
  rewardLabel: string;
  rewardDescription: string;
  position: [number, number, number];
  side: 'left' | 'right';
  color: string;
  roofColor: string;
}

export interface AdventureConfigType {
  recipientName: string;
  senderName: string;
  stalls: StallConfig[];
  voiceAudio: {
    balloon: string | null;
    ducky: string | null;
    milestone: string | null;
    finale: string | null;
  };
  voiceFallbackText: {
    balloon: string;
    ducky: string;
    milestone: string;
    finale: string;
  };
  signboardText: string;
  finalGift: {
    videoUrl: string | null;
    photos: Array<{ src: string | null; caption: string }>;
  };
}

// Stalls laid out along a road running in the -Z direction
// Car starts at z=22, stalls at z=4,-14,-32,-50,-68,-86, staircase at z=-110
export const adventureConfig: AdventureConfigType = {
  recipientName: 'Sawera',
  senderName: 'Touseef',

  stalls: [
    {
      id: 0,
      key: 'balloon',
      name: 'The Balloon Festival',
      subtitle: 'Pop 10 magic balloons!',
      emoji: '🎈',
      rewardId: 'golden-balloon',
      rewardLabel: 'Golden Balloon',
      rewardDescription: 'A lucky golden balloon that always makes wishes come true.',
      position: [-11, 0, 4],
      side: 'left',
      color: '#F7DDE3',
      roofColor: '#E9AAB9',
    },
    {
      id: 1,
      key: 'ring',
      name: 'The Ring of Wishes',
      subtitle: 'Toss rings and score 30 points!',
      emoji: '💍',
      rewardId: 'magic-flower',
      rewardLabel: 'Magical Flower',
      rewardDescription: 'A flower that blooms new wishes every day.',
      position: [11, 0, -14],
      side: 'right',
      color: '#FBEAEC',
      roofColor: '#D8B58A',
    },
    {
      id: 2,
      key: 'ducky',
      name: 'The Ducky Pond',
      subtitle: 'Catch 5 lucky ducks!',
      emoji: '🐥',
      rewardId: 'lucky-duck',
      rewardLabel: 'Lucky Duck',
      rewardDescription: 'The golden duck that brings extraordinary luck.',
      position: [-11, 0, -32],
      side: 'left',
      color: '#F7DDE3',
      roofColor: '#E9AAB9',
    },
    {
      id: 3,
      key: 'maze',
      name: 'The Memory Maze',
      subtitle: 'Collect 3 stars and find the exit!',
      emoji: '⭐',
      rewardId: 'three-stars',
      rewardLabel: 'Three Stars',
      rewardDescription: 'Three little stars that light up every dark corner.',
      position: [11, 0, -50],
      side: 'right',
      color: '#FBEAEC',
      roofColor: '#D8B58A',
    },
    {
      id: 4,
      key: 'star',
      name: 'The Star Catcher',
      subtitle: 'Catch 15 falling stars in 30 seconds!',
      emoji: '✨',
      rewardId: 'sawera-constellation',
      rewardLabel: 'Sawera Constellation',
      rewardDescription: 'Stars arranged just for you, forever yours.',
      position: [-11, 0, -68],
      side: 'left',
      color: '#F7DDE3',
      roofColor: '#E9AAB9',
    },
    {
      id: 5,
      key: 'gift',
      name: 'The Magic Gift Shop',
      subtitle: 'Choose your mystery gift!',
      emoji: '🎁',
      rewardId: 'golden-key',
      rewardLabel: 'Golden Key',
      rewardDescription: 'The key that unlocks the most special surprise of all.',
      position: [11, 0, -86],
      side: 'right',
      color: '#FBEAEC',
      roofColor: '#D8B58A',
    },
  ],

  voiceAudio: {
    balloon: '/audio/balloon-reward.mp3',
    ducky: '/audio/ducky-reward.mp3',
    milestone: '/audio/milestone-reward.mp3',
    finale: '/audio/grand-finale.mp3',
  },

  voiceFallbackText: {
    balloon: "Yayyy! You did it, Sawera! Here's your first little surprise!",
    ducky: 'Look at you finding the lucky one! You deserve every little bit of happiness.',
    milestone: "You're halfway there, Sawera! You're doing amazing!",
    finale: 'You made it all the way here, Sawera. This was always meant for you.',
  },

  signboardText: 'YOURS, TOUSEEF IS WAITING FOR YOU →',

  finalGift: {
    videoUrl: null,
    photos: [
      { src: null, caption: 'A golden memory, waiting for your photograph.' },
      { src: null, caption: 'Another beautiful moment, yours to fill.' },
      { src: null, caption: 'One more keepsake frame, reserved for you.' },
    ],
  },
};
