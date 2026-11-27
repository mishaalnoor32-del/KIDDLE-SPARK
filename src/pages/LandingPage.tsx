import { motion } from 'motion/react';
import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import { playTapPop } from '../utils/feedback';

const FLOATING_STICKERS = [
  { emoji: '🎈', className: 'top-6 left-5 md:left-16' },
  { emoji: '⭐', className: 'top-8 right-6 md:right-20' },
  { emoji: '🌈', className: 'bottom-16 left-5 md:left-24 hidden sm:block' },
  { emoji: '🧸', className: 'bottom-14 right-6 md:right-20 hidden sm:block' },
  { emoji: '🎨', className: 'top-1/2 left-4 md:left-14 hidden md:block' },
  { emoji: '✏️', className: 'top-1/3 right-6 md:right-16 hidden md:block' },
];

interface LandingPageProps {
  activeProfile: ChildProfile | null;
  hasProfiles: boolean;
  onNavigate: (route: AppRoute) => void;
}

export function LandingPage({
  activeProfile,
  hasProfiles,
  onNavigate,
}: LandingPageProps) {
  const handleStart = () => {
    playTapPop();
    onNavigate(activeProfile ? '/dashboard' : '/setup');
  };

  const handleProfiles = () => {
    playTapPop();
    onNavigate('/setup');
  };

  return (
    <div className="min-h-dvh relative overflow-hidden flex flex-col items-center justify-between px-5 sm:px-6 py-8 text-center">
      {FLOATING_STICKERS.map((item, idx) => (
        <span
          key={item.emoji}
          className={`absolute text-4xl sm:text-5xl md:text-6xl opacity-80 pointer-events-none select-none animate-float ${item.className}`}
          style={{ animationDelay: `${idx * 0.4}s` }}
          aria-hidden="true"
        >
          {item.emoji}
        </span>
      ))}

      <div className="h-4 shrink-0" aria-hidden="true" />

      <main className="relative z-10 w-full max-w-sm flex flex-col items-center my-auto py-4">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120 }}
          className="text-[clamp(4rem,16vw,6rem)] mb-4 select-none leading-none"
          aria-hidden="true"
        >
          🦄
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="font-display text-[clamp(2.5rem,10vw,3.75rem)] font-bold text-primary mb-2 leading-tight"
        >
          KiddieSpark
        </motion.h1>

        <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-xs md:max-w-sm">
          Let&apos;s learn, play, and sparkle! <span aria-hidden="true">✨</span>{' '}
          A fun world for early learners.
        </p>

        <div className="w-full flex flex-col gap-4">
          <button
            type="button"
            onClick={handleStart}
            className="w-full min-h-14 py-3 px-4 rounded-3xl bg-primary text-white font-bold text-lg kid-shadow active:scale-95 flex items-center justify-center transition-transform cursor-pointer"
          >
            <span className="truncate">
              <span aria-hidden="true">🚀 </span>
              {activeProfile
                ? `Continue as ${activeProfile.name}`
                : 'Start Learning'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleProfiles}
            className="w-full min-h-14 py-3 px-4 rounded-3xl bg-card text-foreground font-bold text-lg kid-shadow active:scale-95 flex items-center justify-center transition-transform cursor-pointer"
          >
            {hasProfiles ? 'Switch or add a profile' : 'I already have a profile'}
          </button>
        </div>
      </main>

      <footer className="relative z-10 mt-auto pt-6">
        <p className="text-xs text-muted-foreground">
          Made for little learners ages 2–8
        </p>
      </footer>
    </div>
  );
}
