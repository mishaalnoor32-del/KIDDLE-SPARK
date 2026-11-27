import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ModuleHeader } from '../components/ModuleHeader';
import { ALPHABET_CARDS } from '../data/learningData';
import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import { burstConfetti, playTapPop, speakText } from '../utils/feedback';
import { addStars } from '../utils/storage';

interface AlphabetPageProps {
  activeProfile: ChildProfile | null;
  onNavigate: (route: AppRoute) => void;
}

export function AlphabetPage({ activeProfile, onNavigate }: AlphabetPageProps) {
  const [index, setIndex] = useState(0);
  const passAwardedRef = useRef(false);
  const card = ALPHABET_CARDS[index];

  const maybeAwardCycleStar = () => {
    if (index === ALPHABET_CARDS.length - 1 && !passAwardedRef.current) {
      passAwardedRef.current = true;
      addStars(activeProfile?.id, 'alphabet', 1);
    }
  };

  const handleHear = () => {
    burstConfetti();
    playTapPop();
    maybeAwardCycleStar();
    speakText(`${card.char}. ${card.char} for ${card.word}`, 0.9, 1.2);
  };

  const handlePrev = () => {
    playTapPop();
    const prevIdx =
      (index - 1 + ALPHABET_CARDS.length) % ALPHABET_CARDS.length;
    if (prevIdx === 0) {
      passAwardedRef.current = false;
    }
    setIndex(prevIdx);
  };

  const handleNext = () => {
    playTapPop();
    maybeAwardCycleStar();
    const nextIdx = (index + 1) % ALPHABET_CARDS.length;
    if (nextIdx === 0) {
      passAwardedRef.current = false;
    }
    setIndex(nextIdx);
  };

  return (
    <div className="min-h-dvh max-w-md md:max-w-2xl lg:max-w-5xl mx-auto pb-8">
      <ModuleHeader
        title="ABC Letters"
        activeProfile={activeProfile}
        onNavigate={onNavigate}
      />

      <main className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="w-full flex flex-col items-center">
          <div className="w-full flex items-center justify-between gap-2 text-sm font-bold text-muted-foreground mb-1">
            <span>Tap a letter to hear its word</span>
            <span className="tabular-nums shrink-0">
              {index + 1} / {ALPHABET_CARDS.length}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.button
              key={card.char}
              type="button"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={handleHear}
              aria-label={`${card.char} for ${card.word}. Tap to hear.`}
              className="w-full bg-card rounded-[2rem] kid-shadow p-6 sm:p-8 flex flex-col items-center mb-5 mt-2 cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div
                className="text-[clamp(4rem,16vw,6rem)] leading-none mb-3 select-none"
                aria-hidden="true"
              >
                {card.emoji}
              </div>
              <div className="font-display text-[clamp(4rem,16vw,6rem)] font-bold text-primary leading-none">
                {card.char}
              </div>
              <div className="font-display text-[clamp(1.25rem,5vw,1.5rem)] font-bold text-foreground mt-2 text-center break-words">
                {card.char} for {card.word}
              </div>
            </motion.button>
          </AnimatePresence>

          <button
            type="button"
            onClick={handleHear}
            className="w-full min-h-16 py-3 px-4 rounded-3xl bg-kid-green text-white font-bold text-lg sm:text-xl kid-shadow active:scale-95 flex items-center justify-center gap-2 mb-4 transition-transform cursor-pointer"
          >
            <span aria-hidden="true">🔊</span>
            <span>Tap to hear</span>
          </button>

          <div className="flex gap-3 sm:gap-4 w-full">
            <button
              type="button"
              onClick={handlePrev}
              className="flex-1 min-h-14 py-3 px-4 rounded-3xl bg-card font-bold text-base sm:text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              <span aria-hidden="true">⬅️ </span>Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 min-h-14 py-3 px-4 rounded-3xl bg-primary text-white font-bold text-base sm:text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              Next<span aria-hidden="true"> ➡️</span>
            </button>
          </div>
        </div>

        <section
          aria-label="Alphabet quick jump"
          className="w-full bg-card rounded-3xl kid-shadow p-3 sm:p-4"
        >
          <p className="font-display text-base font-bold text-muted-foreground mb-3 text-center">
            Pick a letter
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {ALPHABET_CARDS.map((item, idx) => (
              <button
                key={item.char}
                type="button"
                onClick={() => {
                  playTapPop();
                  if (idx === 0) passAwardedRef.current = false;
                  setIndex(idx);
                }}
                aria-label={`Letter ${item.char}`}
                aria-pressed={idx === index}
                className={`min-w-[44px] min-h-[44px] rounded-xl font-display font-bold text-base transition-all cursor-pointer ${
                  idx === index
                    ? 'bg-primary text-white scale-105'
                    : 'bg-muted/80 text-foreground hover:bg-muted'
                }`}
              >
                {item.char}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
