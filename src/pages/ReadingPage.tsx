import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ModuleHeader } from '../components/ModuleHeader';
import { STORIES } from '../data/learningData';
import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import {
  burstConfetti,
  cancelSpeech,
  playSuccessChime,
  playTapPop,
  speakText,
} from '../utils/feedback';
import { addStars } from '../utils/storage';

interface ReadingPageProps {
  activeProfile: ChildProfile | null;
  onNavigate: (route: AppRoute) => void;
}

export function ReadingPage({ activeProfile, onNavigate }: ReadingPageProps) {
  const [storyIndex, setStoryIndex] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [autoRead, setAutoRead] = useState(true);

  const story = STORIES[storyIndex];
  const isLastLine = lineIndex >= story.lines.length - 1;

  useEffect(() => {
    if (autoRead) {
      speakText(story.lines[lineIndex], 0.65, 1.1);
    }
    return () => {
      cancelSpeech();
    };
  }, [storyIndex, lineIndex, story.lines, autoRead]);

  const handleToggleAutoRead = () => {
    playTapPop();
    setAutoRead((prev) => {
      const next = !prev;
      if (!next) {
        cancelSpeech();
      }
      return next;
    });
  };

  const handleAdvance = () => {
    if (!isLastLine) {
      playTapPop();
      setLineIndex((l) => l + 1);
    } else {
      burstConfetti();
      playSuccessChime();
      addStars(activeProfile?.id, 'reading', 1);
      setStoryIndex((s) => (s + 1) % STORIES.length);
      setLineIndex(0);
    }
  };

  return (
    <div className="min-h-dvh max-w-md md:max-w-2xl lg:max-w-5xl mx-auto pb-8">
      <ModuleHeader
        title="Reading"
        activeProfile={activeProfile}
        onNavigate={onNavigate}
      />

      <main className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <section aria-label="Story reader">
          <div className="bg-card rounded-3xl kid-shadow p-5 sm:p-6 mb-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-4xl sm:text-5xl shrink-0" aria-hidden="true">
                  {story.emoji}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-primary break-words">
                  {story.title}
                </h2>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleAutoRead}
                  aria-pressed={autoRead}
                  className={`min-h-[44px] px-3 py-2 rounded-full text-xs sm:text-sm font-bold kid-shadow active:scale-95 transition-transform cursor-pointer ${
                    autoRead
                      ? 'bg-kid-green text-white'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  <span aria-hidden="true">{autoRead ? '🔊 ' : '🔇 '}</span>
                  Auto-read {autoRead ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  onClick={() => speakText(story.lines[lineIndex], 0.65, 1.1)}
                  className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-kid-yellow text-foreground kid-shadow flex items-center justify-center text-xl active:scale-90 transition-transform shrink-0 cursor-pointer"
                  aria-label="Read line aloud"
                >
                  <span aria-hidden="true">🗣️</span>
                </button>
              </div>
            </div>

            <div className="min-h-32 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${storyIndex}-${lineIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-snug"
                >
                  {story.lines[lineIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div
              className="flex justify-between mt-5"
              role="progressbar"
              aria-label="Story line progress"
              aria-valuemin={1}
              aria-valuemax={story.lines.length}
              aria-valuenow={lineIndex + 1}
            >
              {story.lines.map((line, idx) => (
                <span
                  key={line}
                  className={`h-2 flex-1 mx-1 rounded-full transition-colors ${
                    idx <= lineIndex ? 'bg-kid-green' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdvance}
            className="w-full min-h-14 py-3 px-4 rounded-3xl bg-primary text-white font-bold text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
          >
            {isLastLine ? (
              <>
                <span aria-hidden="true">🎉 </span>Finish &amp; Next Story
              </>
            ) : (
              <>
                Next<span aria-hidden="true"> ➡️</span>
              </>
            )}
          </button>
        </section>

        <section aria-label="Word match">
          <h3 className="font-display text-xl font-bold mb-3 text-foreground">
            Word Match
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {story.words.map((item) => (
              <button
                key={item.word}
                type="button"
                onClick={() => {
                  burstConfetti();
                  playTapPop();
                  speakText(item.word, 0.75, 1.15);
                }}
                className="bg-card rounded-2xl p-3 sm:p-4 min-h-16 kid-shadow active:scale-95 flex items-center gap-2.5 sm:gap-3 transition-transform cursor-pointer text-start"
              >
                <span className="text-3xl sm:text-4xl shrink-0" aria-hidden="true">
                  {item.emoji}
                </span>
                <span className="font-display text-xl sm:text-2xl font-bold text-foreground break-words min-w-0">
                  {item.word}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
