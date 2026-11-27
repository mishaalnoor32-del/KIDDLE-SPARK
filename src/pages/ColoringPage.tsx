import { useState } from 'react';
import { motion } from 'motion/react';
import { ColoringCanvas } from '../components/ColoringCanvas';
import { COLORING_TEMPLATES } from '../components/ColoringOutlines';
import { ModuleHeader } from '../components/ModuleHeader';
import { COLORING_PALETTE } from '../data/learningData';
import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import { burstConfetti, playSuccessChime, playTapPop } from '../utils/feedback';
import { addStars } from '../utils/storage';

interface ColoringPageProps {
  activeProfile: ChildProfile | null;
  onNavigate: (route: AppRoute) => void;
}

const LIGHT_SWATCH_HEXES = new Set(['#FFD93D', '#FF9F45']);

export function ColoringPage({ activeProfile, onNavigate }: ColoringPageProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [color, setColor] = useState(COLORING_PALETTE[0].hex);

  const template = COLORING_TEMPLATES.find((t) => t.id === selectedId) || null;

  return (
    <div className="min-h-dvh max-w-md md:max-w-3xl lg:max-w-5xl mx-auto pb-8">
      <ModuleHeader
        title="Coloring"
        activeProfile={activeProfile}
        onNavigate={onNavigate}
      />

      {template ? (
        <main className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section aria-label={`Coloring ${template.name}`}>
            <div className="flex items-center justify-between gap-3 mb-3 lg:hidden">
              <button
                type="button"
                onClick={() => {
                  playTapPop();
                  setSelectedId(null);
                }}
                className="min-h-[44px] px-4 py-2 rounded-full bg-card font-bold kid-shadow active:scale-95 transition-transform cursor-pointer"
              >
                ← Pick another
              </button>
            </div>

            <p className="text-center text-muted-foreground mb-3 font-medium">
              Color the {template.name} with your finger!{' '}
              <span aria-hidden="true">🖍️</span>
            </p>

            <ColoringCanvas
              title={template.name}
              outline={template.outline}
              color={color}
              onComplete={() => {
                burstConfetti();
                playSuccessChime();
                addStars(activeProfile?.id, 'coloring', 1);
              }}
            />
          </section>

          <section aria-label="Color palette and tools">
            <div className="hidden lg:flex items-center justify-start mb-4">
              <button
                type="button"
                onClick={() => {
                  playTapPop();
                  setSelectedId(null);
                }}
                className="min-h-[44px] px-5 py-2 rounded-full bg-card font-bold kid-shadow active:scale-95 transition-transform cursor-pointer"
              >
                ← Pick another
              </button>
            </div>

            <div className="bg-card rounded-3xl kid-shadow p-4 sm:p-5 mb-4">
              <p className="text-center font-bold text-sm text-muted-foreground mb-3">
                Colors
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-4 gap-3 justify-items-center">
                {COLORING_PALETTE.map((swatch) => {
                  const isSelected = color === swatch.hex;
                  const useDarkCheck = LIGHT_SWATCH_HEXES.has(swatch.hex);
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => {
                        playTapPop();
                        setColor(swatch.hex);
                      }}
                      className={`w-11 h-11 rounded-full shrink-0 border-4 flex items-center justify-center font-bold text-base transition-transform active:scale-90 cursor-pointer ${
                        isSelected
                          ? 'border-foreground scale-110'
                          : 'border-border shadow-sm'
                      }`}
                      style={{
                        backgroundColor: swatch.hex,
                        color: useDarkCheck ? '#0F172A' : '#FFFFFF',
                      }}
                      aria-label={`Select ${swatch.name}`}
                      aria-pressed={isSelected}
                    >
                      {isSelected && <span aria-hidden="true">✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </main>
      ) : (
        <main className="px-4 sm:px-5">
          <p className="text-center text-muted-foreground mb-4 font-medium">
            Pick a picture to color! <span aria-hidden="true">🎨</span>
          </p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] sm:grid-cols-3 md:grid-cols-5 gap-3">
            {COLORING_TEMPLATES.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.03 }}
                onClick={() => {
                  playTapPop();
                  setSelectedId(item.id);
                }}
                className="min-h-[100px] p-3 rounded-3xl bg-card kid-shadow flex flex-col items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <span className="text-4xl" aria-hidden="true">
                  {item.emoji}
                </span>
                <span className="text-xs sm:text-sm font-bold mt-1.5 text-foreground text-center break-words">
                  {item.name}
                </span>
              </motion.button>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
