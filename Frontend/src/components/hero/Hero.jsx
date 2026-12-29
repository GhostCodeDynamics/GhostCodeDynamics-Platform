import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import iconDark from "../../assets/brand/icon-dark.png";
import aboutBannerImg from "../../assets/brand/about-banner.jpg";

/**
 * Exact architectural hero composition matching the approved full-page reference:
 * - Left: Eyebrow pill, "Engineering Intelligence. Building What's Next.", #9187F2 pill CTA + outlined About GhostCode CTA
 * - Right: Tall arched architectural glass window backdrop + dark studio desk + sleek matte-black laptop
 *          displaying the official GhostCode G mark cleanly via CSS/IMG (zero AI text distortion, zero clutter).
 */
export function Hero() {
  return (
    <section
      aria-label="GhostCode Dynamics Hero"
      className="relative flex min-h-[82vh] items-center overflow-hidden bg-[#08080A] pt-[76px] text-white"
    >
      {/* Full-bleed right-side architectural window backdrop faded seamlessly into #08080A */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[62%]"
      >
        {/* Subtle curved arch frame mirroring the reference window */}
        <div className="relative h-full w-full lg:rounded-tl-[18rem] overflow-hidden border-l border-white/[0.06]">
          <img
            src={aboutBannerImg}
            alt=""
            className="h-full w-full object-cover object-center opacity-55 brightness-90 contrast-110 saturate-75"
          />
          {/* Deep violet & obsidian atmospheric veil */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/65 to-[#1b1830]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/45" />
        </div>
      </div>

      {/* Subtle violet rim glow along the arch edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[18%] h-[420px] w-[420px] rounded-full bg-[#9187F2]/18 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9187F2]/45 to-transparent"
      />

      <div className="container-prose relative z-10 grid items-center gap-12 py-14 lg:grid-cols-12 lg:gap-6 lg:py-20">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.16] bg-[#111116]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-[#9187F2] shadow-[0_0_10px_#9187F2]" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/85">
              Where Intelligence Meets Innovation.
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.85rem]"
          >
            Engineering
            <span className="block">Intelligence.</span>
            <span className="block text-[#9187F2]">Building What&apos;s Next.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-base leading-relaxed text-[#b9bcc9] sm:text-lg"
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
              className="group inline-flex items-center gap-2 rounded-full bg-[#9187F2] px-7 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_32px_rgba(145,135,242,0.3)] transition hover:bg-[#a39af6]"
            >
              Explore Our Services
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:border-[#9187F2]/70 hover:bg-white/[0.08]"
            >
              About GhostCode
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Clean Matte-Black Studio Laptop with Official GhostCode Mark */}
        <div className="relative mx-auto flex w-full max-w-[540px] items-end justify-center pt-4 [perspective:1200px] lg:col-span-6 lg:max-w-[590px] lg:pt-12">
          {/* Dark studio desk surface reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 inset-x-0 h-14 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(145,135,242,0.28),transparent_70%)] blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transform: "rotateY(-11deg) rotateX(4deg)" }}
            className="relative z-10 w-[90%] max-w-[490px]"
          >
            {/* Display Lid */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border border-white/20 bg-gradient-to-b from-[#171720] via-[#0d0d13] to-[#08080c] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_60px_rgba(145,135,242,0.16)]">
              <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-white/20" />
              <div className="relative flex h-[calc(100%-12px)] w-full items-center justify-center overflow-hidden rounded-lg border border-[#9187F2]/20 bg-[radial-gradient(circle_at_50%_48%,rgba(145,135,242,0.22),#07070b_64%)]">
                {/* Crisp subtle screen gloss */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.08)_0%,transparent_40%,transparent_100%)]"
                />
                <img
                  src={iconDark}
                  alt="GhostCode Dynamics emblem on studio laptop"
                  className="relative h-24 w-24 object-contain drop-shadow-[0_0_36px_rgba(145,135,242,0.68)] sm:h-28 sm:w-28"
                />
              </div>
            </div>

            {/* Laptop Hinge & Aluminum Base Deck */}
            <div className="relative -mx-[9%] h-4 rounded-b-xl border-x border-b border-white/20 bg-gradient-to-b from-[#333642] via-[#1c1e26] to-[#0d0e14] shadow-[0_22px_50px_rgba(0,0,0,0.85)]">
              <div className="mx-auto h-1.5 w-24 rounded-b-md bg-[#09090e]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
