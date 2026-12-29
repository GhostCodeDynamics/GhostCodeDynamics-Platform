// Polished immediate architectural fallback displayed while Three.js initializes,
// on reduced-motion preference, or if WebGL is unavailable.
export function HeroFallback({ className = "" }) {
  return (
    <div
      className={`pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[380px]">
        {/* Outer architectural halo */}
        <div className="absolute inset-0 rounded-full border border-white/[0.08] bg-[radial-gradient(circle_at_35%_30%,rgba(145,135,242,0.22),rgba(17,17,22,0.65)_52%,rgba(8,8,10,0)_76%)]" />
        {/* Counter-angled machined ellipses */}
        <div className="absolute inset-[10%] rounded-full border border-[#9187F2]/35 [transform:rotateX(64deg)_rotateZ(24deg)]" />
        <div className="absolute inset-[14%] rounded-full border border-white/20 [transform:rotateX(70deg)_rotateZ(-36deg)]" />
        <div className="absolute inset-[20%] rounded-full border border-[#9187F2]/25 [transform:rotateY(62deg)_rotateZ(16deg)]" />
        {/* Obsidian core silhouette */}
        <div className="absolute inset-[26%] rounded-full border border-white/15 bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.22),rgba(145,135,242,0.34)_24%,rgba(16,16,24,0.96)_62%,#08080a_100%)] shadow-[0_0_90px_rgba(145,135,242,0.22)]" />
      </div>
    </div>
  );
}
