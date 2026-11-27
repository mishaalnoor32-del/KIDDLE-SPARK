import { motion } from 'motion/react';
import { getAvatarEmoji, MODULES } from '../data/learningData';
import type { AppRoute, ChildProfile, StarMap } from '../types/kiddiespark';
import { playTapPop } from '../utils/feedback';

interface DashboardPageProps {
  activeProfile: ChildProfile;
  stars: StarMap;
  onNavigate: (route: AppRoute) => void;
}

export function DashboardPage({
  activeProfile,
  stars,
  onNavigate,
}: DashboardPageProps) {
  const avatarEmoji = getAvatarEmoji(activeProfile.avatar);
  const totalStars = Object.values(stars).reduce(
    (sum, val) => sum + (val || 0),
    0
  );
  const formattedTotal = new Intl.NumberFormat().format(totalStars);

  return (
    <main className="min-h-dvh p-4 sm:p-5 max-w-md md:max-w-3xl xl:max-w-5xl mx-auto pb-10">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-kid-pink to-kid-purple rounded-3xl p-5 md:p-6 kid-shadow flex items-center gap-4 mb-6"
      >
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-white/30 flex items-center justify-center text-4xl sm:text-5xl shrink-0"
          aria-hidden="true"
        >
          {avatarEmoji}
        </div>
        <div className="text-white min-w-0">
          <p className="text-white/90 font-medium text-sm">Hi there,</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight truncate">
            {activeProfile.name}!
          </h1>
          <p className="text-white/95 text-sm">Ready to learn and play?</p>
        </div>
      </motion.div>

      <motion.section
        aria-label="Star progress"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-card rounded-3xl kid-shadow p-4 sm:p-5 mb-6"
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="font-display text-xl font-bold text-foreground">
            <span aria-hidden="true">⭐ </span>My Stars
          </h2>
          <span className="font-display text-lg font-bold text-kid-amber-text tabular-nums">
            {formattedTotal} total
          </span>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(88px,1fr))] md:grid-cols-6 gap-2.5 sm:gap-3">
          {MODULES.map((mod) => (
            <div
              key={mod.module}
              className="flex flex-col items-center bg-muted/70 rounded-2xl p-2.5 sm:p-3"
            >
              <span className="text-2xl" aria-hidden="true">
                {mod.emoji}
              </span>
              <span className="text-xs font-bold text-center text-foreground mt-1 leading-tight break-words">
                {mod.title}
              </span>
              <span className="text-base font-bold text-kid-amber-text mt-1 tabular-nums">
                {stars[mod.module] || 0}{' '}
                <span aria-hidden="true">⭐</span>
                <span className="sr-only">stars</span>
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Let&apos;s play!
        </h2>
        <button
          type="button"
          onClick={() => {
            playTapPop();
            onNavigate('/setup');
          }}
          className="min-h-[44px] text-sm font-bold text-primary bg-card px-4 py-2 rounded-full kid-shadow active:scale-95 transition-transform cursor-pointer shrink-0"
        >
          <span aria-hidden="true">⚙️ </span>Switch
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {MODULES.map((mod, idx) => (
          <motion.div
            key={mod.to}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.06 }}
          >
            <button
              type="button"
              onClick={() => {
                playTapPop();
                onNavigate(mod.to);
              }}
              className={`w-full h-full text-start flex flex-col justify-between rounded-3xl p-4 sm:p-5 kid-shadow active:scale-95 transition-transform cursor-pointer ${mod.colorClass} ${mod.textColorClass || 'text-white'}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-4xl sm:text-5xl drop-shadow-sm" aria-hidden="true">
                  {mod.emoji}
                </span>
                {mod.badge && (
                  <span className="bg-white/95 text-foreground text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0">
                    {mod.badge}
                  </span>
                )}
              </div>
              <div className="font-bold text-base sm:text-lg leading-tight break-words">
                {mod.title}
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
