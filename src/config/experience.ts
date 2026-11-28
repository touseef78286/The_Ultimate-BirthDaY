export interface MemoryItem {
  id: string;
  /**
   * Path to a real photo (e.g. '/photos/moment-1.jpg').
   * Leave as null to display an art-directed keepsake frame until you add your own photo.
   */
  src: string | null;
  alt: string;
  caption: string;
  dateLabel: string;
  rotation: number;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface GardenWish {
  id: string;
  title: string;
  wish: string;
  flowerType: 'rose' | 'peony' | 'blossom';
}

export interface ExperienceConfig {
  projectName: string;
  tagline: string;
  recipientName: string;
  senderName: string;
  birthdayDate: string;
  intro: {
    lineOne: string;
    lineTwo: string;
    ctaLabel: string;
    skipLabel: string;
  };
  gift: {
    eyebrow: string;
    heading: string;
    ctaLabel: string;
    revealedMessage: string;
    continueLabel: string;
  };
  hero: {
    eyebrow: string;
    preTitle: string;
    headline: string;
    subtitle: string;
  };
  surprise: {
    prompt: string;
    buttonLabel: string;
    revealedHeading: string;
    revealedMessage: string;
  };
  loveNote: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: MemoryItem[];
  };
  garden: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    wishes: GardenWish[];
  };
  cake: {
    eyebrow: string;
    heading: string;
    instruction: string;
    candleCount: number;
    finalWishHeading: string;
    finalWishText: string;
    continueToLetterLabel: string;
  };
  letter: {
    eyebrow: string;
    heading: string;
    tapPrompt: string;
    monogram: string;
    greeting: string;
    paragraphs: string[];
    closing: string;
  };
  finalScene: {
    quoteLineOne: string;
    quoteLineTwo: string;
    quoteLineThree: string;
    closingLine: string;
    replayLabel: string;
    beforeYouLeavePrompt: string;
    oneLastThingButton: string;
    secretFinalLineOne: string;
    secretFinalLineTwo: string;
    secretSignature: string;
  };
  music: {
    /**
     * Optional URL to a licensed/personal MP3/OGG file (e.g. '/audio/piano.mp3').
     * When null, the built-in gentle Web Audio piano synthesizer is used.
     */
    audioUrl: string | null;
    trackTitle: string;
    defaultEnabled: boolean;
  };
}

export const experienceConfig: ExperienceConfig = {
  projectName: 'Her Day',
  tagline: 'A little world created just for you.',
  recipientName: 'Sawera',
  senderName: 'Touseef',
  birthdayDate: 'A Day Worth Celebrating',

  intro: {
    lineOne: 'Some days are beautiful...',
    lineTwo: 'And then there is the day you were born.',
    ctaLabel: 'Enter Your Little World',
    skipLabel: 'Skip Intro',
  },

  gift: {
    eyebrow: 'Chapter I · A Keepsake',
    heading: 'I have something special for you.',
    ctaLabel: 'Open Your Gift',
    revealedMessage: 'Wait... this little world was created just for you, Sawera.',
    continueLabel: 'Continue to Your Day',
  },

  hero: {
    eyebrow: 'Celebrating You',
    preTitle: 'Someone very special deserves a day as beautiful as she is.',
    headline: 'Happy Birthday',
    subtitle: 'Today, the world celebrates someone truly special.',
  },

  surprise: {
    prompt: "There's one more little surprise...",
    buttonLabel: 'Reveal It',
    revealedHeading: 'Just for you, Sawera',
    revealedMessage:
      'No matter how busy life gets, never forget how deeply you are appreciated, how effortlessly you brighten a room, and how much joy your presence brings.',
  },

  loveNote: {
    eyebrow: 'Chapter II · Editorial Note',
    heading: 'A little reminder of how special you are.',
    paragraphs: [
      'There is a rare kind of grace in the way you carry yourself — a quiet warmth that softens ordinary moments and makes the people around you feel genuinely seen.',
      'On your birthday, I wanted to give you more than a fleeting message. I wanted to create a calm, unhurried space where you can pause, breathe, and feel celebrated for everything you are.',
      'May the year ahead bring you gentle mornings, meaningful laughter, dreams that unfold in their own perfect time, and every happiness your heart has been hoping for.',
    ],
  },

  gallery: {
    eyebrow: 'Chapter III · Scrapbook',
    heading: 'Frames waiting for your favorite moments.',
    subtitle:
      'Replace these keepsake frames in src/config/experience.ts with your own photographs whenever you are ready.',
    items: [
      {
        id: 'mem-1',
        src: null,
        alt: 'Keepsake frame one — awaiting your favorite photograph',
        caption: 'A moment of pure, effortless joy.',
        dateLabel: 'Keepsake I',
        rotation: -2.2,
        aspect: 'portrait',
      },
      {
        id: 'mem-2',
        src: null,
        alt: 'Keepsake frame two — awaiting a sunlit memory',
        caption: 'Golden light and quiet laughter.',
        dateLabel: 'Keepsake II',
        rotation: 1.8,
        aspect: 'square',
      },
      {
        id: 'mem-3',
        src: null,
        alt: 'Keepsake frame three — awaiting a cherished snapshot',
        caption: 'The kind of day you wish you could bottle.',
        dateLabel: 'Keepsake III',
        rotation: -1.4,
        aspect: 'landscape',
      },
      {
        id: 'mem-4',
        src: null,
        alt: 'Keepsake frame four — awaiting a birthday portrait',
        caption: 'Always radiant, always yourself.',
        dateLabel: 'Keepsake IV',
        rotation: 2.4,
        aspect: 'portrait',
      },
    ],
  },

  garden: {
    eyebrow: 'Chapter IV · The Garden',
    heading: 'May your life always bloom beautifully.',
    subtitle: 'Scroll gently as each bloom opens with a wish for the year ahead.',
    wishes: [
      {
        id: 'wish-1',
        title: 'For Peace',
        wish: 'May your days be filled with unhurried mornings, soft light, and a heart at ease.',
        flowerType: 'peony',
      },
      {
        id: 'wish-2',
        title: 'For Joy',
        wish: 'May laughter find you easily and linger long after the moment has passed.',
        flowerType: 'rose',
      },
      {
        id: 'wish-3',
        title: 'For Wonder',
        wish: 'May every new chapter surprise you with beauty you did not even know to ask for.',
        flowerType: 'blossom',
      },
    ],
  },

  cake: {
    eyebrow: 'Chapter V · Make a Wish',
    heading: 'Make a wish. This moment is yours.',
    instruction: 'Tap each candle flame to gently blow it out.',
    candleCount: 5,
    finalWishHeading: 'THIS MOMENT IS ALL YOURS, SAWERA.',
    finalWishText:
      'May every little wish your heart holds find its way to you.',
    continueToLetterLabel: 'Continue to the Secret Letter',
  },

  letter: {
    eyebrow: 'Chapter VI · The Secret Letter',
    heading: 'Sealed just for you.',
    tapPrompt: 'Tap the wax seal to open',
    monogram: 'S',
    greeting: 'Dearest Sawera,',
    paragraphs: [
      'Happy Birthday. Today is a celebration of your kindness, your grace, and the quiet magic you bring into the world simply by being in it.',
      'I hope this little corner of the internet brings a smile to your face and reminds you how deeply appreciated you are — today and on every ordinary day that follows.',
      'Take your time, enjoy your day, and never forget how extraordinary you are.',
    ],
    closing: 'With all my warmest wishes,',
  },

  finalScene: {
    quoteLineOne: 'If I could gift you one thing,',
    quoteLineTwo: 'it would be the ability to see yourself',
    quoteLineThree: 'the way the people who cherish you see you.',
    closingLine: 'Happy Birthday,',
    replayLabel: 'Replay Experience',
    beforeYouLeavePrompt: 'Before you leave...',
    oneLastThingButton: 'One Last Thing',
    secretFinalLineOne: 'Some gifts are wrapped in ribbons.',
    secretFinalLineTwo: 'This one is wrapped in a little piece of my heart.',
    secretSignature: 'Forever wishing you beautiful things.',
  },

  music: {
    audioUrl: null,
    trackTitle: 'Soft Piano Reverie',
    defaultEnabled: false,
  },
};
