import { motion } from "framer-motion";

/**
 * Secondary Holographic Intelligence Layer.
 * Subtle, architectural technical markers and two restrained floating panels
 * orbiting the 3D sculpture — inspired by precision studio hardware, never gaming HUDs.
 */
export function HeroInterface({ active }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Fine hairline radial compass rings behind sculpture */}
      <motion.svg
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.94 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        viewBox="0 0 600 600"
        className="absolute left-1/2 top-1/2 hidden h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 sm:block"
      >
        <circle
          cx="300"
          cy="300"
          r="252"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="2 8"
          className="text-[#9187F2]/30 dark:text-[#9187F2]/25"
        />
        <circle
          cx="300"
          cy="300"
          r="208"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-black/10 dark:text-white/10"
        />
        {/* Cardinal precision crosshairs */}
        <line x1="300" y1="26" x2="300" y2="54" stroke="#9187F2" strokeOpacity="0.4" strokeWidth="0.9" />
        <line x1="300" y1="546" x2="300" y2="574" stroke="#9187F2" strokeOpacity="0.4" strokeWidth="0.9" />
        <line x1="26" y1="300" x2="54" y2="300" stroke="#9187F2" strokeOpacity="0.4" strokeWidth="0.9" />
        <line x1="546" y1="300" x2="574" y2="300" stroke="#9187F2" strokeOpacity="0.4" strokeWidth="0.9" />
      </motion.svg>

      {/* Subtle sweeping vertical scan line */}
      {active && (
        <motion.div
          initial={{ x: "-10%", opacity: 0 }}
          animate={{ x: "110%", opacity: [0, 0.32, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, repeatDelay: 4.0, ease: "easeInOut" }}
          className="absolute inset-y-[12%] hidden w-px bg-gradient-to-b from-transparent via-[#9187F2]/70 to-transparent lg:block"
        />
      )}

      {/* Floating translucent panel — Top Right */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-[2%] top-[14%] hidden rounded-xl border border-black/10 bg-white/60 px-3.5 py-2.5 backdrop-blur-md dark:border-white/[0.12] dark:bg-[#111116]/65 xl:block"
      >
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9187F2]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/85 dark:text-white/85">
            Architecture
          </span>
        </div>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
          Modular · Full-Stack · Scalable
        </p>
      </motion.div>

      {/* Floating translucent panel — Bottom Left */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : -12 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-[16%] left-[2%] hidden rounded-xl border border-black/10 bg-white/60 px-3.5 py-2.5 backdrop-blur-md dark:border-white/[0.12] dark:bg-[#111116]/65 xl:block"
      >
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/85 dark:text-white/85">
            Security Posture
          </span>
        </div>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
          Hardened APIs · Auth Hygiene
        </p>
      </motion.div>
    </div>
  );
}
