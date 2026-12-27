// ============================================================================
// PERSONALIZED HAPPY BIRTHDAY EDITION — UJJWAL & KHUSHI (ALL 7 REAL PHOTOS)
// ============================================================================

export const giftConfig = {
  senderName: 'Ujjwal',
  recipientName: 'Khushi',

  // All 7 edited photos cycle softly in the blurred ambient background
  ambientPhotos: [
    '/photos/uk-1.jpg',
    '/photos/uk-2.jpg',
    '/photos/uk-3.jpg',
    '/photos/uk-4.jpg',
    '/photos/uk-5.jpg',
    '/photos/uk-6.jpg',
    '/photos/uk-7.jpg',
  ],

  audio: {
    backgroundSongUrl: '/audio/background-song.mp3',
  },

  intro: {
    giftLabel: 'Happy Birthday, Khushi.',
    giftHint: 'a birthday surprise from Ujjwal · tap to open',
    storyHeading: 'Happy Birthday, Khushi.',
    storySubheading: 'Ujjwal made this just for your special day.',
    coupleIllustration: '/photos/uk-1.jpg',
    heroCaption: 'The Birthday Girl & Me ✨',
    quoteLine1: [
      { text: 'In your ', color: 'inherit' },
      { text: 'smile', color: '#9E1B4D', bold: true },
      { text: ', I found my ', color: 'inherit' },
      { text: 'sunshine', color: '#B8781C', bold: true },
      { text: '.', color: 'inherit' },
    ],
    quoteLine2: [
      { text: 'On your ', color: 'inherit' },
      { text: 'birthday', color: '#C2255C', bold: true },
      { text: ', I wish you ', color: 'inherit' },
      { text: 'everything', color: '#1F6F54', bold: true },
      { text: '.', color: 'inherit' },
    ],
  },

  // Polaroid Collage featuring Ujjwal & Khushi
  polaroids: [
    {
      id: 1,
      src: '/photos/uk-2.jpg',
      caption: 'Our favorite night out ✨',
      rotate: -6,
      offsetX: -10,
      offsetY: 0,
    },
    {
      id: 2,
      src: '/photos/uk-3.jpg',
      caption: 'Under the pink blossoms',
      rotate: 5,
      offsetX: 12,
      offsetY: 14,
    },
    {
      id: 3,
      src: '/photos/uk-4.jpg',
      caption: 'Cutest duo energy 🎀',
      rotate: -4,
      offsetX: -8,
      offsetY: -4,
    },
    {
      id: 4,
      src: '/photos/uk-7.jpg',
      caption: 'All smiles with you',
      rotate: 6,
      offsetX: 10,
      offsetY: 10,
    },
  ],

  collageHeading: 'See what Ujjwal put together for you',

  bowGame: {
    topPrompt: 'a little birthday wish, just for you',
    revealQuote: 'Happy Birthday, Khushi!',
    signature: 'May every dream of yours come true — Ujjwal',
  },

  calligraphy: {
    topLine: 'a birthday wish from Ujjwal...',
    mainPhrase: 'Happy Birthday',
    bottomLine: 'to the brightest soul in my life, Khushi ✨',
  },

  heartTree: {
    topTag: 'grown for your birthday',
    mainTitle: 'Happy Birthday, Khushi',
    subtitle: 'here is to your happiest year yet',
  },

  museum: {
    titlePrefix: 'Ujjwal built you a',
    titleHighlight: 'birthday museum.',
    rule: "Knock three times. That's the birthday rule.",
    plaqueTitle: 'The Birthday Museum of Khushi',
    plaqueSubtitle: 'guest of honor only',
    welcomeTitle: 'Happy Birthday, Khushi.',
    welcomeSubtitle: '5 rooms of memories & birthday wishes, all about you.',
  },

  // Room 1: Scratch Gallery with ALL 7 real edited photos
  galleryExhibits: [
    {
      id: 1,
      src: '/photos/uk-1.jpg',
      title: 'My Favorite Smile',
      subtitle: 'Exhibit 1 · From the Ujjwal Collection',
    },
    {
      id: 2,
      src: '/photos/uk-2.jpg',
      title: 'Romeo Lane Night',
      subtitle: 'Exhibit 2 · From the Ujjwal Collection',
    },
    {
      id: 3,
      src: '/photos/uk-3.jpg',
      title: 'Under Pink Flowers',
      subtitle: 'Exhibit 3 · From the Ujjwal Collection',
    },
    {
      id: 4,
      src: '/photos/uk-5.jpg',
      title: 'The Birthday Queen',
      subtitle: 'Exhibit 4 · From the Ujjwal Collection',
    },
    {
      id: 5,
      src: '/photos/uk-4.jpg',
      title: 'Pookie Vibes',
      subtitle: 'Exhibit 5 · From the Ujjwal Collection',
    },
    {
      id: 6,
      src: '/photos/uk-6.jpg',
      title: 'Cozy Mirror Moment',
      subtitle: 'Exhibit 6 · From the Ujjwal Collection',
    },
    {
      id: 7,
      src: '/photos/uk-7.jpg',
      title: 'Surrounded By Roses',
      subtitle: 'Exhibit 7 · From the Ujjwal Collection',
    },
  ],

  // Room 2: 3x3 Puzzle uses 1:1 square cafe portrait
  puzzlePhoto: '/photos/uk-puzzle.jpg',

  // Room 3: The Birthday Note Wall
  notes: [
    {
      id: 1,
      label: 'Wish 1',
      icon: '✦',
      color: '#FFF9F0',
      accent: '#B8781C',
      text: 'I hope this birthday brings you endless reasons to smile that exact bright smile.',
    },
    {
      id: 2,
      label: 'Wish 2',
      icon: '♡',
      color: '#FFF4F7',
      accent: '#9E1B4D',
      text: 'Thank you for making every ordinary hangout feel like my favorite memory.',
    },
    {
      id: 3,
      label: 'Wish 3',
      icon: '✿',
      color: '#F7F5FF',
      accent: '#6347B8',
      text: 'You deserve all the cake, surprises, laughter, and magic in the world today.',
    },
    {
      id: 4,
      label: 'Wish 4',
      icon: '★',
      color: '#F4FAF7',
      accent: '#237557',
      text: 'No matter how old we get, I will always celebrate you like it is your biggest day.',
    },
  ],

  // Room 4: The Reading Room (Birthday Letter)
  letter: {
    greeting: 'Happy Birthday, Khushi ✨',
    paragraphs: [
      "Today is all about celebrating you — your laugh, your warmth, your crazy cute moods, and the way you light up every single room you walk into.",
      "Looking back at all our photos together makes me realize how lucky I am to have you in my life. Every cafe date, mirror selfie, and late-night memory with you is priceless to me.",
      "On your birthday, I wish you big wins, peaceful mornings, unforgettable trips, and all the happiness your heart can hold.",
      'Stay happy, stay glowing, and keep smiling like this forever. Happy Birthday! ❤️',
    ],
    signOff: '— Ujjwal',
  },

  // Room 5: Birthday Wishes & Final Keepsake Card
  promises: [
    { id: 1, icon: '🎂', text: 'Celebrate every birthday of yours like a festival.' },
    { id: 2, icon: '✨', text: 'Always stand beside you for your biggest dreams.' },
    { id: 3, icon: '📸', text: 'Keep filling our gallery with a hundred more memories.' },
    { id: 4, icon: '🤍', text: 'Never stop choosing your smile first.' },
  ],

  keepsake: {
    headline: 'Happy Birthday, Khushi',
    coupleLine: 'Khushi & Ujjwal',
    photo: '/photos/uk-7.jpg',
    quote: '“May this year be your brightest, happiest chapter yet.”',
    footerTag: 'crafted for your birthday',
  },
}
