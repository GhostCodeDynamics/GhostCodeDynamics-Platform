import { useEffect, useRef, useState } from "react";

const RING_COUNT = 6;
const SEGMENTS_PER_RING = 44;
const RADIUS = 132;
const TUBE_WAVE = 26;
const PERSPECTIVE = 520;

// Build mathematical 3D points for intertwined sculpted glass ribbons
function buildRibbons() {
  const ribbons = [];
  for (let r = 0; r < RING_COUNT; r++) {
    const tiltX = (r / RING_COUNT) * Math.PI;
    const tiltY = (r * 1.15) % (Math.PI * 2);
    const pts = [];
    for (let i = 0; i <= SEGMENTS_PER_RING; i++) {
      const t = (i / SEGMENTS_PER_RING) * Math.PI * 2;
      const rad = RADIUS + Math.sin(t * 3 + r) * TUBE_WAVE;
      let x = Math.cos(t) * rad;
      let y = Math.sin(t) * rad * 0.62;
      let z = Math.sin(t * 2 + r * 0.8) * 58;

      // Apply per-ribbon fixed 3D orientation
      const cy = Math.cos(tiltY);
      const sy = Math.sin(tiltY);
      const x1 = x * cy + z * sy;
      const z1 = -x * sy + z * cy;

      const cx = Math.cos(tiltX);
      const sx = Math.sin(tiltX);
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;

      pts.push([x1, y2, z2]);
    }
    ribbons.push({
      id: r,
      pts,
      colorA: r % 3 === 0 ? "#9187F2" : r % 3 === 1 ? "#6B4EFF" : "#7DD3FC",
      colorB: r % 2 === 0 ? "#FFFFFF" : "#C4B5FD",
    });
  }
  return ribbons;
}

const RIBBONS = buildRibbons();

function rotatePoint([x, y, z], yaw, pitch) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;

  const cx = Math.cos(pitch);
  const sx = Math.sin(pitch);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;

  const scale = PERSPECTIVE / (PERSPECTIVE + z2);
  return {
    sx: 250 + x1 * scale,
    sy: 250 + y2 * scale,
    z: z2,
    scale,
  };
}

export function Interactive3DSphere() {
  const svgRef = useRef(null);
  const rotRef = useRef({ yaw: 0.4, pitch: 0.25, vx: 0.0045, vy: 0.0012 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const [frame, setFrame] = useState(0);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    let raf;
    const tick = () => {
      const r = rotRef.current;
      if (!dragRef.current.active) {
        r.yaw += r.vx;
        r.pitch += r.vy;
        // Gently damp spin velocity back toward a calm idle drift
        r.vx += (0.004 - r.vx) * 0.03;
        r.vy += (0.0012 - r.vy) * 0.03;
      }
      setFrame((f) => (f + 1) % 100000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setInteracted(true);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotRef.current.yaw += dx * 0.009;
    rotRef.current.pitch += dy * 0.009;
    rotRef.current.vx = dx * 0.006;
    rotRef.current.vy = dy * 0.006;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  // Suppress unused warning — frame drives 60fps re-projection
  void frame;
  const { yaw, pitch } = rotRef.current;

  // Build depth-sorted SVG line segments across all ribbons
  const segments = [];
  for (let r = 0; r < RIBBONS.length; r++) {
    const ribbon = RIBBONS[r];
    const projected = ribbon.pts.map((pt) => rotatePoint(pt, yaw, pitch));
    for (let i = 0; i < projected.length - 1; i++) {
      const p0 = projected[i];
      const p1 = projected[i + 1];
      const avgZ = (p0.z + p1.z) * 0.5;
      const depth = Math.max(0.15, Math.min(1, (avgZ + 210) / 420)); // 0=front, 1=back
      const front = 1 - depth;
      segments.push({
        key: `${r}-${i}`,
        x1: p0.sx,
        y1: p0.sy,
        x2: p1.sx,
        y2: p1.sy,
        z: avgZ,
        width: 2.2 + front * 11.5,
        opacity: 0.22 + front * 0.78,
        stroke: front > 0.62 ? ribbon.colorB : ribbon.colorA,
        glow: front > 0.58,
      });
    }
  }
  segments.sort((a, b) => b.z - a.z); // Painter's algorithm: back first

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      <svg
        ref={svgRef}
        viewBox="0 0 500 500"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="img"
        aria-label="Interactive 360 degree rotatable 3D vector sphere"
        className="h-full w-full touch-none select-none cursor-grab active:cursor-grabbing"
      >
        <defs>
          <radialGradient id="gcd-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9187F2" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#6B4EFF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#06040d" stopOpacity="0" />
          </radialGradient>
          <filter id="gcd-ribbon-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft luminous center core */}
        <circle cx="250" cy="250" r="175" fill="url(#gcd-core-glow)" />

        {/* Back + front depth-sorted sculpted 3D SVG ribbons */}
        <g strokeLinecap="round">
          {segments.map((s) => (
            <line
              key={s.key}
              x1={s.x1.toFixed(1)}
              y1={s.y1.toFixed(1)}
              x2={s.x2.toFixed(1)}
              y2={s.y2.toFixed(1)}
              stroke={s.stroke}
              strokeWidth={s.width.toFixed(2)}
              strokeOpacity={s.opacity.toFixed(2)}
              filter={s.glow ? "url(#gcd-ribbon-glow)" : undefined}
            />
          ))}
        </g>

        {/* Subtle dark hollow center depth */}
        <circle cx="250" cy="250" r="34" fill="#06040d" fillOpacity="0.58" />
        <circle cx="250" cy="250" r="34" fill="none" stroke="#9187F2" strokeOpacity="0.28" strokeWidth="1" />
      </svg>

      {!interacted && (
        <span className="pointer-events-none absolute bottom-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#dcd8ff]/85 backdrop-blur">
          Drag to rotate 360°
        </span>
      )}
    </div>
  );
}
