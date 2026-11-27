export type ModuleId =
  | 'alphabet'
  | 'numbers'
  | 'reading'
  | 'tracing'
  | 'coloring'
  | 'shapes';

export type AppRoute =
  | '/'
  | '/setup'
  | '/dashboard'
  | '/alphabet'
  | '/numbers'
  | '/reading'
  | '/tracing'
  | '/coloring'
  | '/shapes';

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  age: number;
  createdAt: number;
}

export type StarMap = Partial<Record<ModuleId, number>>;

export interface AvatarOption {
  id: string;
  emoji: string;
  label: string;
}

export interface ModuleTile {
  to: AppRoute;
  title: string;
  emoji: string;
  colorClass: string;
  textColorClass?: string;
  badge?: string;
  module: ModuleId;
}

export interface LearningCard {
  char: string;
  word: string;
  emoji: string;
}

export interface StoryWord {
  word: string;
  emoji: string;
}

export interface StoryItem {
  title: string;
  emoji: string;
  lines: string[];
  words: StoryWord[];
}

export interface ShapeItem {
  id: 'circle' | 'square' | 'triangle' | 'star';
  name: string;
  color: string;
}

export interface ColorSwatch {
  hex: string;
  name: string;
}
