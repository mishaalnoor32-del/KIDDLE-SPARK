import type { ReactNode } from 'react';

export interface ColoringTemplate {
  id: string;
  name: string;
  emoji: string;
  outline: ReactNode;
}

const strokeProps = {
  fill: 'none',
  stroke: '#222222',
  strokeWidth: 2.5,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
};

export const COLORING_TEMPLATES: ColoringTemplate[] = [
  {
    id: 'fish',
    name: 'Fish',
    emoji: '🐠',
    outline: (
      <g>
        <ellipse cx="45" cy="50" rx="28" ry="18" {...strokeProps} />
        <polygon points="73,50 92,36 92,64" {...strokeProps} />
        <circle cx="30" cy="46" r="3" fill="#222222" stroke="none" />
      </g>
    ),
  },
  {
    id: 'cat',
    name: 'Cat',
    emoji: '🐱',
    outline: (
      <g>
        <polygon points="22,38 28,14 44,32" {...strokeProps} />
        <polygon points="78,38 72,14 56,32" {...strokeProps} />
        <circle cx="50" cy="55" r="26" {...strokeProps} />
        <circle cx="40" cy="50" r="2.5" fill="#222222" stroke="none" />
        <circle cx="60" cy="50" r="2.5" fill="#222222" stroke="none" />
        <path d="M45 62 Q50 67 55 62" {...strokeProps} />
        <line x1="34" y1="58" x2="22" y2="56" {...strokeProps} />
        <line x1="34" y1="62" x2="22" y2="64" {...strokeProps} />
        <line x1="66" y1="58" x2="78" y2="56" {...strokeProps} />
        <line x1="66" y1="62" x2="78" y2="64" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'sun',
    name: 'Sun',
    emoji: '☀️',
    outline: (
      <g>
        <circle cx="50" cy="50" r="18" {...strokeProps} />
        <line x1="74" y1="50" x2="86" y2="50" {...strokeProps} />
        <line x1="67" y1="67" x2="76" y2="76" {...strokeProps} />
        <line x1="50" y1="74" x2="50" y2="86" {...strokeProps} />
        <line x1="33" y1="67" x2="24" y2="76" {...strokeProps} />
        <line x1="26" y1="50" x2="14" y2="50" {...strokeProps} />
        <line x1="33" y1="33" x2="24" y2="24" {...strokeProps} />
        <line x1="50" y1="26" x2="50" y2="14" {...strokeProps} />
        <line x1="67" y1="33" x2="76" y2="24" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'house',
    name: 'House',
    emoji: '🏠',
    outline: (
      <g>
        <polygon points="18,46 50,20 82,46" {...strokeProps} />
        <rect x="25" y="46" width="50" height="34" {...strokeProps} />
        <rect x="42" y="60" width="16" height="20" {...strokeProps} />
        <rect x="30" y="54" width="10" height="10" {...strokeProps} />
        <rect x="60" y="54" width="10" height="10" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'tree',
    name: 'Tree',
    emoji: '🌳',
    outline: (
      <g>
        <rect x="44" y="58" width="12" height="28" {...strokeProps} />
        <circle cx="50" cy="40" r="22" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'car',
    name: 'Car',
    emoji: '🚗',
    outline: (
      <g>
        <path
          d="M14 62 L20 48 L40 48 L48 38 L70 38 L80 48 L88 48 L88 62 Z"
          {...strokeProps}
        />
        <circle cx="32" cy="66" r="8" {...strokeProps} />
        <circle cx="72" cy="66" r="8" {...strokeProps} />
        <line x1="40" y1="48" x2="70" y2="48" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'star',
    name: 'Star',
    emoji: '⭐',
    outline: (
      <polygon
        points="50,12 60,38 88,40 66,58 74,86 50,70 26,86 34,58 12,40 40,38"
        {...strokeProps}
      />
    ),
  },
  {
    id: 'flower',
    name: 'Flower',
    emoji: '🌸',
    outline: (
      <g>
        <line x1="50" y1="48" x2="50" y2="88" {...strokeProps} />
        <circle cx="50" cy="38" r="7" {...strokeProps} />
        <circle cx="50" cy="20" r="9" {...strokeProps} />
        <circle cx="34" cy="30" r="9" {...strokeProps} />
        <circle cx="66" cy="30" r="9" {...strokeProps} />
        <circle cx="36" cy="46" r="9" {...strokeProps} />
        <circle cx="64" cy="46" r="9" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'balloon',
    name: 'Balloon',
    emoji: '🎈',
    outline: (
      <g>
        <ellipse cx="50" cy="42" rx="22" ry="28" {...strokeProps} />
        <polygon points="46,68 54,68 50,74" {...strokeProps} />
        <path d="M50 74 Q56 84 50 94" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'apple',
    name: 'Apple',
    emoji: '🍎',
    outline: (
      <g>
        <circle cx="50" cy="56" r="22" {...strokeProps} />
        <path d="M50 34 L50 28" {...strokeProps} />
        <path d="M50 30 Q60 26 62 34 Q54 36 50 30" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'boat',
    name: 'Boat',
    emoji: '⛵',
    outline: (
      <g>
        <path d="M14 60 L86 60 L76 76 L24 76 Z" {...strokeProps} />
        <line x1="50" y1="60" x2="50" y2="22" {...strokeProps} />
        <path d="M50 24 L78 56 L50 56 Z" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'bird',
    name: 'Bird',
    emoji: '🐦',
    outline: (
      <g>
        <ellipse cx="44" cy="56" rx="24" ry="16" {...strokeProps} />
        <circle cx="66" cy="44" r="10" {...strokeProps} />
        <polygon points="76,44 86,47 76,50" {...strokeProps} />
        <path d="M38 56 Q48 48 58 56" {...strokeProps} />
        <line x1="40" y1="64" x2="30" y2="74" {...strokeProps} />
        <line x1="48" y1="64" x2="38" y2="74" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'rocket',
    name: 'Rocket',
    emoji: '🚀',
    outline: (
      <g>
        <path
          d="M50 14 Q36 34 36 58 L36 80 L64 80 L64 58 Q64 34 50 14 Z"
          {...strokeProps}
        />
        <polygon points="36,68 26,82 36,82" {...strokeProps} />
        <polygon points="64,68 74,82 64,82" {...strokeProps} />
        <circle cx="50" cy="44" r="6" {...strokeProps} />
      </g>
    ),
  },
  {
    id: 'butterfly',
    name: 'Butterfly',
    emoji: '🦋',
    outline: (
      <g>
        <line x1="50" y1="34" x2="50" y2="66" {...strokeProps} />
        <path d="M50 40 Q26 24 18 42 Q26 58 50 50 Z" {...strokeProps} />
        <path d="M50 50 Q26 56 18 66 Q30 78 50 62 Z" {...strokeProps} />
        <path d="M50 40 Q74 24 82 42 Q74 58 50 50 Z" {...strokeProps} />
        <path d="M50 50 Q74 56 82 66 Q70 78 50 62 Z" {...strokeProps} />
        <circle cx="50" cy="36" r="3" fill="#222222" stroke="none" />
        <circle cx="50" cy="64" r="3" fill="#222222" stroke="none" />
      </g>
    ),
  },
  {
    id: 'icecream',
    name: 'Ice Cream',
    emoji: '🍦',
    outline: (
      <g>
        <polygon points="34,56 66,56 50,92" {...strokeProps} />
        <circle cx="50" cy="44" r="14" {...strokeProps} />
        <circle cx="40" cy="38" r="10" {...strokeProps} />
        <circle cx="60" cy="38" r="10" {...strokeProps} />
        <circle cx="50" cy="26" r="8" {...strokeProps} />
      </g>
    ),
  },
];
