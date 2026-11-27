import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ModuleHeader } from '../components/ModuleHeader';
import { SHAPES_DATA } from '../data/learningData';
import type { AppRoute, ChildProfile, ShapeItem } from '../types/kiddiespark';
import {
  cannonConfetti,
  playErrorBoop,
  playSuccessChime,
  playTapPop,
} from '../utils/feedback';
import { addStars } from '../utils/storage';

function ShapeSvg({
  shape,
  filled,
}: {
  shape: ShapeItem;
  filled: boolean;
}) {
  const props = {
    fill: filled ? shape.color : 'none',
    stroke: filled ? shape.color : '#cbd5e1',
    strokeWidth: 5,
    strokeLinejoin: 'round' as const,
  };

  if (shape.id === 'circle') {
    return <circle cx="40" cy="40" r="32" {...props} />;
  }
  if (shape.id === 'square') {
    return <rect x="10" y="10" width="60" height="60" rx="8" {...props} />;
  }
  if (shape.id === 'triangle') {
    return <polygon points="40,8 72,68 8,68" {...props} />;
  }
  if (shape.id === 'star') {
    return (
      <polygon
        points="40,6 49,30 75,30 54,46 62,72 40,57 18,72 26,46 5,30 31,30"
        {...props}
      />
    );
  }
  return null;
}

interface ShapesPageProps {
  activeProfile: ChildProfile | null;
  onNavigate: (route: AppRoute) => void;
}

export function ShapesPage({ activeProfile, onNavigate }: ShapesPageProps) {
  const [selected, setSelected] = useState<ShapeItem | null>(null);
  const [matched, setMatched] = useState<Record<string, ShapeItem>>({});
  const [wrongId, setWrongId] = useState<string | null>(null);

  const wrongTimerRef = useRef<number | null>(null);
  const cancelConfettiRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
      }
      cancelConfettiRef.current?.();
    };
  }, []);

  const allMatched = Object.keys(matched).length === SHAPES_DATA.length;

  const handleSelectShape = (shape: ShapeItem) => {
    if (matched[shape.id]) return;
    playTapPop();
    setSelected(shape);
  };

  const handleTapSlot = (slot: ShapeItem) => {
    if (!selected || matched[slot.id]) return;
    if (selected.id === slot.id) {
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
        wrongTimerRef.current = null;
      }
      setWrongId(null);

      const next = { ...matched, [slot.id]: selected };
      setMatched(next);
      setSelected(null);
      playTapPop();
      if (Object.keys(next).length === SHAPES_DATA.length) {
        cancelConfettiRef.current?.();
        cancelConfettiRef.current = cannonConfetti();
        playSuccessChime();
        addStars(activeProfile?.id, 'shapes', 1);
      }
    } else {
      playErrorBoop();
      if (wrongTimerRef.current !== null) {
        window.clearTimeout(wrongTimerRef.current);
      }
      setWrongId(slot.id);
      wrongTimerRef.current = window.setTimeout(() => {
        setWrongId(null);
        wrongTimerRef.current = null;
      }, 500);
    }
  };

  return (
    <div className="min-h-dvh max-w-md md:max-w-2xl lg:max-w-3xl mx-auto pb-8">
      <ModuleHeader
        title="Shapes"
        activeProfile={activeProfile}
        onNavigate={onNavigate}
      />

      <main className="px-4 sm:px-5">
        <p className="text-center text-muted-foreground mb-3 font-medium">
          {selected
            ? `Now tap the ${selected.name} slot!`
            : 'Tap a shape, then tap its matching outline!'}
        </p>

        <div className="grid grid-cols-4 gap-2.5 sm:gap-3 mb-6">
          {SHAPES_DATA.map((shape) => {
            const isMatched = Boolean(matched[shape.id]);
            const isSelected = selected?.id === shape.id;
            return (
              <motion.button
                key={shape.id}
                type="button"
                whileTap={{ scale: 0.9 }}
                disabled={isMatched}
                onClick={() => handleSelectShape(shape)}
                className={`aspect-square rounded-2xl sm:rounded-3xl bg-card kid-shadow flex items-center justify-center transition-all cursor-pointer ${
                  isSelected ? 'ring-4 ring-primary scale-105' : ''
                } ${isMatched ? 'opacity-40 cursor-default' : ''}`}
                aria-label={`Select ${shape.name}`}
                aria-pressed={isSelected}
              >
                <svg
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                  className="w-9 h-9 sm:w-14 sm:h-14"
                >
                  <ShapeSvg shape={shape} filled />
                </svg>
              </motion.button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {SHAPES_DATA.map((slot) => {
            const isMatched = Boolean(matched[slot.id]);
            const isWrong = wrongId === slot.id;
            return (
              <motion.button
                key={slot.id}
                type="button"
                onClick={() => handleTapSlot(slot)}
                animate={isWrong ? { x: [0, -8, 8, -8, 0] } : {}}
                className={`relative aspect-square rounded-3xl kid-shadow flex items-center justify-center bg-card transition-colors cursor-pointer ${
                  isWrong ? 'bg-destructive/20' : ''
                }`}
                aria-label={`${slot.name} outline${isMatched ? ', matched' : ''}`}
              >
                <svg
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                  className="w-14 h-14 sm:w-20 sm:h-20"
                >
                  <ShapeSvg shape={slot} filled={isMatched} />
                </svg>
                {isMatched && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    aria-hidden="true"
                    className="absolute text-2xl sm:text-3xl"
                  >
                    ✅
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>

        {allMatched && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            role="status"
            aria-live="polite"
            className="text-center mt-6"
          >
            <p className="font-display text-3xl font-bold text-kid-green">
              You did it! <span aria-hidden="true">🎉</span>
            </p>
            <button
              type="button"
              onClick={() => {
                playTapPop();
                cancelConfettiRef.current?.();
                setMatched({});
                setSelected(null);
              }}
              className="mt-3 min-h-12 py-2.5 px-6 rounded-3xl bg-primary text-white font-bold kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              Play again <span aria-hidden="true">🔁</span>
            </button>
          </motion.div>
        )}
      </main>
    </div>
  );
}
