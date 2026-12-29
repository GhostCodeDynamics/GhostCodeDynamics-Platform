import { useEffect, useRef, useState } from "react";
import { createHeroScene } from "./heroScene";
import { HeroFallback } from "./HeroFallback";

/**
 * Lazy-loaded React 19 wrapper for the native Three.js hero sculpture.
 * Handles WebGL failure gracefully and ensures complete GPU resource cleanup.
 */
export default function HeroSculpture({ onReady }) {
  const hostRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sceneHandle = createHeroScene(container, {
      reducedMotion: prefersReduced,
      onReady: () => onReady?.(),
      onError: () => setFailed(true),
    });

    if (!sceneHandle) {
      setFailed(true);
      return;
    }

    return () => {
      sceneHandle.dispose();
    };
  }, [onReady]);

  if (failed) {
    return <HeroFallback />;
  }

  return (
    <div
      ref={hostRef}
      className="h-full w-full"
      role="img"
      aria-label="Interactive 3D black-chrome digital sculpture representing GhostCode Dynamics engineering and intelligence"
    />
  );
}
