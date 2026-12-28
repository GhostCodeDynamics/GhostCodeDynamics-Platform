import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, SlidersHorizontal, RotateCcw } from "lucide-react";
import { WHATSAPP_URL } from "../lib/site";
import { cn } from "../utils/cn";

const SERVICES = [
  "Business Website",
  "Web App / Admin Panel",
  "Mobile App",
  "AI & Automation",
  "Cybersecurity",
  "SEO & Social Media",
];

const TIMELINES = ["Urgent (1–2 wks)", "Standard (3–4 wks)", "Flexible (1–2 mos)"];

const BUDGETS = ["₹10k–₹20k", "₹20k–₹50k", "₹50k+", "Let's discuss"];

export function ProjectEstimator() {
  const [service, setService] = useState(SERVICES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [budget, setBudget] = useState(BUDGETS[0]);

  const summaryText = `Hi GhostCode Dynamics, I'd like to discuss a *${service}* project. Timeline: ${timeline}. Approximate budget: ${budget}.`;
  const waHref = WHATSAPP_URL
    ? `${WHATSAPP_URL}?text=${encodeURIComponent(summaryText)}`
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl border border-border bg-card dark:border-primary/25 dark:bg-[#08080a] p-6 md:p-8 shadow-elevated"
    >
      <div className="pointer-events-none absolute inset-0 bg-aurora opacity-35 dark:opacity-40" aria-hidden />
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
              <SlidersHorizontal className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
                Quick Scope Builder
              </p>
              <h2 className="font-display text-lg font-semibold text-foreground">
                Share your project brief in 10 seconds
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setService(SERVICES[0]);
              setTimeline(TIMELINES[1]);
              setBudget(BUDGETS[0]);
            }}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground transition hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <OptionGroup label="1. What are we building?" options={SERVICES} value={service} onChange={setService} />
          <OptionGroup label="2. Target Timeline" options={TIMELINES} value={timeline} onChange={setTimeline} />
          <OptionGroup label="3. Approx. Budget" options={BUDGETS} value={budget} onChange={setBudget} />
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-surface/80 dark:border-white/10 dark:bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs leading-relaxed text-muted-foreground">
            <span className="font-mono uppercase tracking-wider text-primary">Summary: </span>
            <strong className="text-foreground">{service}</strong> &bull; {timeline} &bull; {budget}
          </div>
          {waHref && (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Send on WhatsApp
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function OptionGroup({ label, options, value, onChange }) {
  return (
    <div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = opt === value;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs transition",
                active
                  ? "border-primary bg-primary/15 font-medium text-foreground shadow-[0_0_20px_-8px_rgba(145,135,242,0.7)]"
                  : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
