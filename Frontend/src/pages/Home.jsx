import { useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ShieldCheck,
  Layers,
  Cpu,
  Handshake,
  RefreshCw,
  Mail,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { Hero } from "../components/hero/Hero";
import { CapabilityEmblem } from "../components/CapabilityEmblem";
import { QuickContactForm } from "../components/QuickContactForm";
import { BrowserFrame } from "../components/BrowserFrame";
import { SpotlightCard } from "../components/SpotlightCard";
import { Seo } from "../components/Seo";
import { SITE, webPageSchema, breadcrumbSchema, servicesSchema } from "../lib/seo";
import { SITE_EMAIL, WHATSAPP_URL } from "../lib/site";
import { fadeUp, stagger } from "../utils/motion";
import shushrutamImg from "../assets/brand/shushrutamved-care.png";
import namasteDarbarImg from "../assets/brand/namaste-darbar.png";
import rmConstructionImg from "../assets/brand/rm-construction.png";
import jevoraImg from "../assets/brand/jevora.png";
import msmeLogo from "../assets/msme-logo.webp";

export default function Home() {
  const pageTitle = "GhostCode Dynamics — Where Intelligence Meets Innovation.";
  return (
    <>
      <Seo
        title={pageTitle}
        description={SITE.description}
        path="/"
        schemas={[
          webPageSchema(pageTitle, SITE.description, "/"),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          servicesSchema(),
        ]}
      />
      {/* Section 01 — Generative 3D Digital Sculpture + Holographic Intelligence Hero */}
      <Hero />

      {/* Section 02 — Introduction */}
      <IntroductionSection />

      {/* Section 03 — Capabilities */}
      <CapabilitiesSection />

      {/* Section 04 — Selected Projects (Verified Real Client Work) */}
      <SelectedProjectsSection />

      {/* Section 05 — Our Approach (Interactive Timeline) */}
      <ApproachSection />

      {/* Section 06 — Why GhostCode Dynamics */}
      <WhyUsSection />

      {/* Section 07 — Contact / CTA (with live validated form) */}
      <ContactSection />
    </>
  );
}

/* -------------------- Section 02: Introduction -------------------- */
function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="relative border-t border-border bg-[#f4f4f8] py-24 text-[#08080A] dark:border-white/[0.08] dark:bg-[#111116] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose grid gap-12 lg:grid-cols-12 lg:items-end">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]"
          >
            01 · Philosophy
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-5 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-6xl"
          >
            Technology Should Move You Forward.
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-base leading-relaxed text-[#30343B] dark:text-[#b4b7c5] sm:text-lg">
            At GhostCode Dynamics, we engineer digital systems designed for clarity, longevity, and
            security. Every architecture decision — from data modeling to interface craft — serves a
            practical business outcome rather than chasing hype.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-border pt-6 dark:border-white/[0.1]">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition hover:text-[#9187F2] dark:text-white"
            >
              About GhostCode Dynamics
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/founder"
              className="text-sm text-muted-foreground transition hover:text-foreground dark:hover:text-white"
            >
              Meet the Founder
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- Section 03: Capabilities -------------------- */
const CAPABILITIES = [
  {
    id: "software",
    num: "01",
    title: "Custom Software Development",
    desc: "Tailored internal tools, admin dashboards, billing workflows, and operational platforms engineered around your exact processes.",
    tags: ["Architecture", "APIs", "MongoDB"],
  },
  {
    id: "web",
    num: "02",
    title: "Web Development",
    desc: "Fast, accessible websites, full-stack web applications, and e-commerce storefronts built with React, Node.js, and modern standards.",
    tags: ["React", "Full-Stack", "Performance"],
  },
  {
    id: "mobile",
    num: "03",
    title: "Mobile Application Development",
    desc: "Cross-platform Android and mobile experiences crafted in React Native with clean interfaces and reliable backend sync.",
    tags: ["React Native", "Android", "REST API"],
  },
  {
    id: "security",
    num: "04",
    title: "Cybersecurity Solutions",
    desc: "Security-conscious development practices, authentication hygiene, input hardening, and threat awareness across web systems.",
    tags: ["Auth Hygiene", "API Security", "SIEM"],
  },
  {
    id: "ai",
    num: "05",
    title: "AI & Intelligent Systems",
    desc: "Practical automation workflows, intelligent assistant integrations, and data-driven interfaces that reduce manual overhead.",
    tags: ["Automation", "Workflows", "Integrations"],
  },
  {
    id: "innovation",
    num: "06",
    title: "Digital Innovation",
    desc: "Interactive product prototypes, technical SEO foundations, and strategic digital launches tailored for growing brands.",
    tags: ["Prototyping", "Technical SEO", "Launch"],
  },
];

function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-t border-border bg-background py-24 text-foreground dark:border-white/[0.08] dark:bg-[#08080A] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              02 · Capabilities
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Six disciplines. One engineering standard.
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground transition hover:text-[#9187F2] dark:text-white"
          >
            Explore all services
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CAPABILITIES.map((cap) => (
            <motion.div key={cap.id} variants={fadeUp}>
              <SpotlightCard className="group flex h-full flex-col justify-between border-border bg-card p-7 transition-colors hover:border-[#9187F2]/45 dark:border-white/[0.09] dark:bg-[#17171D]">
                <div>
                  <div className="flex items-start justify-between">
                    <CapabilityEmblem id={cap.id} />
                    <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
                      {cap.num}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground dark:text-[#a7aab8]">
                    {cap.desc}
                  </p>
                </div>

                <div className="mt-7 flex flex-col gap-5">
                  <div className="flex flex-wrap gap-1.5">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground dark:border-white/[0.1] dark:bg-white/[0.03]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition group-hover:text-[#9187F2] dark:text-white/90"
                  >
                    Explore service
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- Section 04: Selected Projects -------------------- */
const SELECTED_PROJECTS = [
  {
    name: "ShushrutamVed Care",
    category: "Healthcare",
    desc: "Digital presence built for patient clarity, accessible service discovery, and mobile-first browsing.",
    tech: ["React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://shushrutam-ved.vercel.app/",
    image: shushrutamImg,
  },
  {
    name: "Namaste Darbar",
    category: "Hospitality",
    desc: "Restaurant web platform with menu exploration, visual gallery, and direct table enquiry flow.",
    tech: ["React", "Responsive UI", "SEO"],
    liveUrl: "https://namastedarbar.vercel.app/",
    image: namasteDarbarImg,
  },
  {
    name: "RM Construction",
    category: "Construction",
    desc: "Corporate website highlighting services, project showcase, dark/light themes, and quote enquiries.",
    tech: ["React", "UI/UX", "Mobile-First"],
    liveUrl: "https://rm-construction-sigma.vercel.app/",
    image: rmConstructionImg,
  },
  {
    name: "JEVORA",
    category: "E-Commerce",
    desc: "Modern e-commerce storefront featuring category browsing, search, wishlist, cart, and order tracking.",
    tech: ["Full-Stack", "REST API", "E-Commerce"],
    liveUrl: "https://jevora.vercel.app/",
    image: jevoraImg,
  },
];

function SelectedProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-border bg-[#f4f4f8] py-24 text-[#08080A] dark:border-white/[0.08] dark:bg-[#111116] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              03 · Selected Work
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Real client builds, shipped live.
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground transition hover:text-[#9187F2] dark:text-white"
          >
            View full portfolio
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {SELECTED_PROJECTS.map((project) => (
            <motion.article key={project.name} variants={fadeUp}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 transition-colors hover:border-[#9187F2]/45 dark:border-white/[0.09] dark:bg-[#17171D]">
                <BrowserFrame
                  src={project.image}
                  alt={`${project.name} live website preview`}
                  url={project.liveUrl}
                />
                <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9187F2]">
                        {project.category}
                      </span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-[#9187F2]"
                      >
                        Live Demo
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground dark:text-[#a7aab8]">
                      {project.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground dark:border-white/[0.1] dark:bg-white/[0.04]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- Section 05: Our Approach -------------------- */
const APPROACH_STEPS = [
  {
    num: "01",
    title: "Discover",
    summary: "Understand business context, users, constraints, and real operational bottlenecks before writing a single line of code.",
  },
  {
    num: "02",
    title: "Strategize",
    summary: "Define clear project scope, architecture, data structures, milestones, and security requirements with zero guesswork.",
  },
  {
    num: "03",
    title: "Design",
    summary: "Craft responsive layouts, purposeful motion, and clear visual hierarchy focused on usability and brand credibility.",
  },
  {
    num: "04",
    title: "Engineer",
    summary: "Build modular frontends, hardened APIs, and maintainable databases with clean code reviews and thorough QA.",
  },
  {
    num: "05",
    title: "Deploy & Evolve",
    summary: "Ship cleanly to production, verify performance and SEO, hand over ownership, and support iterative improvements.",
  },
];

function ApproachSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="approach"
      className="border-t border-border bg-background py-24 text-foreground dark:border-white/[0.08] dark:bg-[#08080A] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
          04 · Our Approach
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Structured execution from idea to launch.
        </h2>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {APPROACH_STEPS.map((step, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActive(idx)}
                className={`group relative rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-[#9187F2]/60 bg-[#9187F2]/[0.08] dark:bg-[#17171D]"
                    : "border-border bg-card hover:border-[#9187F2]/30 dark:border-white/[0.08] dark:bg-[#111116]"
                }`}
              >
                <span
                  className={`font-mono text-[11px] tracking-[0.2em] ${
                    isSelected ? "text-[#9187F2]" : "text-muted-foreground"
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-foreground dark:text-white">
                  {step.title}
                </h3>
                {isSelected && (
                  <motion.span
                    layoutId="approach-active-bar"
                    className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-[#9187F2]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <motion.div
          key={APPROACH_STEPS[active].num}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-2xl border border-border bg-card p-7 dark:border-white/[0.09] dark:bg-[#17171D]"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9187F2]">
            Phase {APPROACH_STEPS[active].num} — {APPROACH_STEPS[active].title}
          </p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/85 dark:text-[#c7cad6] sm:text-lg">
            {APPROACH_STEPS[active].summary}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- Section 06: Why GhostCode Dynamics -------------------- */
const PILLARS = [
  {
    icon: Code2,
    title: "Engineering-First Mindset",
    desc: "Clean, modular architecture built for readability, maintainability, and predictable long-term updates.",
  },
  {
    icon: ShieldCheck,
    title: "Security-Conscious Development",
    desc: "Input validation, sound authentication hygiene, and hardened API defaults considered from day one.",
  },
  {
    icon: Layers,
    title: "Scalable Architecture",
    desc: "Systems structured cleanly so features, data volume, and integrations can grow without complete rewrites.",
  },
  {
    icon: Cpu,
    title: "Modern Technologies",
    desc: "Proven stack across React, Node.js, Express, MongoDB, React Native, Tailwind CSS, and cloud hosting.",
  },
  {
    icon: Handshake,
    title: "Transparent Collaboration",
    desc: "Direct founder-led communication, honest scope breakdowns, realistic timelines, and clear ownership.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    desc: "Iterative testing, performance refinement, and practical post-launch maintenance as your needs evolve.",
  },
];

function WhyUsSection() {
  return (
    <section
      id="why-choose-us"
      className="border-t border-border bg-[#f4f4f8] py-24 text-[#08080A] dark:border-white/[0.08] dark:bg-[#111116] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              05 · Why GhostCode Dynamics
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Built with discipline, not buzzwords.
            </h2>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 dark:border-white/[0.1] dark:bg-[#17171D]">
            <img src={msmeLogo} alt="MSME Registered" className="h-5 w-5 object-contain opacity-90" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              MSME Registered · India
            </span>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-[#9187F2]/40 dark:border-white/[0.08] dark:bg-[#17171D]"
              >
                <Icon className="h-5 w-5 text-[#9187F2]" />
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground dark:text-[#a7aab8]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- Section 07: Contact / CTA -------------------- */
function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-background py-24 text-foreground dark:border-white/[0.08] dark:bg-[#08080A] dark:text-white md:py-32 scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(145,135,242,0.14),transparent_65%)]"
      />
      <div className="container-prose relative z-10 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
            06 · Start a Conversation
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Have an Idea Worth Building?
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground dark:text-[#b4b7c5]">
            Let&apos;s turn your vision into a meaningful digital product. Share your goals and
            we&apos;ll respond with clear next steps.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="flex items-center gap-3 text-sm text-foreground transition hover:text-[#9187F2] dark:text-white/90"
            >
              <Mail className="h-4 w-4 text-[#9187F2]" />
              {SITE_EMAIL}
            </a>
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-foreground transition hover:text-[#9187F2] dark:text-white/90"
              >
                <MessageCircle className="h-4 w-4 text-[#9187F2]" />
                Chat on WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <QuickContactForm />
        </div>
      </div>
    </section>
  );
}
