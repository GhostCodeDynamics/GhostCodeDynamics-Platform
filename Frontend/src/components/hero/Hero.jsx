import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ShieldCheck, Cloud, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import heroStudioImg from "../../assets/brand/hero-studio-laptop.webp";
import iconDark from "../../assets/brand/icon-dark.png";

// Source dimensions of hero-studio-laptop.webp (exact 16:9)
const IMG_W = 1344;
const IMG_H = 756;

// Exact projective homography computed from the 4 measured inner display corners
// of hero-studio-laptop.webp:
//   TL (865.59, 319.45), TR (1189.84, 308.82), BR (1158.44, 553.54), BL (829.87, 524.46)
// Maps a crisp 640x400 virtual dashboard box onto those 4 corners with 0.0000 px error.
const SCREEN_MATRIX3D =
  "matrix3d(0.21119602, -0.09328656, 0, -0.00024830, -0.14811249, 0.47535365, 0, -0.00007086, 0, 0, 1, 0, 865.59312265, 319.45190208, 0, 1)";

// Fixed 1344x756 virtual-stage coordinates so all 4 floating cards stay pixel-locked
// to the exact outer laptop bezel anchors across 1280px -> 2560px viewports.
const HERO_CARDS = [
  {
    id: "software",
    icon: Code2,
    title: "Custom",
    sub: "Software Development",
    chip: "Custom Software",
    left: 652,
    top: 186,
    width: 146,
    delay: 0.45,
    floatY: [0, -4, 0],
    dur: 5.5,
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Cybersecurity",
    sub: "Solutions",
    chip: "Cybersecurity",
    left: 632,
    top: 386,
    width: 142,
    delay: 0.6,
    floatY: [0, 4, 0],
    dur: 6.2,
  },
  {
    id: "api",
    icon: Cloud,
    title: "Cloud & DevOps",
    sub: "Solutions",
    chip: "Cloud & DevOps",
    left: 1094,
    top: 142,
    width: 148,
    delay: 0.52,
    floatY: [0, -4, 0],
    dur: 5.8,
  },
  {
    id: "marketing",
    icon: TrendingUp,
    title: "Digital Marketing",
    sub: "& IT Consulting",
    chip: "Digital Marketing",
    left: 1196,
    top: 386,
    width: 134,
    delay: 0.68,
    floatY: [0, 4, 0],
    dur: 6.6,
  },
];

/**
 * Photorealistic architectural hero matching the approved reference:
 * - True projective matrix3d() homography pins the conceptual GhostCode dark dashboard
 *   inside the real matte-black laptop screen at 0.00px corner error across all desktop widths.
 * - Dark readability scrim sits strictly OVER the background photo (never dimming the cards).
 * - 4 delicate circuit connector traces link each card straight to the laptop bezel.
 */
export function Hero() {
  const stageRef = useRef(null);
  const [stageScale, setStageScale] = useState(1);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setStageScale(w / IMG_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      aria-label="GhostCode Dynamics Hero"
      className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#08080A] pt-[76px] text-white lg:min-h-[84vh]"
    >
      {/* Full-bleed hero media layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#08080A]"
      >
        <div className="absolute inset-y-0 right-0 flex w-full items-center justify-end">
          <div
            ref={stageRef}
            className="relative h-full w-full lg:aspect-[16/9] lg:h-auto lg:min-h-full lg:w-auto lg:min-w-full"
          >
            {/* Layer 1: Background studio photo (exact 16:9 on lg+ so coordinates stay pixel-locked) */}
            <img
              src={heroStudioImg}
              alt=""
              width={IMG_W}
              height={IMG_H}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[74%_52%] lg:object-fill"
            />

            {/* Layer 2: Readability scrim strictly over the photo (below dashboard and cards) */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/78 via-[40%] to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/38" />

            {/* Layer 3: Scaled 1344x756 virtual coordinate plane for EXACT projective screen, trace & card lock */}
            <div
              className="pointer-events-none absolute left-0 top-0 z-10 hidden origin-top-left lg:block"
              style={{
                width: `${IMG_W}px`,
                height: `${IMG_H}px`,
                transform: `scale(${stageScale})`,
              }}
            >
              {/* True matrix3d()-warped 640x400 conceptual GhostCode dark dashboard UI */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "640px",
                  height: "400px",
                  transformOrigin: "0 0",
                  transform: SCREEN_MATRIX3D,
                }}
                className="overflow-hidden rounded-[7px] bg-[#0a0a11] p-3.5 shadow-[inset_0_0_28px_rgba(145,135,242,0.14)]"
              >
                {/* Inner control-panel shell (conceptual UI — zero real/private data) */}
                <div className="grid h-full grid-cols-12 gap-3">
                  {/* Left Sidebar */}
                  <div className="col-span-3 flex flex-col justify-between rounded-[8px] border border-white/[0.06] bg-[#101018] p-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <img src={iconDark} alt="" className="h-6 w-6 object-contain" />
                        <span className="h-2.5 w-16 rounded-full bg-white/75" />
                      </div>
                      <div className="mt-5 space-y-2.5">
                        <div className="flex items-center gap-2 rounded-[6px] bg-[#9187F2]/25 px-2.5 py-2">
                          <span className="h-2 w-2 rounded-full bg-[#9187F2]" />
                          <span className="h-2 w-14 rounded-full bg-white/85" />
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                          <span className="h-1.5 w-12 rounded-full bg-white/30" />
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                          <span className="h-1.5 w-16 rounded-full bg-white/25" />
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                          <span className="h-1.5 w-11 rounded-full bg-white/25" />
                        </div>
                        <div className="flex items-center gap-2 px-2.5 py-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                          <span className="h-1.5 w-14 rounded-full bg-white/20" />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border-t border-white/[0.06] pt-2.5">
                      <span className="h-5 w-5 rounded-full bg-[#9187F2]/80" />
                      <span className="h-2 w-16 rounded-full bg-white/35" />
                    </div>
                  </div>

                  {/* Main Dashboard Area */}
                  <div className="col-span-9 flex flex-col gap-3">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between rounded-[8px] border border-white/[0.06] bg-[#101018] px-3.5 py-2.5">
                      <span className="h-2.5 w-24 rounded-full bg-white/75" />
                      <div className="flex items-center gap-2">
                        <span className="h-4 w-20 rounded-full border border-white/[0.08] bg-white/[0.04]" />
                        <span className="h-5 w-5 rounded-full bg-[#9187F2]" />
                      </div>
                    </div>

                    {/* 3 Metric Cards */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="rounded-[8px] border border-white/[0.07] bg-[#12121b] p-3">
                        <span className="block h-1.5 w-10 rounded-full bg-[#9187F2]/80" />
                        <span className="mt-2.5 block h-3.5 w-14 rounded-full bg-white/85" />
                        <span className="mt-2 block h-1.5 w-20 rounded-full bg-white/25" />
                      </div>
                      <div className="rounded-[8px] border border-white/[0.07] bg-[#12121b] p-3">
                        <span className="block h-1.5 w-9 rounded-full bg-emerald-400/80" />
                        <span className="mt-2.5 block h-3.5 w-12 rounded-full bg-white/85" />
                        <span className="mt-2 block h-1.5 w-16 rounded-full bg-white/25" />
                      </div>
                      <div className="rounded-[8px] border border-white/[0.07] bg-[#12121b] p-3">
                        <span className="block h-1.5 w-11 rounded-full bg-[#9187F2]/70" />
                        <span className="mt-2.5 block h-3.5 w-11 rounded-full bg-white/85" />
                        <span className="mt-2 block h-1.5 w-20 rounded-full bg-white/25" />
                      </div>
                    </div>

                    {/* Middle Split: Activity Bars + Status Card */}
                    <div className="grid flex-1 grid-cols-12 gap-2.5">
                      <div className="col-span-8 flex flex-col justify-between rounded-[8px] border border-white/[0.07] bg-[#12121b] p-3">
                        <div className="flex items-center justify-between">
                          <span className="h-2 w-24 rounded-full bg-white/65" />
                          <span className="h-3 w-12 rounded-full bg-[#9187F2]/30" />
                        </div>
                        <div className="flex h-full items-end gap-2 pt-4">
                          {[35, 58, 44, 72, 62, 86, 68, 94, 74].map((h, i) => (
                            <span
                              key={i}
                              style={{ height: `${h}%` }}
                              className={`flex-1 rounded-t-[4px] ${
                                i === 7
                                  ? "bg-[#9187F2] shadow-[0_0_16px_rgba(145,135,242,0.45)]"
                                  : "bg-[#9187F2]/35"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="col-span-4 flex flex-col justify-between rounded-[8px] border border-white/[0.07] bg-[#12121b] p-3">
                        <div className="flex items-center justify-between">
                          <span className="h-2 w-14 rounded-full bg-white/60" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="h-1.5 w-11 rounded-full bg-white/25" />
                            <span className="h-1.5 w-9 rounded-full bg-emerald-400/75" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="h-1.5 w-12 rounded-full bg-white/25" />
                            <span className="h-1.5 w-7 rounded-full bg-[#9187F2]/80" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="h-1.5 w-9 rounded-full bg-white/25" />
                            <span className="h-1.5 w-11 rounded-full bg-white/50" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Table Preview */}
                    <div className="space-y-2 rounded-[8px] border border-white/[0.07] bg-[#12121b] p-3">
                      <div className="flex items-center justify-between">
                        <span className="h-2 w-28 rounded-full bg-white/65" />
                        <span className="h-2 w-11 rounded-full bg-[#9187F2]/45" />
                      </div>
                      <div className="flex items-center justify-between border-t border-white/[0.05] pt-2">
                        <span className="h-1.5 w-36 rounded-full bg-white/40" />
                        <span className="h-1.5 w-14 rounded-full bg-[#9187F2]/40" />
                        <span className="h-1.5 w-10 rounded-full bg-white/25" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="h-1.5 w-28 rounded-full bg-white/30" />
                        <span className="h-1.5 w-12 rounded-full bg-white/20" />
                        <span className="h-1.5 w-9 rounded-full bg-white/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle glass reflection sheen matching the angled screen */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "640px",
                  height: "400px",
                  transformOrigin: "0 0",
                  transform: SCREEN_MATRIX3D,
                }}
                className="pointer-events-none rounded-[7px] bg-[linear-gradient(122deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_26%,transparent_48%)]"
              />

              {/* 4 delicate connector traces anchored inside the exact 1344x756 virtual plane */}
              <svg
                viewBox={`0 0 ${IMG_W} ${IMG_H}`}
                width={IMG_W}
                height={IMG_H}
                className="pointer-events-none absolute left-0 top-0 hidden xl:block"
              >
                <g fill="none" stroke="#9187F2" strokeOpacity="0.65" strokeWidth="1.5">
                  {/* Top-Left: Custom Software -> outer lid top-left */}
                  <path d="M 798 242 L 830 242 L 858 314" />
                  {/* Bottom-Left: Cybersecurity -> outer lid left bezel */}
                  <path d="M 774 434 L 837 434" />
                  {/* Top-Right: Cloud & DevOps -> outer lid top bezel */}
                  <path d="M 1146 238 L 1116 300" />
                  {/* Bottom-Right: Digital Marketing -> outer lid right bezel */}
                  <path d="M 1196 434 L 1182 434" />
                </g>
                <g fill="#c9c3ff">
                  <circle cx="858" cy="314" r="3.4" />
                  <circle cx="837" cy="434" r="3.4" />
                  <circle cx="1116" cy="300" r="3.4" />
                  <circle cx="1182" cy="434" r="3.4" />
                </g>
                <g fill="#9187F2" fillOpacity="0.35">
                  <circle cx="858" cy="314" r="8" />
                  <circle cx="837" cy="434" r="8" />
                  <circle cx="1116" cy="300" r="8" />
                  <circle cx="1182" cy="434" r="8" />
                </g>
              </svg>

              {/* Four crisp floating smoked-glass cards locked inside the same 1344x756 stage */}
              {HERO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1, y: card.floatY }}
                    transition={{
                      opacity: { duration: 0.65, delay: card.delay, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.65, delay: card.delay, ease: [0.22, 1, 0.36, 1] },
                      y: { duration: card.dur, repeat: Infinity, ease: "easeInOut", delay: card.delay },
                    }}
                    style={{
                      left: `${card.left}px`,
                      top: `${card.top}px`,
                      width: `${card.width}px`,
                    }}
                    className="pointer-events-none absolute z-20 hidden rounded-xl border border-[#9187F2]/35 bg-[#11101d]/84 px-3 py-2.5 shadow-[0_16px_36px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md xl:block"
                  >
                    <Icon className="h-4 w-4 text-[#b8b0fc]" strokeWidth={1.7} />
                    <p className="mt-2 font-display text-[11px] font-medium leading-tight text-white">
                      {card.title}
                    </p>
                    <p className="font-sans text-[10px] leading-tight text-white/75">{card.sub}</p>
                    <span className="mt-2 block h-[2px] w-6 rounded-full bg-[#9187F2]/85" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9187F2]/45 to-transparent"
      />

      {/* Foreground Typography & CTAs */}
      <div className="container-prose relative z-20 py-16 lg:py-24">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]"
          >
            <span className="h-px w-6 bg-[#9187F2]" aria-hidden="true" />
            Where Intelligence Meets Innovation.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-[4.35rem] xl:text-[4.85rem]"
          >
            Engineering
            <span className="block bg-gradient-to-r from-[#d4d7e3] via-[#a6abb9] to-[#7c8192] bg-clip-text text-transparent">
              Intelligence.
            </span>
            <span className="mt-2 block text-[0.66em] leading-[1.08] tracking-[-0.03em] text-[#9187F2]">
              Building What&apos;s Next.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[#c2c5d2] sm:text-lg"
          >
            We design and develop intelligent digital experiences, scalable software, and secure
            technology solutions for a smarter, connected future.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#capabilities"
              className="group inline-flex items-center gap-2 rounded-full bg-[#9187F2] px-7 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_32px_rgba(145,135,242,0.32)] transition hover:bg-[#a39af6]"
            >
              Explore Our Services
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#08080A]/50 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:border-[#9187F2]/70 hover:bg-white/[0.08]"
            >
              About GhostCode
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Compact 2x2 capability chips on mobile/tablet/small laptop where floating desktop cards are hidden */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid max-w-md grid-cols-2 gap-2.5 xl:hidden"
          >
            {HERO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.id}
                  to={`/services#${card.id}`}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#11101d]/75 px-3.5 py-2.5 text-xs font-medium text-[#e4e6f2] backdrop-blur-md transition hover:border-[#9187F2]/60 hover:text-white"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#b8b0fc]" strokeWidth={1.75} />
                  <span className="truncate">{card.chip}</span>
                </Link>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
