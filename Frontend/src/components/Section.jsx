import { Link } from "react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "../utils/motion";
import { cn } from "../utils/cn";
import { WHATSAPP_URL } from "../lib/site";

export function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  align = "left",
  tone = "auto",
}) {
  const isDark = tone === "dark";
  const isLight = tone === "light";

  return (
    <Reveal className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em]",
            align === "center" && "justify-center",
            isDark
              ? "text-[#9187F2]"
              : isLight
                ? "text-[#6658db]"
                : "text-[#6658db] dark:text-[#9187F2]",
          )}
        >
          <span
            className={cn(
              "h-px w-6 shrink-0",
              isDark
                ? "bg-[#9187F2]"
                : isLight
                  ? "bg-[#6658db]"
                  : "bg-[#6658db] dark:bg-[#9187F2]",
            )}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl",
          isDark ? "text-white" : isLight ? "text-[#08080A]" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-sm leading-relaxed sm:text-base",
            align === "center" && "mx-auto",
            isDark
              ? "text-[#b4b7c5]"
              : isLight
                ? "text-[#4f545f]"
                : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, description, backgroundImage, children }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#08080A] pt-32 pb-16 text-white md:pt-36 md:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#9187F2]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_78%_12%,rgba(145,135,242,0.16),transparent_68%)]"
      />
      {backgroundImage ? (
        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 26%, black 52%)",
            maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 26%, black 52%)",
          }}
          className="pointer-events-none absolute inset-y-0 right-0 w-[68%] overflow-hidden sm:w-[58%] lg:w-[50%]"
        >
          <img
            src={backgroundImage}
            alt=""
            decoding="async"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 92%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, transparent 0%, black 22%, black 92%, transparent 100%)",
            }}
            className="h-full w-full select-none object-cover object-[right_68%] opacity-95 mix-blend-lighten"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full border border-white/[0.05] bg-[radial-gradient(circle_at_35%_35%,rgba(145,135,242,0.14),transparent_68%)]"
        />
      )}
      <div className="container-prose relative z-10">
        <Reveal>
          {eyebrow && (
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              <span className="h-px w-6 bg-[#9187F2]" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#c2c5d2] sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function EditorialCtaBand({
  title = "Have an Idea? Let's Build Something Exceptional.",
  description = "Let's discuss your business goals and transform your ideas into reliable digital solutions.",
  primaryLabel = "Start Your Project",
  primaryTo = "/contact",
}) {
  return (
    <section className="relative overflow-hidden bg-[#08080A] py-20 text-center text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_68%_0%,rgba(145,135,242,0.18),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[260px] -left-[190px] h-[470px] w-[470px] rounded-full border-t border-r border-[#c8c2ff]/55 bg-[radial-gradient(circle_at_78%_18%,rgba(145,135,242,0.72)_0%,rgba(78,66,184,0.42)_34%,rgba(12,11,22,0.96)_70%,#08080A_100%)] shadow-[0_0_80px_rgba(145,135,242,0.28)] sm:-bottom-[250px] sm:-left-[150px] sm:h-[520px] sm:w-[520px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[310px] -right-[140px] h-[460px] w-[480px] rounded-full border-t border-l border-[#9187F2]/45 bg-[radial-gradient(circle_at_30%_15%,rgba(145,135,242,0.34)_0%,rgba(28,26,52,0.82)_38%,#08080A_78%)] sm:-bottom-[295px] sm:-right-[90px] sm:h-[500px] sm:w-[540px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.08]"
      />
      <div className="container-prose relative z-10">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#b4b7c5] sm:text-base">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to={primaryTo}
            className="group inline-flex items-center gap-2 rounded-full bg-[#9187F2] px-8 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_32px_rgba(145,135,242,0.3)] transition hover:bg-[#a39af6]"
          >
            {primaryLabel}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          {WHATSAPP_URL && (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#08080A]/55 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:border-[#9187F2]/70 hover:bg-white/[0.08]"
            >
              <MessageCircle className="h-4 w-4 text-[#b8b0fc]" />
              WhatsApp Us
            </a>
          )}
        </div>
        <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9b9eab]">
          Direct founder response · Typical reply within 24 hrs
        </p>
      </div>
    </section>
  );
}
