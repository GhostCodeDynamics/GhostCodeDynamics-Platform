import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 24;
const FRAME_URLS = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/turntable/frame_${String(i).padStart(2, "0")}.jpg`,
);

export function Turntable360Viewer({ poster }) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [readyCount, setReadyCount] = useState(0);
  const [interacted, setInteracted] = useState(false);

  const floatRef = useRef(0);
  const velRef = useRef(0.065); // Calm continuous auto-spin
  const dragRef = useRef({ active: false, lastX: 0 });
  const preloadedRef = useRef([]);

  // Preload all 24 Cycles frames immediately for zero-flicker 360° scrubbing
  useEffect(() => {
    let loaded = 0;
    const imgs = FRAME_URLS.map((src) => {
      const img = new Image();
      img.onload = () => {
        loaded += 1;
        setReadyCount(loaded);
      };
      img.src = src;
      return img;
    });
    preloadedRef.current = imgs;
  }, []);

  // Silky 60fps auto-rotate + inertia damping loop
  useEffect(() => {
    let raf;
    let lastIdx = 0;
    const tick = () => {
      if (!dragRef.current.active) {
        floatRef.current += velRef.current;
        // Gently ease spin velocity back toward calm idle drift
        velRef.current += (0.065 - velRef.current) * 0.04;
      }
      const nextIdx =
        ((Math.round(floatRef.current) % FRAME_COUNT) + FRAME_COUNT) % FRAME_COUNT;
      if (nextIdx !== lastIdx) {
        lastIdx = nextIdx;
        setFrameIndex(nextIdx);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, lastX: e.clientX };
    setInteracted(true);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    // Invert drag so spinning feels natural like turning a real object
    const delta = -dx * 0.095;
    floatRef.current += delta;
    velRef.current = delta * 0.65;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const allLoaded = readyCount >= 4;
  const activeSrc = allLoaded ? FRAME_URLS[frameIndex] : poster;

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="img"
      aria-label="Interactive 360 degree Blender Cycles liquid-glass sculpture"
      className="relative flex h-full w-full items-center justify-center touch-none select-none cursor-grab active:cursor-grabbing"
    >
      <img
        src={activeSrc}
        alt="GhostCode Dynamics liquid-glass 3D sculpture"
        draggable={false}
        className="h-full w-full object-contain mix-blend-screen select-none pointer-events-none"
        style={{
          maskImage: "radial-gradient(circle at center, black 58%, transparent 76%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 58%, transparent 76%)",
        }}
      />
      {!interacted && (
        <span className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/55 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#dcd8ff]/90 backdrop-blur">
          Drag to rotate 360°
        </span>
      )}
    </div>
  );
}
