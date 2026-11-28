export interface ThisOrThatQuestion {
  id: string;
  optionA: { label: string; emoji: string; note: string };
  optionB: { label: string; emoji: string; note: string };
}

export interface KnowMeQuestion {
  id: string;
  question: string;
  placeholderA: string;
  placeholderB: string;
}

export interface MysterySurprise {
  id: string;
  category: 'Compliment' | 'Birthday Wish' | 'Fun Challenge' | 'Secret Message';
  text: string;
}

export interface WouldYouRatherQuestion {
  id: string;
  optionA: { title: string; response: string };
  optionB: { title: string; response: string };
}

export interface PlayroomConfig {
  eyebrow: string;
  heading: string;
  subtitle: string;
  thisOrThat: ThisOrThatQuestion[];
  knowMe: {
    playerOneLabel: string;
    playerTwoLabel: string;
    questions: KnowMeQuestion[];
  };
  mysterySurprises: MysterySurprise[];
  wouldYouRather: WouldYouRatherQuestion[];
}

export const playroomConfig: PlayroomConfig = {
  eyebrow: 'Chapter VII · Interactive Playroom',
  heading: 'A LITTLE PLAYTIME?',
  subtitle: 'Because birthdays are for smiles, surprises and a little fun.',

  thisOrThat: [
    {
      id: 'tot-1',
      optionA: { label: 'Sunrise', emoji: '🌅', note: 'Quiet golden mornings' },
      optionB: { label: 'Sunset', emoji: '🌇', note: 'Dreamy blush skies' },
    },
    {
      id: 'tot-2',
      optionA: { label: 'Flowers', emoji: '🌸', note: 'Soft petals & fragrance' },
      optionB: { label: 'Chocolates', emoji: '🍫', note: 'Sweetest indulgence' },
    },
    {
      id: 'tot-3',
      optionA: { label: 'Beach', emoji: '🌊', note: 'Ocean breeze & waves' },
      optionB: { label: 'Mountains', emoji: '🏔️', note: 'Crisp air & misty peaks' },
    },
    {
      id: 'tot-4',
      optionA: { label: 'Coffee', emoji: '☕', note: 'Warm & comforting' },
      optionB: { label: 'Ice Cream', emoji: '🍨', note: 'Sweet & playful' },
    },
    {
      id: 'tot-5',
      optionA: { label: 'Movies', emoji: '🎬', note: 'Cozy cinema nights' },
      optionB: { label: 'Music', emoji: '🎶', note: 'Melodies on repeat' },
    },
    {
      id: 'tot-6',
      optionA: { label: 'Summer', emoji: '☀️', note: 'Bright sunlit days' },
      optionB: { label: 'Winter', emoji: '❄️', note: 'Cozy sweaters & warmth' },
    },
  ],

  knowMe: {
    playerOneLabel: 'Sawera',
    playerTwoLabel: 'Touseef',
    questions: [
      {
        id: 'km-1',
        question: 'Favourite colour?',
        placeholderA: 'e.g. Blush pink',
        placeholderB: 'Guess her favourite colour',
      },
      {
        id: 'km-2',
        question: 'Favourite food?',
        placeholderA: 'e.g. Pasta',
        placeholderB: 'Guess her favourite food',
      },
      {
        id: 'km-3',
        question: 'Favourite music?',
        placeholderA: 'e.g. Acoustic / Lo-fi',
        placeholderB: 'Guess her favourite music',
      },
      {
        id: 'km-4',
        question: 'Dream destination?',
        placeholderA: 'e.g. Switzerland',
        placeholderB: 'Guess her dream place',
      },
      {
        id: 'km-5',
        question: 'Favourite season?',
        placeholderA: 'e.g. Spring',
        placeholderB: 'Guess her favourite season',
      },
      {
        id: 'km-6',
        question: 'Ideal birthday surprise?',
        placeholderA: 'e.g. Handwritten letter & cake',
        placeholderB: 'Guess her ideal surprise',
      },
    ],
  },

  mysterySurprises: [
    {
      id: 'ms-1',
      category: 'Compliment',
      text: 'You have a rare way of making ordinary moments feel calm, warm, and unforgettable.',
    },
    {
      id: 'ms-2',
      category: 'Birthday Wish',
      text: 'May this year bring you gentle mornings, big dreams fulfilled, and endless reasons to smile.',
    },
    {
      id: 'ms-3',
      category: 'Fun Challenge',
      text: 'Treat yourself to your absolute favourite dessert today — no sharing required!',
    },
    {
      id: 'ms-4',
      category: 'Secret Message',
      text: 'Every little detail on this page was crafted hoping it would make you smile right now.',
    },
    {
      id: 'ms-5',
      category: 'Compliment',
      text: 'Your kindness and grace leave a quiet glow everywhere you go.',
    },
    {
      id: 'ms-6',
      category: 'Birthday Wish',
      text: 'Wishing you a year where every door opens effortlessly and every wish feels close.',
    },
  ],

  wouldYouRather: [
    {
      id: 'wyr-1',
      optionA: {
        title: 'Have a surprise picnic under fairy lights',
        response: 'Pure magic — soft blankets, warm tea, and a sky full of stars.',
      },
      optionB: {
        title: 'Have a cozy rooftop dinner at sunset',
        response: 'Golden-hour glow and city lights — effortlessly romantic!',
      },
    },
    {
      id: 'wyr-2',
      optionA: {
        title: 'Receive a bouquet of fresh pink peonies every week',
        response: 'A home that always smells like spring and looks like a painting.',
      },
      optionB: {
        title: 'Receive a handwritten postcard from a new city every month',
        response: 'A growing collection of stories and faraway places.',
      },
    },
    {
      id: 'wyr-3',
      optionA: {
        title: 'Spend a rainy afternoon reading with hot chocolate',
        response: 'Peak coziness — nothing beats rain against the window.',
      },
      optionB: {
        title: 'Go for a spontaneous late-night drive with music',
        response: 'Windows down, favourite playlist up, zero destination needed.',
      },
    },
    {
      id: 'wyr-4',
      optionA: {
        title: 'Have the ability to pause any happy moment',
        response: 'Imagine soaking in the best laughs for just a little longer.',
      },
      optionB: {
        title: 'Have the ability to replay your favourite memory anytime',
        response: 'Like keeping a personal cinema of your happiest days.',
      },
    },
    {
      id: 'wyr-5',
      optionA: {
        title: 'Wake up in a quiet cabin in the mountains',
        response: 'Fresh pine air, misty peaks, and total peace.',
      },
      optionB: {
        title: 'Wake up in a sunlit villa by the sea',
        response: 'Gentle waves and warm morning sunlight on the terrace.',
      },
    },
    {
      id: 'wyr-6',
      optionA: {
        title: 'Eat only dessert for your birthday dinner',
        response: 'Birthday rules officially allow cake as a main course!',
      },
      optionB: {
        title: 'Have a five-course feast of your favourite comfort foods',
        response: 'A true celebration feast — every bite a favourite.',
      },
    },
    {
      id: 'wyr-7',
      optionA: {
        title: 'Always have perfect golden-hour lighting for photos',
        response: 'Every snapshot looking like a luxury editorial cover.',
      },
      optionB: {
        title: 'Always have your favourite song play right when you walk in',
        response: 'Main-character energy everywhere you go!',
      },
    },
    {
      id: 'wyr-8',
      optionA: {
        title: 'Travel to Paris in spring',
        response: 'Blossoming avenues, patisseries, and timeless charm.',
      },
      optionB: {
        title: 'Travel to Kyoto during cherry blossom season',
        response: 'Drifting sakura petals and serene garden paths.',
      },
    },
    {
      id: 'wyr-9',
      optionA: {
        title: 'Get a surprise gift you have been hinting at for months',
        response: 'The best feeling: realizing someone was truly listening.',
      },
      optionB: {
        title: 'Get a thoughtful handmade gift you never expected',
        response: 'Nothing beats something created with genuine heart and effort.',
      },
    },
    {
      id: 'wyr-10',
      optionA: {
        title: 'Celebrate your birthday all weekend long',
        response: 'Because one day is honestly never enough to celebrate you.',
      },
      optionB: {
        title: 'Turn your birthday into a whole birthday month',
        response: 'Approved! Thirty days of cake, smiles, and spoiling.',
      },
    },
  ],
};
