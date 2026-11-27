import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface ColoringCanvasProps {
  title: string;
  outline: ReactNode;
  color: string;
  onComplete?: () => void;
}

export function ColoringCanvas({
  title,
  outline,
  color,
  onComplete,
}: ColoringCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const completedRef = useRef(false);
  const [size, setSize] = useState(280);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    completedRef.current = false;
  }, []);

  const syncSize = useCallback(
    (resetDrawing: boolean) => {
      const wrapper = wrapperRef.current;
      const canvas = canvasRef.current;
      if (!wrapper || !canvas) return;

      const available = Math.max(160, (wrapper.clientWidth || 280) - 24);
      const nextSize = Math.min(available, 360);
      if (canvas.width === nextSize && !resetDrawing) return;

      let prevSnapshot: HTMLCanvasElement | null = null;
      if (!resetDrawing && canvas.width > 0 && canvas.height > 0) {
        prevSnapshot = document.createElement('canvas');
        prevSnapshot.width = canvas.width;
        prevSnapshot.height = canvas.height;
        prevSnapshot.getContext('2d')?.drawImage(canvas, 0, 0);
      }

      setSize(nextSize);
      canvas.width = nextSize;
      canvas.height = nextSize;

      if (resetDrawing) {
        clearCanvas();
      } else if (prevSnapshot) {
        canvas
          .getContext('2d')
          ?.drawImage(prevSnapshot, 0, 0, nextSize, nextSize);
      }
    },
    [clearCanvas]
  );

  useEffect(() => {
    syncSize(true);

    const wrapper = wrapperRef.current;
    let observer: ResizeObserver | null = null;
    if (wrapper && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => syncSize(false));
      observer.observe(wrapper);
    }
    const onResize = () => syncSize(false);
    window.addEventListener('resize', onResize);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [outline, syncSize]);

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

  const drawDot = (pt: { x: number; y: number }) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPoint(e);
    lastPointRef.current = pt;
    drawDot(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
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
    if (completedRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let painted = 0;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] > 0) painted++;
    }
    if (painted / (canvas.width * canvas.height) > 0.12) {
      completedRef.current = true;
      onComplete?.();
    }
  };

  return (
    <div className="w-full">
      <div
        ref={wrapperRef}
        className="relative bg-white rounded-[2rem] kid-shadow p-3 flex items-center justify-center mb-4"
      >
        <div
          className="relative max-w-full"
          style={{ width: size, height: size }}
        >
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Coloring canvas for ${title}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="no-select absolute inset-0 rounded-2xl touch-none cursor-crosshair max-w-full"
            style={{ width: size, height: size }}
          />
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none max-w-full"
            style={{ width: size, height: size }}
          >
            {outline}
          </svg>
        </div>
      </div>

      <button
        type="button"
        onClick={clearCanvas}
        className="w-full min-h-14 py-3 px-4 rounded-3xl bg-card font-bold text-lg kid-shadow active:scale-95 transition-transform mb-3 cursor-pointer"
      >
        <span aria-hidden="true">🧽 </span>Clear
      </button>
    </div>
  );
}
