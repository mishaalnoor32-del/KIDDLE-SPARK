import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ModuleHeader } from '../components/ModuleHeader';
import { TRACING_CHARS } from '../data/learningData';
import type { AppRoute, ChildProfile } from '../types/kiddiespark';
import { burstConfetti, playSuccessChime, playTapPop } from '../utils/feedback';
import { addStars } from '../utils/storage';

interface TracingPageProps {
  activeProfile: ChildProfile | null;
  onNavigate: (route: AppRoute) => void;
}

export function TracingPage({ activeProfile, onNavigate }: TracingPageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const maskPixelsRef = useRef<Uint8Array | null>(null);
  const targetPixelsRef = useRef(0);
  const completedRef = useRef(false);

  const [charIndex, setCharIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [canvasSize, setCanvasSize] = useState(280);

  const char = TRACING_CHARS[charIndex];

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setProgress(0);
    setCompleted(false);
    completedRef.current = false;
  }, []);

  const setupCanvas = useCallback(
    async (resetDrawing: boolean) => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Ignore if FontFaceSet is unavailable
      }

      const available = Math.max(160, (container.clientWidth || 280) - 32);
      const size = Math.min(available, 340);
      if (canvas.width === size && !resetDrawing) return;

      let prevSnapshot: HTMLCanvasElement | null = null;
      if (!resetDrawing && canvas.width > 0 && canvas.height > 0) {
        prevSnapshot = document.createElement('canvas');
        prevSnapshot.width = canvas.width;
        prevSnapshot.height = canvas.height;
        prevSnapshot.getContext('2d')?.drawImage(canvas, 0, 0);
      }

      setCanvasSize(size);
      canvas.width = size;
      canvas.height = size;

      const offscreen = document.createElement('canvas');
      offscreen.width = size;
      offscreen.height = size;
      const octx = offscreen.getContext('2d');
      if (octx) {
        octx.fillStyle = '#000';
        octx.strokeStyle = '#000';
        octx.lineWidth = Math.max(8, Math.floor(size * 0.035));
        octx.lineJoin = 'round';
        octx.font = `bold ${Math.floor(size * 0.72)}px Fredoka, sans-serif`;
        octx.textAlign = 'center';
        octx.textBaseline = 'middle';
        octx.strokeText(char, size / 2, size / 2);
        octx.fillText(char, size / 2, size / 2);

        const data = octx.getImageData(0, 0, size, size).data;
        const mask = new Uint8Array(size * size);
        let count = 0;
        for (let i = 0; i < mask.length; i++) {
          if (data[i * 4 + 3] > 0) {
            mask[i] = 1;
            count++;
          }
        }
        maskPixelsRef.current = mask;
        targetPixelsRef.current = count;
      }

      if (resetDrawing) {
        clearCanvas();
      } else if (prevSnapshot) {
        canvas.getContext('2d')?.drawImage(prevSnapshot, 0, 0, size, size);
      }
    },
    [char, clearCanvas]
  );

  useEffect(() => {
    let active = true;
    setupCanvas(true);

    const container = containerRef.current;
    let observer: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        if (active) setupCanvas(false);
      });
      observer.observe(container);
    }
    const onResize = () => {
      if (active) setupCanvas(false);
    };
    window.addEventListener('resize', onResize);

    return () => {
      active = false;
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [setupCanvas]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return { x: 0, y: 0 };
    }
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const evaluateCoverage = () => {
    const canvas = canvasRef.current;
    const mask = maskPixelsRef.current;
    if (!canvas || !mask) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const total = Math.min(mask.length, Math.floor(data.length / 4));
    let matched = 0;
    for (let i = 0; i < total; i++) {
      if (mask[i] === 1 && data[i * 4 + 3] > 0) {
        matched++;
      }
    }
    const ratio = targetPixelsRef.current
      ? matched / targetPixelsRef.current
      : 0;
    setProgress(Math.min(1, ratio));
    if (ratio > 0.5 && !completedRef.current) {
      completedRef.current = true;
      setCompleted(true);
      burstConfetti();
      playSuccessChime();
      addStars(activeProfile?.id, 'tracing', 1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;

    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#D6286B';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.strokeStyle = '#D6286B';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    evaluateCoverage();
  };

  return (
    <div className="min-h-dvh max-w-md md:max-w-2xl lg:max-w-5xl mx-auto pb-8">
      <ModuleHeader
        title="Tracing"
        activeProfile={activeProfile}
        onNavigate={onNavigate}
      />

      <main className="px-4 sm:px-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <section aria-label="Tracing pad">
          <p className="text-center text-muted-foreground mb-2 font-medium">
            Trace {char} with your finger! <span aria-hidden="true">✏️</span>
          </p>

          <div
            ref={containerRef}
            className="relative bg-card rounded-[2rem] kid-shadow p-4 flex items-center justify-center mb-4"
          >
            <span
              aria-hidden="true"
              className="absolute font-display font-bold text-muted-foreground select-none pointer-events-none"
              style={{
                fontSize: `${Math.floor(canvasSize * 0.72)}px`,
                lineHeight: 1,
                opacity: 0.18,
              }}
            >
              {char}
            </span>

            <canvas
              ref={canvasRef}
              role="img"
              aria-label={`Tracing canvas for ${char}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="no-select relative z-10 rounded-2xl touch-none cursor-crosshair max-w-full"
            />

            {completed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                aria-hidden="true"
                className="absolute top-3 right-3 text-4xl z-20 pointer-events-none"
              >
                ⭐
              </motion.div>
            )}
          </div>

          <div
            className="h-4 bg-muted rounded-full overflow-hidden mb-4"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-label="Tracing progress"
          >
            <motion.div
              className="h-full bg-kid-green rounded-full"
              animate={{ width: `${Math.round(progress * 100)}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                playTapPop();
                setCharIndex(
                  (i) => (i - 1 + TRACING_CHARS.length) % TRACING_CHARS.length
                );
              }}
              className="min-h-14 py-3 px-3 rounded-3xl bg-card font-bold text-base sm:text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              <span aria-hidden="true">⬅️ </span>Back
            </button>
            <button
              type="button"
              onClick={() => {
                playTapPop();
                clearCanvas();
              }}
              className="min-h-14 py-3 px-3 rounded-3xl bg-card font-bold text-base sm:text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              <span aria-hidden="true">🧽 </span>Clear
            </button>
            <button
              type="button"
              onClick={() => {
                playTapPop();
                setCharIndex((i) => (i + 1) % TRACING_CHARS.length);
              }}
              className="min-h-14 py-3 px-3 rounded-3xl bg-primary text-white font-bold text-base sm:text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
            >
              Next<span aria-hidden="true"> ➡️</span>
            </button>
          </div>

          {completed && (
            <motion.p
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              role="status"
              aria-live="polite"
              className="text-center font-display text-2xl font-bold text-kid-green mt-4"
            >
              Great job! <span aria-hidden="true">⭐⭐⭐</span>
            </motion.p>
          )}
        </section>

        <section
          aria-label="Pick a letter or number to trace"
          className="w-full bg-card rounded-3xl kid-shadow p-3 sm:p-4"
        >
          <p className="font-display text-base font-bold text-muted-foreground mb-3 text-center">
            Pick a letter or number
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {TRACING_CHARS.map((item, idx) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  playTapPop();
                  setCharIndex(idx);
                }}
                aria-label={`Trace ${item}`}
                aria-pressed={idx === charIndex}
                className={`min-w-[44px] min-h-[44px] px-2 rounded-xl font-display font-bold text-base transition-all cursor-pointer ${
                  idx === charIndex
                    ? 'bg-primary text-white scale-105'
                    : 'bg-muted/80 text-foreground hover:bg-muted'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
