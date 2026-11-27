import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface DottedTraceCanvasProps {
  char: string;
  color?: string;
  onComplete?: () => void;
}

export function DottedTraceCanvas({
  char,
  color = '#D6286B',
  onComplete,
}: DottedTraceCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const guideCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const maskPixelsRef = useRef<Uint8Array | null>(null);
  const targetPixelsRef = useRef(0);
  const completedRef = useRef(false);

  const [completed, setCompleted] = useState(false);
  const [progress, setProgress] = useState(0);

  const clearDrawing = useCallback(() => {
    const canvas = drawCanvasRef.current;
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
      const drawCanvas = drawCanvasRef.current;
      const guideCanvas = guideCanvasRef.current;
      if (!container || !drawCanvas || !guideCanvas) return;

      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Proceed if FontFaceSet is unavailable
      }

      const available = Math.max(160, container.clientWidth || 280);
      const size = Math.min(available, 320);
      if (drawCanvas.width === size && !resetDrawing) return;

      let prevSnapshot: HTMLCanvasElement | null = null;
      if (!resetDrawing && drawCanvas.width > 0 && drawCanvas.height > 0) {
        prevSnapshot = document.createElement('canvas');
        prevSnapshot.width = drawCanvas.width;
        prevSnapshot.height = drawCanvas.height;
        prevSnapshot.getContext('2d')?.drawImage(drawCanvas, 0, 0);
      }

      drawCanvas.width = size;
      drawCanvas.height = size;
      guideCanvas.width = size;
      guideCanvas.height = size;

      const offscreen = document.createElement('canvas');
      offscreen.width = size;
      offscreen.height = size;
      const octx = offscreen.getContext('2d');
      if (octx) {
        octx.fillStyle = '#000';
        octx.strokeStyle = '#000';
        octx.lineWidth = Math.max(8, Math.floor(size * 0.035));
        octx.lineJoin = 'round';
        octx.font = `bold ${Math.floor(size * 0.7)}px Fredoka, sans-serif`;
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

      const gctx = guideCanvas.getContext('2d');
      if (gctx) {
        gctx.clearRect(0, 0, size, size);
        gctx.strokeStyle = 'rgba(100, 116, 139, 0.6)';
        gctx.lineWidth = 2.5;
        gctx.setLineDash([10, 8]);
        gctx.font = `bold ${Math.floor(size * 0.7)}px Fredoka, sans-serif`;
        gctx.textAlign = 'center';
        gctx.textBaseline = 'middle';
        gctx.strokeText(char, size / 2, size / 2);
      }

      if (resetDrawing) {
        clearDrawing();
      } else if (prevSnapshot) {
        drawCanvas
          .getContext('2d')
          ?.drawImage(prevSnapshot, 0, 0, size, size);
      }
    },
    [char, clearDrawing]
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
    const canvas = drawCanvasRef.current;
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

  const evaluateProgress = () => {
    const canvas = drawCanvasRef.current;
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
    if (ratio > 0.48 && !completedRef.current) {
      completedRef.current = true;
      setCompleted(true);
      onComplete?.();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;

    const ctx = drawCanvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    e.preventDefault();
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.strokeStyle = color;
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
    evaluateProgress();
  };

  return (
    <div className="w-full">
      <div className="relative bg-card rounded-[2rem] kid-shadow p-4 flex items-center justify-center mb-4">
        <div
          ref={containerRef}
          className="relative w-full max-w-full flex items-center justify-center"
        >
          <canvas
            ref={guideCanvasRef}
            aria-hidden="true"
            className="no-select absolute pointer-events-none rounded-2xl max-w-full"
          />
          <canvas
            ref={drawCanvasRef}
            role="img"
            aria-label={`Dotted tracing canvas for ${char}`}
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
              role="status"
              aria-live="polite"
              aria-label="Tracing complete"
              className="absolute top-1 right-1 text-4xl z-20 pointer-events-none"
            >
              <span aria-hidden="true">⭐</span>
            </motion.div>
          )}
        </div>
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

      <button
        type="button"
        onClick={clearDrawing}
        className="w-full min-h-14 py-3 px-4 rounded-3xl bg-card font-bold text-lg kid-shadow active:scale-95 transition-transform mb-2 cursor-pointer"
      >
        <span aria-hidden="true">🧽 </span>Clear & Try Again
      </button>
    </div>
  );
}
