import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DottedTraceCanvas } from '../components/DottedTraceCanvas';
import { ModuleHeader } from '../components/ModuleHeader';
import { NUMBER_CARDS } from '../data/learningData';
import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import {
  burstConfetti,
  playSuccessChime,
  playTapPop,
  speakText,
} from '../utils/feedback';
import { addStars } from '../utils/storage';

interface NumbersPageProps {
  activeProfile: ChildProfile | null;
  onNavigate: (route: AppRoute) => void;
}

export function NumbersPage({ activeProfile, onNavigate }: NumbersPageProps) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'learn' | 'trace'>('learn');
  const card = NUMBER_CARDS[index];

  const handleHear = () => {
    burstConfetti();
    playTapPop();
    speakText(`${card.word}. ${card.char}`, 0.65, 1.2);
  };

  return (
    <div className="min-h-dvh max-w-md md:max-w-2xl lg:max-w-3xl mx-auto pb-8">
      <ModuleHeader
        title="123 Numbers"
        activeProfile={activeProfile}
        onNavigate={onNavigate}
      />

      <main className="px-4 sm:px-5 flex flex-col items-center">
        <div className="flex gap-1 bg-card rounded-full p-1 kid-shadow mb-4 w-full max-w-sm">
          <button
            type="button"
            onClick={() => {
              playTapPop();
              setMode('learn');
            }}
            aria-pressed={mode === 'learn'}
            className={`flex-1 min-h-[44px] py-2 px-3 rounded-full font-bold text-sm transition cursor-pointer ${
              mode === 'learn'
                ? 'bg-kid-blue text-white'
                : 'text-foreground hover:bg-muted/50'
            }`}
          >
            <span aria-hidden="true">📖 </span>Learn
          </button>
          <button
            type="button"
            onClick={() => {
              playTapPop();
              setMode('trace');
            }}
            aria-pressed={mode === 'trace'}
            className={`flex-1 min-h-[44px] py-2 px-3 rounded-full font-bold text-sm transition cursor-pointer ${
              mode === 'trace'
                ? 'bg-kid-blue text-white'
                : 'text-foreground hover:bg-muted/50'
            }`}
          >
            <span aria-hidden="true">✏️ </span>Trace
          </button>
        </div>

        <div className="w-full max-w-md flex flex-col items-center">
          {mode === 'learn' ? (
            <>
              <AnimatePresence mode="wait">
                <motion.button
                  key={card.char}
                  type="button"
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={handleHear}
                  aria-label={`Number ${card.char}, ${card.word}. Tap to hear.`}
                  className="w-full bg-card rounded-[2rem] kid-shadow p-6 sm:p-8 flex flex-col items-center mb-5 mt-2 cursor-pointer active:scale-[0.99] transition-transform"
                >
                  <div
                    className="text-[clamp(4rem,16vw,6rem)] leading-none mb-3 select-none"
                    aria-hidden="true"
                  >
                    {card.emoji}
                  </div>
                  <div className="font-display text-[clamp(4rem,16vw,6rem)] font-bold text-kid-blue leading-none">
                    {card.char}
                  </div>
                  <div className="font-display text-[clamp(1.25rem,5vw,1.5rem)] font-bold text-foreground mt-2">
                    {card.word}
                  </div>
                </motion.button>
              </AnimatePresence>

              <button
                type="button"
                onClick={handleHear}
                className="w-full min-h-16 py-3 px-4 rounded-3xl bg-kid-green text-white font-bold text-lg sm:text-xl kid-shadow active:scale-95 flex items-center justify-center gap-2 mb-5 transition-transform cursor-pointer"
              >
                <span aria-hidden="true">🔊</span>
                <span>Tap to hear</span>
              </button>
            </>
          ) : (
            <>
              <p className="text-center text-muted-foreground mb-3 font-medium">
                Follow the dotted line and trace {card.word}!{' '}
                <span aria-hidden="true">✏️</span>
              </p>
              <DottedTraceCanvas
                char={card.char}
                color="#1D6FE8"
                onComplete={() => {
                  burstConfetti();
                  playSuccessChime();
                  addStars(activeProfile?.id, 'numbers', 1);
                }}
              />
            </>
          )}

          <div className="flex gap-3 sm:gap-4 w-full mt-2">
            <button
              type="button"
              onClick={() => {
                playTapPop();
                setIndex(
                  (i) => (i - 1 + NUMBER_CARDS.length) % NUMBER_CARDS.length
                );
              }}
              className="flex-1 min-h-14 py-3 px-4 rounded-3xl bg-card font-bold text-base sm:text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              <span aria-hidden="true">⬅️ </span>Back
            </button>
            <button
              type="button"
              onClick={() => {
                playTapPop();
                setIndex((i) => (i + 1) % NUMBER_CARDS.length);
              }}
              className="flex-1 min-h-14 py-3 px-4 rounded-3xl bg-kid-blue text-white font-bold text-base sm:text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              Next<span aria-hidden="true"> ➡️</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
