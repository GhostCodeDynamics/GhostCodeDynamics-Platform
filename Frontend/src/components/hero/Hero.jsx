import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code2, ShieldCheck, Cloud, TrendingUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import iconDark from "../../assets/brand/icon-dark.png";

const ORBIT_CARDS = [
  {
    icon: Code2,
    title: "Custom Software",
    sub: "Development",
    className: "left-0 top-[6%] lg:-left-4 xl:-left-8",
    delay: 0.45,
    depth: 18,
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    sub: "Solutions",
    className: "bottom-[10%] left-1 lg:-left-2 xl:-left-6",
    delay: 0.6,
    depth: 24,
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    sub: "Solutions",
    className: "right-0 top-[10%] lg:-right-2 xl:-right-4",
    delay: 0.52,
    depth: 20,
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    sub: "& IT Consulting",
    className: "bottom-[12%] right-0 lg:-right-2 xl:-right-6",
    delay: 0.68,
    depth: 26,
  },
];

/**
 * Hero section inspired by the approved GhostCode Dynamics enterprise reference:
 * - Two-column dark/light aware layout with official #9187F2 accent pill CTA
 * - Perspective-tilted sleek laptop displaying the official GhostCode icon
 * - Sweeping purple orbital ring + 4 floating service capability cards
 * - Zero fake metrics or invented achievements
 */
export function Hero() {
  const stageRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smx = useSpring(mx, { stiffness: 120, damping: 20 });
  const smy = useSpring(my, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(smx, [-0.5, 0.5], [-10, 6]);
  const rotateX = useTransform(smy, [-0.5, 0.5], [7, -5]);

  const onPointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5);
    my.set((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      aria-label="GhostCode Dynamics Hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-[#fafafd] pt-[76px] text-[#08080A] dark:bg-[#08080A] dark:text-white"
    >
      {/* Subtle architectural dark-purple radial aura behind the laptop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_48%,rgba(145,135,242,0.16),transparent_48%)] dark:bg-[radial-gradient(circle_at_74%_48%,rgba(145,135,242,0.22),rgba(17,17,22,0.3)_38%,transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9187F2]/50 to-transparent"
      />

      <div className="container-prose relative z-10 grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* LEFT COLUMN — Official Brand Eyebrow, Sharp Headline & Purple Pill CTA */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/80 px-4 py-1.5 backdrop-blur-md dark:border-white/[0.14] dark:bg-[#111116]/80"
          >
            <span className="h-2 w-2 rounded-full bg-[#9187F2] shadow-[0_0_10px_#9187F2]" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-foreground/85 dark:text-white/85">
              Where Intelligence Meets Innovation.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#08080A] dark:text-white sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.85rem]"
          >
            Engineering
            <span className="block text-[#9187F2]">Intelligence.</span>
            <span className="block">Building What&apos;s Next.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#30343B] dark:text-[#b9bcc9] sm:text-lg"
          >
            We design and develop intelligent digital experiences, scalable software, and secure
            technology solutions that move businesses forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#capabilities"
              className="group inline-flex items-center gap-2 rounded-full bg-[#9187F2] px-7 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_32px_rgba(145,135,242,0.3)] transition hover:bg-[#a39af6]"
            >
              Explore Our Services
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/80 px-7 py-3.5 text-sm font-medium text-[#08080A] backdrop-blur transition hover:border-[#9187F2]/70 dark:border-white/20 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]"
            >
              Start a Project
            </Link>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Perspective Studio Laptop + Official Brand Mark + Orbital Arc + 4 Floating Cards */}
        <div
          ref={stageRef}
          className="relative mx-auto flex aspect-[1.12/1] w-full max-w-[560px] items-center justify-center [perspective:1200px] lg:col-span-6 lg:max-w-[620px]"
        >
          {/* Sweeping Purple Orbital Arcs (SVG) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 420"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="gcd-orbit-grad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#9187F2" stopOpacity="0.05" />
                <stop offset="35%" stopColor="#9187F2" stopOpacity="0.8" />
                <stop offset="70%" stopColor="#c5bffb" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#9187F2" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <ellipse
              cx="325"
              cy="225"
              rx="275"
              ry="88"
              fill="none"
              stroke="url(#gcd-orbit-grad)"
              strokeWidth="4"
              transform="rotate(-10 325 225)"
              className="opacity-70"
            />
            <circle
              cx="325"
              cy="210"
              r="185"
              fill="none"
              stroke="#9187F2"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          </svg>

          {/* Subtle Obsidian Ground Pedestal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[8%] left-1/2 h-16 w-[84%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(145,135,242,0.34),transparent_72%)] blur-xl"
          />

          {/* Interactive 3D-Tilted Laptop Assembly */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
            className="relative z-10 w-[78%] max-w-[430px]"
          >
            {/* Display Lid */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border border-white/20 bg-gradient-to-b from-[#16161f] via-[#0d0d14] to-[#08080c] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.65),0_0_55px_rgba(145,135,242,0.18)]">
              {/* Camera dot */}
              <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-white/20" />
              {/* Screen surface */}
              <div className="relative flex h-[calc(100%-12px)] w-full items-center justify-center overflow-hidden rounded-lg border border-[#9187F2]/25 bg-[radial-gradient(circle_at_50%_45%,rgba(145,135,242,0.24),#08080c_65%)]">
                {/* Screen sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.09)_0%,transparent_38%,transparent_100%)]"
                />
                {/* Official GhostCode Mark */}
                <img
                  src={iconDark}
                  alt="GhostCode Dynamics emblem displayed on studio laptop"
                  className="relative h-20 w-20 object-contain drop-shadow-[0_0_32px_rgba(145,135,242,0.72)] sm:h-24 sm:w-24"
                />
              </div>
            </div>

            {/* Laptop Hinge & Aluminum Base Deck */}
            <div className="relative -mx-[9%] h-4 rounded-b-xl border-x border-b border-white/20 bg-gradient-to-b from-[#2f323d] via-[#1c1e26] to-[#0f1016] shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
              <div className="mx-auto h-1.5 w-20 rounded-b-md bg-[#0a0a0f]" />
            </div>
          </motion.div>

          {/* 4 Orbiting Translucent Service Cards */}
          {ORBIT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: card.delay, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute z-20 hidden rounded-xl border border-black/10 bg-white/75 px-3.5 py-3 shadow-[0_14px_34px_rgba(8,8,10,0.12)] backdrop-blur-md dark:border-white/[0.14] dark:bg-[#14141d]/75 dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] sm:block ${card.className}`}
              >
                <Icon className="h-4 w-4 text-[#9187F2]" />
                <p className="mt-2 font-display text-[11.5px] font-semibold leading-tight text-[#08080A] dark:text-white">
                  {card.title}
                </p>
                <p className="font-sans text-[10.5px] leading-tight text-[#30343B] dark:text-[#b4b7c5]">
                  {card.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
