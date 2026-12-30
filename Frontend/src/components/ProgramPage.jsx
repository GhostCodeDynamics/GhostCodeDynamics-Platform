import { motion } from "framer-motion";
import { Reveal, SectionHeader } from "./Section";
import { CtaLink } from "./CtaButton";
import { stagger, fadeUp } from "../utils/motion";
import { cn } from "../utils/cn";

export function FeatureGrid({
  eyebrow,
  title,
  description,
  items,
  columns = 3,
}) {
  const cols =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="relative py-16 md:py-24">
      <div className="container-prose">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className={cn("mt-12 grid gap-5", cols)}
        >
          {items.map((item) => (
            <motion.li
              key={item.title}
              variants={fadeUp}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-[#9187F2]/45 shadow-[0_6px_26px_rgba(18,16,38,0.05)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#e8e5fc] text-[#181822] transition-colors group-hover:bg-[#9187F2] group-hover:text-white dark:bg-[#9187F2]/18 dark:text-[#c9c3ff] dark:group-hover:text-[#08080A]">
                {item.icon}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export function Timeline({ eyebrow, title, description, items }) {
  return (
    <section className="relative border-t border-border/60 py-16 md:py-24">
      <div className="container-prose">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <ol className="relative mt-12 border-l-2 border-dashed border-[#9187F2]/55 pl-6 sm:pl-8">
          {items.map((item, i) => (
            <li key={item.title} className="relative pb-10 last:pb-0">
              <span
                className="absolute -left-[33px] sm:-left-[41px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#9187F2] bg-background"
                aria-hidden
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#9187F2]" />
              </span>
              <Reveal delay={i * 0.04}>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  {item.label}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq({ title = "Questions, answered honestly", items }) {
  return (
    <section className="relative border-t border-border/60 py-16 md:py-24">
      <div className="container-prose">
        <SectionHeader title={title} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <Reveal key={item.q}>
              <details className="group rounded-2xl border border-border bg-card/60 p-5 backdrop-blur transition hover:border-primary/40">
                <summary className="cursor-pointer list-none text-sm font-medium text-foreground marker:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProgramCta({
  title,
  description,
  primaryLabel = "Get early access",
  primaryTo = "/contact",
  secondaryLabel,
  secondaryTo,
}) {
  return (
    <section className="relative overflow-hidden bg-[#08080A] py-20 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_75%_20%,rgba(145,135,242,0.18),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.08]"
      />
      <div className="container-prose relative z-10">
        <Reveal>
          <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#b4b7c5] sm:text-base">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink to={primaryTo}>{primaryLabel}</CtaLink>
            {secondaryLabel && secondaryTo && (
              <CtaLink
                to={secondaryTo}
                variant="secondary"
                icon={false}
                className="border-white/25 bg-white/[0.04] text-white hover:border-[#9187F2]/70 hover:bg-white/[0.08]"
              >
                {secondaryLabel}
              </CtaLink>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function StatusNote({ children }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-[#9187F2]/35 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#d8d9e6] backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-[#9187F2] animate-pulse-glow" />
      {children}
    </p>
  );
}
