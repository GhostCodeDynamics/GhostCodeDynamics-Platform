import { useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ShieldCheck,
  Layers,
  Cpu,
  Gauge,
  Headphones,
  Mail,
  MessageCircle,
  ExternalLink,
  BookOpen,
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

      {/* 01. Hero — Procedural Black-Chrome 3D Sculpture + Holographic Interface */}
      <Hero />

      {/* 02. Verified Client / Project Showcase Strip */}
      <ProjectStrip />

      {/* 03. Company Introduction */}
      <IntroductionSection />

      {/* 04. Services Overview (8 Disciplines) */}
      <ServicesSection />

      {/* 05. Why Choose GhostCode Dynamics */}
      <WhyUsSection />

      {/* 06. Featured Portfolio (Real Client Projects + Internal Initiatives) */}
      <FeaturedPortfolioSection />

      {/* 07. Technology Stack */}
      <TechStackSection />

      {/* 08. Development Process (6 Phases) */}
      <ProcessSection />

      {/* 09. Insights / Blog Preview */}
      <InsightsPreviewSection />

      {/* 10. Final CTA + Validated Project Inquiry Form */}
      <ContactSection />
    </>
  );
}

/* -------------------- 02. Verified Client / Project Strip -------------------- */
const VERIFIED_NAMES = [
  { name: "Namaste Darbar", url: "https://namastedarbar.vercel.app/" },
  { name: "ShushrutamVed Care", url: "https://shushrutam-ved.vercel.app/" },
  { name: "RM Construction & Interiors", url: "https://rm-construction-sigma.vercel.app/" },
  { name: "JEVORA", url: "https://jevora.vercel.app/" },
];

function ProjectStrip() {
  return (
    <section
      aria-label="Selected client projects"
      className="border-y border-border bg-[#f4f4f8] py-7 dark:border-white/[0.08] dark:bg-[#0c0c11]"
    >
      <div className="container-prose flex flex-col items-center gap-5 md:flex-row md:justify-between">
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
          Selected Client Projects
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:justify-end">
          {VERIFIED_NAMES.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-display text-sm font-medium tracking-tight text-foreground/75 transition hover:text-[#9187F2] dark:text-white/75"
            >
              <span>{item.name}</span>
              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- 03. Company Introduction -------------------- */
function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="relative bg-background py-24 text-foreground dark:bg-[#08080A] dark:text-white md:py-32 scroll-mt-20"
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
            Company Introduction
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-5 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-[3.4rem]"
          >
            Technology That Moves Businesses Forward.
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-base leading-relaxed text-muted-foreground dark:text-[#b4b7c5] sm:text-lg">
            GhostCode Dynamics builds professional software, scalable web and mobile applications,
            and security-conscious digital systems for startups, small businesses, and growing
            organizations. Every decision — from architecture to interface design — serves clarity,
            reliability, and measurable operational control.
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

/* -------------------- 04. Services Overview (8 Services) -------------------- */
const SERVICES = [
  {
    id: "web",
    num: "01",
    title: "Web Development",
    desc: "Fast, responsive corporate websites and modern web applications engineered with React, Next.js, and accessible standards.",
  },
  {
    id: "mobile",
    num: "02",
    title: "Mobile App Development",
    desc: "Cross-platform Android and mobile apps built in React Native with smooth UX and reliable REST API integration.",
  },
  {
    id: "software",
    num: "03",
    title: "Custom Software Development",
    desc: "Tailored internal tools, CRM workflows, billing systems, and operational dashboards designed around your processes.",
  },
  {
    id: "security",
    num: "04",
    title: "Cybersecurity Solutions",
    desc: "Security-first architecture, authentication hygiene, vulnerability awareness, and hardened API practices.",
  },
  {
    id: "api",
    num: "05",
    title: "API & Backend Development",
    desc: "Structured Node.js, Express, MongoDB, and Socket.IO backends designed for stability, validation, and scale.",
  },
  {
    id: "ecommerce",
    num: "06",
    title: "E-commerce Development",
    desc: "Digital storefronts with category discovery, search, wishlist, cart, order tracking, and clean admin management.",
  },
  {
    id: "marketing",
    num: "07",
    title: "Digital Marketing",
    desc: "Social presence setup, launch creatives, and channel strategy structured to strengthen brand visibility online.",
  },
  {
    id: "seo",
    num: "08",
    title: "SEO & Digital Growth",
    desc: "Technical SEO foundations, metadata, sitemaps, structured data, and local search optimization for organic discovery.",
  },
];

function ServicesSection() {
  return (
    <section
      id="capabilities"
      className="border-t border-border bg-[#f4f4f8] py-24 text-[#08080A] dark:border-white/[0.08] dark:bg-[#111116] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              Services Overview
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              End-to-end digital engineering.
            </h2>
          </div>
          <Link
            to="/services"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground transition hover:text-[#9187F2] dark:text-white"
          >
            View all services
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          variants={stagger}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((svc) => (
            <motion.div key={svc.id} variants={fadeUp}>
              <SpotlightCard className="group flex h-full flex-col justify-between border-border bg-card p-6 transition-colors hover:border-[#9187F2]/45 dark:border-white/[0.09] dark:bg-[#17171D]">
                <div>
                  <div className="flex items-start justify-between">
                    <CapabilityEmblem id={svc.id} />
                    <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                      {svc.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-foreground dark:text-white">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground dark:text-[#a7aab8]">
                    {svc.desc}
                  </p>
                </div>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition group-hover:text-[#9187F2] dark:text-white/90"
                >
                  Explore Service
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- 05. Why Choose GhostCode Dynamics -------------------- */
const PILLARS = [
  {
    icon: Layers,
    title: "Scalable Architecture",
    desc: "Clean, modular codebases structured so features, traffic, and integrations can expand smoothly.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Development",
    desc: "Validation, sound auth hygiene, and hardened API defaults built into the engineering process.",
  },
  {
    icon: Cpu,
    title: "Modern Technology Stack",
    desc: "Proven full-stack foundations using React, Next.js, Node.js, Express, MongoDB, and React Native.",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    desc: "Lazy loading, responsive assets, lean bundles, and careful layout stability across devices.",
  },
  {
    icon: Code2,
    title: "Business-Focused Solutions",
    desc: "Practical digital products shaped around operational workflows and clear business goals.",
  },
  {
    icon: Headphones,
    title: "Long-Term Technical Support",
    desc: "Transparent founder-led collaboration, structured handovers, and ongoing maintenance options.",
  },
];

function WhyUsSection() {
  return (
    <section
      id="why-choose-us"
      className="border-t border-border bg-background py-24 text-foreground dark:border-white/[0.08] dark:bg-[#08080A] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              Why Choose Us
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Engineered for reliability and clarity.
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

/* -------------------- 06. Featured Portfolio -------------------- */
const REAL_CLIENT_PROJECTS = [
  {
    name: "JEVORA",
    category: "Client Project · E-Commerce",
    desc: "E-commerce storefront with curated categories, search, wishlist, cart, and order tracking.",
    tech: ["Full-Stack", "REST API", "E-Commerce"],
    liveUrl: "https://jevora.vercel.app/",
    image: jevoraImg,
  },
  {
    name: "ShushrutamVed Care",
    category: "Client Project · Healthcare",
    desc: "Digital healthcare presence focused on patient trust, clarity, and mobile-first accessibility.",
    tech: ["React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://shushrutam-ved.vercel.app/",
    image: shushrutamImg,
  },
  {
    name: "Namaste Darbar",
    category: "Client Project · Hospitality",
    desc: "Restaurant web platform with menu discovery, gallery, and table reservation enquiries.",
    tech: ["React", "Responsive UI", "SEO"],
    liveUrl: "https://namastedarbar.vercel.app/",
    image: namasteDarbarImg,
  },
  {
    name: "RM Construction & Interiors",
    category: "Client Project · Construction",
    desc: "Corporate website highlighting services, projects, dual themes, and direct quote enquiries.",
    tech: ["React", "UI/UX", "Mobile-First"],
    liveUrl: "https://rm-construction-sigma.vercel.app/",
    image: rmConstructionImg,
  },
];

const INTERNAL_INITIATIVES = [
  {
    name: "OpportunityX — Job Portal",
    category: "Internal Initiative · Recruitment",
    desc: "Career & recruitment platform initiative exploring structured job listings and candidate pipelines.",
    status: "In Development",
  },
  {
    name: "Real-Time Chat Application",
    category: "Internal Initiative · Communication",
    desc: "Web messaging software exploring real-time socket events and responsive conversation UI.",
    status: "Internal Project",
  },
  {
    name: "Jevion — Voice AI Project",
    category: "Internal Initiative · Artificial Intelligence",
    desc: "Research and development initiative focused on custom voice AI workflows and interaction.",
    status: "R&D / Prototype",
  },
  {
    name: "PhishGhostAI",
    category: "Internal Initiative · Cybersecurity",
    desc: "Phishing email awareness and detection concept focused on safer inbox inspection.",
    status: "Internal Project",
  },
  {
    name: "School Management System",
    category: "Internal Initiative · Education",
    desc: "Structured administrative software concept for managing academic workflows and records.",
    status: "In Development",
  },
  {
    name: "UBOS — Universal Business OS",
    category: "Internal Initiative · Business Software",
    desc: "Modular billing and business management software architecture designed for SMEs.",
    status: "In Development",
  },
];

function FeaturedPortfolioSection() {
  return (
    <section
      id="portfolio"
      className="border-t border-border bg-[#f4f4f8] py-24 text-[#08080A] dark:border-white/[0.08] dark:bg-[#111116] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              Featured Portfolio
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Client work &amp; internal initiatives.
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground transition hover:text-[#9187F2] dark:text-white"
          >
            Explore full portfolio
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Verified Real Client Builds */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
          variants={stagger}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {REAL_CLIENT_PROJECTS.map((project) => (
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
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9187F2]">
                        {project.category}
                      </span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-[#9187F2]"
                      >
                        Live Site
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

        {/* Internal Software Initiatives */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-semibold tracking-tight text-foreground dark:text-white">
              Internal Software Products &amp; R&amp;D Initiatives
            </h3>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:inline">
              Company Initiatives
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INTERNAL_INITIATIVES.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 dark:border-white/[0.08] dark:bg-[#17171D]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground">
                      {item.category}
                    </span>
                    <span className="rounded-full border border-[#9187F2]/30 bg-[#9187F2]/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#9187F2]">
                      {item.status}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-base font-semibold text-foreground dark:text-white">
                    {item.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground dark:text-[#a7aab8]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 07. Technology Stack -------------------- */
const TECH_STACK = [
  { group: "Frontend", items: ["React.js", "Next.js", "JavaScript", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Socket.IO"] },
  { group: "Database", items: ["MongoDB", "Redis"] },
  { group: "Mobile", items: ["React Native", "Expo"] },
  { group: "Security", items: ["Linux", "Wireshark", "Nmap", "Splunk"] },
  { group: "DevOps & Tools", items: ["Git", "Docker", "Vercel", "Render"] },
];

function TechStackSection() {
  return (
    <section
      id="technology"
      className="border-t border-border bg-background py-24 text-foreground dark:border-white/[0.08] dark:bg-[#08080A] dark:text-white md:py-28 scroll-mt-20"
    >
      <div className="container-prose">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
          Technology Stack
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Tools aligned with real-world engineering.
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((cat) => (
            <div
              key={cat.group}
              className="rounded-2xl border border-border bg-card p-6 dark:border-white/[0.08] dark:bg-[#17171D]"
            >
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9187F2]">
                {cat.group}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground/85 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- 08. Development Process (6 Phases) -------------------- */
const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery & Planning",
    summary: "Clarify business objectives, target users, constraints, and core deliverables before scoping.",
  },
  {
    num: "02",
    title: "Strategy & Architecture",
    summary: "Design clean data models, API boundaries, technology choices, and security considerations.",
  },
  {
    num: "03",
    title: "Design & Development",
    summary: "Build responsive interfaces, modular frontends, and maintainable backend logic iteratively.",
  },
  {
    num: "04",
    title: "Testing & Security",
    summary: "Verify functional flows, responsiveness, input validation, and core performance hygiene.",
  },
  {
    num: "05",
    title: "Deployment & Launch",
    summary: "Release smoothly to production with SSL, SEO essentials, and clear client ownership handover.",
  },
  {
    num: "06",
    title: "Maintenance & Improvement",
    summary: "Monitor post-launch reliability and deliver structured updates or enhancements as needs evolve.",
  },
];

function ProcessSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="process"
      className="border-t border-border bg-[#f4f4f8] py-24 text-[#08080A] dark:border-white/[0.08] dark:bg-[#111116] dark:text-white md:py-32 scroll-mt-20"
    >
      <div className="container-prose">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
          Development Process
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Six structured stages. Zero guesswork.
        </h2>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActive(idx)}
                className={`relative rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? "border-[#9187F2]/60 bg-[#9187F2]/[0.08] dark:bg-[#17171D]"
                    : "border-border bg-card hover:border-[#9187F2]/30 dark:border-white/[0.08] dark:bg-[#17171D]/60"
                }`}
              >
                <span
                  className={`font-mono text-[11px] tracking-[0.2em] ${
                    isSelected ? "text-[#9187F2]" : "text-muted-foreground"
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground dark:text-white">
                  {step.title}
                </h3>
                {isSelected && (
                  <motion.span
                    layoutId="process-active-indicator"
                    className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-[#9187F2]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <motion.div
          key={PROCESS_STEPS[active].num}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-2xl border border-border bg-card p-7 dark:border-white/[0.09] dark:bg-[#17171D]"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9187F2]">
            Stage {PROCESS_STEPS[active].num} — {PROCESS_STEPS[active].title}
          </p>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/85 dark:text-[#c7cad6] sm:text-lg">
            {PROCESS_STEPS[active].summary}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- 09. Insights / Blog Preview -------------------- */
const INSIGHTS = [
  {
    topic: "Architecture",
    title: "Designing Scalable MERN Architecture",
    slug: "/blog/designing-scalable-mern-architecture",
  },
  {
    topic: "Cybersecurity",
    title: "Hardening Express APIs for Production",
    slug: "/blog/hardening-express-apis-for-production",
  },
  {
    topic: "Web Technologies",
    title: "React Server State vs Client State",
    slug: "/blog/react-server-state-vs-client-state",
  },
];

function InsightsPreviewSection() {
  return (
    <section
      id="insights"
      className="border-t border-border bg-background py-24 text-foreground dark:border-white/[0.08] dark:bg-[#08080A] dark:text-white md:py-28 scroll-mt-20"
    >
      <div className="container-prose">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              Insights &amp; Engineering Notes
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Practical perspectives from the stack.
            </h2>
          </div>
          <Link
            to="/blog"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground transition hover:text-[#9187F2] dark:text-white"
          >
            Read all articles
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {INSIGHTS.map((post) => (
            <Link
              key={post.slug}
              to={post.slug}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-[#9187F2]/45 dark:border-white/[0.08] dark:bg-[#17171D]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9187F2]">
                    {post.topic}
                  </span>
                  <BookOpen className="h-4 w-4 text-muted-foreground transition group-hover:text-[#9187F2]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-foreground dark:text-white">
                  {post.title}
                </h3>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition group-hover:text-[#9187F2]">
                Read article
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- 10. Final CTA + Contact Form -------------------- */
function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-[#f4f4f8] py-24 text-[#08080A] dark:border-white/[0.08] dark:bg-[#111116] dark:text-white md:py-32 scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(145,135,242,0.14),transparent_65%)]"
      />
      <div className="container-prose relative z-10 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
            Start Your Project
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Have an Idea? Let&apos;s Build Something Exceptional.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground dark:text-[#b4b7c5]">
            Let&apos;s discuss your business goals and transform your ideas into reliable digital
            solutions.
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
