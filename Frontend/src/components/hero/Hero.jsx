import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import heroStudioImg from "../../assets/brand/hero-studio-laptop.jpg";
import iconDark from "../../assets/brand/icon-dark.png";

/**
 * Exact architectural hero matching the approved full-page reference:
 * - Full-bleed photorealistic studio scene (hero-studio-laptop.jpg) with dark obsidian left third
 * - Official GhostCode G mark cleanly placed inside the real laptop screen with subtle violet glow
 * - Crisp typography & official #9187F2 pill CTAs
 */
export function Hero() {
  return (
    <section
      aria-label="GhostCode Dynamics Hero"
      className="relative flex min-h-[78vh] items-center overflow-hidden bg-[#08080A] pt-[76px] text-white lg:min-h-[84vh]"
    >
      {/* Full-bleed photorealistic architectural hero background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#08080A]"
      >
        {/* Lock background image + laptop screen emblem inside identical 16:9 box on desktop */}
        <div className="absolute inset-y-0 right-0 flex w-full items-center justify-end">
          <div className="relative h-full w-full lg:aspect-[16/9] lg:h-auto lg:min-h-full lg:w-auto lg:min-w-full">
            <img
              src={heroStudioImg}
              alt=""
              className="h-full w-full object-cover object-[74%_52%]"
            />
            {/* Official GhostCode mark positioned directly onto the real laptop screen */}
            <div className="pointer-events-none absolute left-[75.3%] top-[56.5%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <img
                src={iconDark}
                alt=""
                className="h-[6.2vw] max-h-[104px] min-h-[62px] w-auto object-contain opacity-95 drop-shadow-[0_0_28px_rgba(145,135,242,0.75)] [transform:perspective(600px)_rotateY(-18deg)_skewY(-2deg)]"
              />
            </div>
          </div>
        </div>

        {/* Seamless obsidian gradient protecting left headline readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/82 via-[42%] to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/40" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9187F2]/45 to-transparent"
      />

      {/* Foreground Typography & CTAs */}
      <div className="container-prose relative z-10 py-16 lg:py-24">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.16] bg-[#111116]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#9187F2] shadow-[0_0_10px_#9187F2]" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/90">
              Where Intelligence Meets Innovation.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-[4.35rem] xl:text-[4.85rem]"
          >
            Engineering
            <span className="block">Intelligence.</span>
            <span className="block text-[#9187F2]">Building What&apos;s Next.</span>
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
        </div>
      </div>
    </section>
  );
}
