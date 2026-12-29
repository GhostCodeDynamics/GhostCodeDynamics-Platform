import { useEffect, useRef } from "react";

const NODE_COUNT = 96;
const LINK_DIST = 148;
const MOUSE_RADIUS = 190;

export function HeroNeuralField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let time = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const pulses = [];

    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      bx: (i % 12) / 11,
      by: Math.floor(i / 12) / 7,
      x: 0,
      y: 0,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      ox: (Math.random() - 0.5) * 80,
      oy: (Math.random() - 0.5) * 80,
      size: 1.5 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2,
      hue: i % 3 === 0 ? "violet" : i % 3 === 1 ? "cyan" : "neutral",
    }));

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect?.width || window.innerWidth));
      height = Math.max(1, Math.floor(rect?.height || window.innerHeight));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const n of nodes) {
        n.x = n.bx * width + n.ox;
        n.y = n.by * height + n.oy;
      }
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      pulses.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 8,
        alpha: 0.75,
      });
    };

    resize();
    window.addEventListener("resize", resize);
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerleave", onLeave);
    parent?.addEventListener("pointerdown", onClick);

    const draw = () => {
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      // Subtle animated ambient cursor aura
      if (pointer.active) {
        const g = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        g.addColorStop(0, isDark ? "rgba(145, 135, 242, 0.22)" : "rgba(107, 78, 255, 0.14)");
        g.addColorStop(0.5, isDark ? "rgba(125, 211, 252, 0.08)" : "rgba(145, 135, 242, 0.05)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Expand & draw click shockwave pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += 7.5;
        p.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(145, 135, 242, ${p.alpha.toFixed(3)})`
          : `rgba(91, 79, 214, ${(p.alpha * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (p.alpha < 0.02) pulses.splice(i, 1);
      }

      // Update node positions with silky wave drift + magnetic pointer interaction
      time += prefersReduced ? 0 : 0.012;
      for (const n of nodes) {
        if (!prefersReduced) {
          n.x += n.vx + Math.sin(time + n.phase) * 0.22;
          n.y += n.vy + Math.cos(time * 0.85 + n.phase) * 0.22;
        }

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_RADIUS && dist > 1) {
            const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.032;
            n.x += dx * force * 0.5;
            n.y += dy * force * 0.5;
          }
        }
      }

      // Draw crisp connecting constellation threads
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const proximity = 1 - dist / LINK_DIST;
            const nearMouse =
              pointer.active &&
              (Math.hypot(pointer.x - a.x, pointer.y - a.y) < MOUSE_RADIUS ||
                Math.hypot(pointer.x - b.x, pointer.y - b.y) < MOUSE_RADIUS);

            const alpha = nearMouse
              ? proximity * (isDark ? 0.65 : 0.45)
              : proximity * (isDark ? 0.22 : 0.14);

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = nearMouse
              ? isDark
                ? `rgba(167, 155, 255, ${alpha.toFixed(3)})`
                : `rgba(91, 79, 214, ${alpha.toFixed(3)})`
              : isDark
                ? `rgba(210, 214, 232, ${alpha.toFixed(3)})`
                : `rgba(48, 52, 59, ${alpha.toFixed(3)})`;
            ctx.lineWidth = nearMouse ? 1.15 : 0.7;
            ctx.stroke();
          }
        }
      }

      // Draw glowing precision nodes
      for (const n of nodes) {
        const nearMouse =
          pointer.active && Math.hypot(pointer.x - n.x, pointer.y - n.y) < MOUSE_RADIUS;
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearMouse ? n.size * 1.65 : n.size, 0, Math.PI * 2);
        if (n.hue === "violet" || nearMouse) {
          ctx.fillStyle = isDark
            ? nearMouse
              ? "rgba(185, 175, 255, 0.98)"
              : "rgba(145, 135, 242, 0.78)"
            : nearMouse
              ? "rgba(91, 79, 214, 0.95)"
              : "rgba(116, 102, 230, 0.62)";
        } else if (n.hue === "cyan") {
          ctx.fillStyle = isDark ? "rgba(125, 211, 252, 0.62)" : "rgba(56, 130, 196, 0.45)";
        } else {
          ctx.fillStyle = isDark ? "rgba(236, 236, 242, 0.42)" : "rgba(48, 52, 59, 0.35)";
        }
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
      parent?.removeEventListener("pointerdown", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
