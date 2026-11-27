import type {
  AvatarOption,
  ColorSwatch,
  LearningCard,
  ModuleTile,
  ShapeItem,
  StoryItem,
} from '../types/kiddiespark';

export const AVATARS: AvatarOption[] = [
  { id: 'kid-girl-dark', emoji: '👧🏾', label: 'Girl with dark skin' },
  { id: 'kid-boy-medium', emoji: '👦🏽', label: 'Boy with medium skin' },
  { id: 'kid-girl-light', emoji: '👧🏻', label: 'Girl with light skin' },
  { id: 'kid-boy-deep', emoji: '👦🏿', label: 'Boy with deep skin' },
  { id: 'kid-curls', emoji: '🧑🏽‍🦱', label: 'Child with curly hair' },
  { id: 'kid-wheelchair', emoji: '🧑‍🦽', label: 'Child in wheelchair' },
  { id: 'cat', emoji: '🐱', label: 'Cat' },
  { id: 'dog', emoji: '🐶', label: 'Dog' },
  { id: 'bunny', emoji: '🐰', label: 'Bunny' },
  { id: 'bear', emoji: '🐻', label: 'Bear' },
  { id: 'fox', emoji: '🦊', label: 'Fox' },
  { id: 'panda', emoji: '🐼', label: 'Panda' },
  { id: 'lion', emoji: '🦁', label: 'Lion' },
  { id: 'owl', emoji: '🦉', label: 'Owl' },
  { id: 'penguin', emoji: '🐧', label: 'Penguin' },
  { id: 'unicorn', emoji: '🦄', label: 'Unicorn' },
];

const LEGACY_AVATAR_EMOJIS: Record<string, string> = {
  tiger: '🐯',
  koala: '🐨',
  frog: '🐸',
  monkey: '🐵',
  whale: '🐳',
  chick: '🐥',
};

export function getAvatarEmoji(avatarId?: string): string {
  if (!avatarId) return '🧸';
  return (
    AVATARS.find((a) => a.id === avatarId)?.emoji ||
    LEGACY_AVATAR_EMOJIS[avatarId] ||
    '🧸'
  );
}

export const MODULES: ModuleTile[] = [
  {
    to: '/alphabet',
    title: 'ABC Letters',
    emoji: '🔤',
    colorClass: 'bg-kid-pink',
    textColorClass: 'text-white',
    badge: 'NEW',
    module: 'alphabet',
  },
  {
    to: '/numbers',
    title: '123 Numbers',
    emoji: '🔢',
    colorClass: 'bg-kid-blue',
    textColorClass: 'text-white',
    badge: 'NEW',
    module: 'numbers',
  },
  {
    to: '/reading',
    title: 'Reading',
    emoji: '📖',
    colorClass: 'bg-kid-yellow',
    textColorClass: 'text-foreground',
    module: 'reading',
  },
  {
    to: '/tracing',
    title: 'Tracing',
    emoji: '✏️',
    colorClass: 'bg-kid-green',
    textColorClass: 'text-white',
    module: 'tracing',
  },
  {
    to: '/coloring',
    title: 'Coloring',
    emoji: '🎨',
    colorClass: 'bg-kid-orange',
    textColorClass: 'text-foreground',
    module: 'coloring',
  },
  {
    to: '/shapes',
    title: 'Shapes',
    emoji: '🔷',
    colorClass: 'bg-kid-purple',
    textColorClass: 'text-white',
    module: 'shapes',
  },
];

export const ALPHABET_CARDS: LearningCard[] = [
  { char: 'A', word: 'Apple', emoji: '🍎' },
  { char: 'B', word: 'Ball', emoji: '⚽' },
  { char: 'C', word: 'Cat', emoji: '🐱' },
  { char: 'D', word: 'Dog', emoji: '🐶' },
  { char: 'E', word: 'Elephant', emoji: '🐘' },
  { char: 'F', word: 'Fish', emoji: '🐟' },
  { char: 'G', word: 'Goat', emoji: '🐐' },
  { char: 'H', word: 'Hat', emoji: '🎩' },
  { char: 'I', word: 'Ice cream', emoji: '🍦' },
  { char: 'J', word: 'Jelly', emoji: '🍮' },
  { char: 'K', word: 'Kite', emoji: '🪁' },
  { char: 'L', word: 'Lion', emoji: '🦁' },
  { char: 'M', word: 'Monkey', emoji: '🐵' },
  { char: 'N', word: 'Nest', emoji: '🪺' },
  { char: 'O', word: 'Orange', emoji: '🍊' },
  { char: 'P', word: 'Penguin', emoji: '🐧' },
  { char: 'Q', word: 'Queen', emoji: '👑' },
  { char: 'R', word: 'Rabbit', emoji: '🐰' },
  { char: 'S', word: 'Sun', emoji: '☀️' },
  { char: 'T', word: 'Tiger', emoji: '🐯' },
  { char: 'U', word: 'Umbrella', emoji: '☂️' },
  { char: 'V', word: 'Violin', emoji: '🎻' },
  { char: 'W', word: 'Whale', emoji: '🐳' },
  { char: 'X', word: 'Xylophone', emoji: '🎶' },
  { char: 'Y', word: 'Yo-yo', emoji: '🪀' },
  { char: 'Z', word: 'Zebra', emoji: '🦓' },
];

export const NUMBER_CARDS: LearningCard[] = [
  { char: '1', word: 'One', emoji: '1️⃣' },
  { char: '2', word: 'Two', emoji: '2️⃣' },
  { char: '3', word: 'Three', emoji: '3️⃣' },
  { char: '4', word: 'Four', emoji: '4️⃣' },
  { char: '5', word: 'Five', emoji: '5️⃣' },
  { char: '6', word: 'Six', emoji: '6️⃣' },
  { char: '7', word: 'Seven', emoji: '7️⃣' },
  { char: '8', word: 'Eight', emoji: '8️⃣' },
  { char: '9', word: 'Nine', emoji: '9️⃣' },
  { char: '10', word: 'Ten', emoji: '🔟' },
];

export const STORIES: StoryItem[] = [
  {
    title: 'The Happy Cat',
    emoji: '🐱',
    lines: [
      'Once there was a cat.',
      'The cat sat on a mat.',
      'The cat saw a rat!',
      'What a happy cat! 🐭',
    ],
    words: [
      { word: 'Cat', emoji: '🐱' },
      { word: 'Mat', emoji: '🟦' },
      { word: 'Rat', emoji: '🐭' },
      { word: 'Sun', emoji: '☀️' },
    ],
  },
  {
    title: 'Big Red Bus',
    emoji: '🚌',
    lines: [
      'A big red bus goes fast.',
      'It stops for a dog.',
      'The dog hops on.',
      'Off they go! 🐕',
    ],
    words: [
      { word: 'Bus', emoji: '🚌' },
      { word: 'Dog', emoji: '🐕' },
      { word: 'Red', emoji: '🟥' },
      { word: 'Go', emoji: '➡️' },
    ],
  },
  {
    title: "Maya's Mango Tree",
    emoji: '🥭',
    lines: [
      'Maya picks sweet mangoes.',
      'She shares one with Leo.',
      'She shares one with Zara!',
      'Sharing tastes so good! 🌳',
    ],
    words: [
      { word: 'Mango', emoji: '🥭' },
      { word: 'Tree', emoji: '🌳' },
      { word: 'Share', emoji: '🤝' },
      { word: 'Sun', emoji: '☀️' },
    ],
  },
];

export const TRACING_CHARS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
];

export const COLORING_PALETTE: ColorSwatch[] = [
  { hex: '#D6286B', name: 'Pink' },
  { hex: '#FFD93D', name: 'Yellow' },
  { hex: '#1E824C', name: 'Green' },
  { hex: '#1D6FE8', name: 'Blue' },
  { hex: '#7C3AED', name: 'Purple' },
  { hex: '#FF9F45', name: 'Orange' },
  { hex: '#DC2626', name: 'Red' },
  { hex: '#8B5A2B', name: 'Brown' },
];

export const SHAPES_DATA: ShapeItem[] = [
  { id: 'circle', name: 'Circle', color: '#D6286B' },
  { id: 'square', name: 'Square', color: '#FFD93D' },
  { id: 'triangle', name: 'Triangle', color: '#1E824C' },
  { id: 'star', name: 'Star', color: '#1D6FE8' },
];
