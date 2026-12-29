import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CtaLink } from "../CtaButton";
import { HeroFallback } from "./HeroFallback";
import { HeroInterface } from "./HeroInterface";

const HeroSculpture = lazy(() => import("./HeroSculpture"));

/**
 * 6-stage cinematic hero experience combining:
 * 1. Dark studio environment
 * 2. Lighting + 3D sculpture emergence
 * 3. Refined editorial headline reveal
 * 4. Holographic intelligence overlay activation
 * 5. Pointer-reactive depth
 */
export function Hero() {
  const [sculptureReady, setSculptureReady] = useState(false);
  const [holoActive, setHoloActive] = useState(false);

  const handleReady = useCallback(() => {
    setSculptureReady(true);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setHoloActive(true), 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      aria-label="GhostCode Dynamics Hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#fafafd] pt-[72px] text-[#08080A] dark:bg-[#08080A] dark:text-white"
    >
      {/* Stage 1: Subtle architectural ambient light pool */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(145,135,242,0.16),transparent_48%)] dark:bg-[radial-gradient(circle_at_72%_48%,rgba(145,135,242,0.2),rgba(17,17,22,0.35)_38%,transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9187F2]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent dark:from-[#08080A]"
      />

      <div className="container-prose relative z-10 grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-6 lg:py-16">
        {/* Left: Editorial Typography & CTAs (Stage 4) */}
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#9187F2]"
          >
            Where Intelligence Meets Innovation.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-semibold leading-[1.01] tracking-[-0.035em] text-[#08080A] dark:text-white sm:text-5xl md:text-6xl lg:text-[4.35rem] xl:text-[4.9rem]"
          >
            Engineering
            <span className="block text-[#08080A]/58 dark:text-white/58">Intelligence.</span>
            <span className="block bg-gradient-to-r from-[#08080A] via-[#685be6] to-[#9187F2] bg-clip-text text-transparent dark:from-white dark:via-[#d9d5fc] dark:to-[#9187F2]">
              Building What&apos;s Next.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#30343B] dark:text-[#b9bcc9] sm:text-lg"
          >
            We design and develop intelligent digital experiences, scalable software, and secure
            technology solutions that move businesses forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <CtaLink
              href="#capabilities"
              variant="primary"
              className="bg-[#08080A] px-6 py-3.5 text-white hover:opacity-90 dark:bg-white dark:text-[#08080A]"
            >
              Explore Our Capabilities
            </CtaLink>
            <CtaLink
              to="/contact"
              variant="secondary"
              className="border-black/15 bg-white/75 px-6 py-3.5 text-[#08080A] backdrop-blur hover:border-[#9187F2]/70 dark:border-white/20 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]"
            >
              Start a Project
            </CtaLink>
          </motion.div>
        </div>

        {/* Right: Generative 3D Digital Sculpture + Holographic Interface (Stages 2, 3, 5, 6) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[380px] sm:max-w-[460px] lg:col-span-6 lg:max-w-[600px]"
        >
          <Suspense fallback={<HeroFallback />}>
            <HeroSculpture onReady={handleReady} />
          </Suspense>

          <HeroInterface active={holoActive || sculptureReady} />
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.7 }}
        aria-label="Scroll to introduction"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.26em] text-muted-foreground transition hover:text-[#9187F2] sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
