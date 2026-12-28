import { Link } from "react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Globe,
  LayoutDashboard,
  Terminal,
  ShieldCheck,
  Lock,
  Cpu,
  Landmark,
} from "lucide-react";
import { Reveal } from "../components/Section";
import { CtaLink } from "../components/CtaButton";
import { fadeUp, stagger } from "../utils/motion";
import { cn } from "../utils/cn";
import { Seo } from "../components/Seo";
import { SITE, webPageSchema, breadcrumbSchema, servicesSchema } from "../lib/seo";
import { WHATSAPP_URL } from "../lib/site";
import founderImg from "../assets/founder.webp";
import msmeLogo from "../assets/msme-logo.webp";
import shushrutamImg from "../assets/brand/shushrutamved-care.png";
import svcWebImg from "../assets/brand/svc-web.jpg";
import svcMobileImg from "../assets/brand/svc-mobile.jpg";
import svcSoftwareImg from "../assets/brand/svc-software.jpg";
import svcSecurityImg from "../assets/brand/svc-security.jpg";
import svcMarketingImg from "../assets/brand/svc-marketing.jpg";
import svcBpoImg from "../assets/brand/svc-bpo.jpg";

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
      <FlagshipHero />
      <CapabilitiesIndex />
      <SelectedClientWork />
      <EngineeringStandards />
      <DeliveryProcess />
      <FounderEditorial />
      <ClosingCta />
    </>
  );
}

/* -------------------- 1. Flagship Interactive Hero -------------------- */
const SHOWCASE_TABS = [
  { id: "web", label: "Web Platform", icon: Globe },
  { id: "admin", label: "Admin Panel", icon: LayoutDashboard },
  { id: "security", label: "API & Security", icon: Terminal },
];

function FlagshipHero() {
  const [activeTab, setActiveTab] = useState("web");

  return (
    <section className="relative overflow-hidden border-b border-border/70 pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Subtle architectural hairline grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-55" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-primary/10 blur-[120px]"
        aria-hidden
      />

      <div className="container-prose relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 items-center">
          {/* Left: Bold Editorial Statement */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="lg:col-span-6"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary"
            >
              Where Intelligence Meets Innovation.
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-5 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl xl:text-[4.15rem]"
            >
              Software, Web &amp; AI
              <span className="block text-muted-foreground">engineered for</span>
              <span className="block text-foreground">real business scale.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              GhostCode Dynamics designs and builds custom software, high-converting websites,
              mobile apps, AI automation, and security-conscious platforms for businesses across
              India.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
              <CtaLink to="/contact" variant="primary" className="px-6 py-3">
                Start a Project
              </CtaLink>
              <CtaLink to="/portfolio" variant="secondary" className="px-6 py-3">
                View Client Work
              </CtaLink>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-border/70 pt-6"
            >
              <div>
                <p className="font-display text-sm font-semibold text-foreground">Full Stack</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Web &amp; Mobile</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-foreground">AI &amp; Systems</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Workflows &amp; APIs</p>
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-foreground">Security-First</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Hardened Builds</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Live Switchable Product Preview Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
              {/* Top Window Bar + Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
                <div className="flex items-center gap-1">
                  {SHOWCASE_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition",
                          active
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-tab-bg"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-md bg-muted border border-border"
                          />
                        )}
                        <Icon className="relative z-10 h-3 w-3 text-primary" />
                        <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content Area */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
                <AnimatePresence mode="wait">
                  {activeTab === "web" && (
                    <motion.div
                      key="web"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="relative h-full w-full"
                    >
                      <img
                        src={shushrutamImg}
                        alt="ShushrutamVed Care live client website"
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 py-3 text-white">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-widest text-[#9187F2]">
                            Live Client Build
                          </p>
                          <p className="text-xs font-semibold">ShushrutamVed Care</p>
                        </div>
                        <a
                          href="https://shushrutam-ved.vercel.app/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-medium backdrop-blur transition hover:bg-white/25"
                        >
                          Live <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "admin" && (
                    <motion.div
                      key="admin"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full flex-col justify-between p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-border pb-3">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                              Conceptual Interface
                            </p>
                            <p className="text-sm font-semibold text-foreground">
                              Admin Lead &amp; Operations Panel
                            </p>
                          </div>
                          <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                            CSV Export
                          </span>
                        </div>
                        <div className="mt-3 grid grid-cols-3 gap-2.5">
                          {["New", "Shortlisted", "Hired"].map((stage) => (
                            <div
                              key={stage}
                              className="rounded-lg border border-border bg-card p-2.5"
                            >
                              <p className="font-mono text-[10px] text-muted-foreground">{stage}</p>
                              <p className="mt-1 font-display text-sm font-semibold text-foreground">
                                Filterable
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 space-y-2">
                          {[
                            { name: "Candidate Pipeline", role: "6-stage status flow" },
                            { name: "Location Filters", role: "State & city search" },
                            { name: "Role-Safe Auth", role: "JWT + httpOnly cookie" },
                          ].map((row) => (
                            <div
                              key={row.name}
                              className="flex items-center justify-between rounded-lg border border-border/70 bg-card/80 px-3 py-2 text-xs"
                            >
                              <span className="font-medium text-foreground">{row.name}</span>
                              <span className="font-mono text-[10px] text-primary">{row.role}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "security" && (
                    <motion.div
                      key="security"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full flex-col justify-center bg-[#08080a] p-6 font-mono text-xs text-[#ececf2]"
                    >
                      <p className="text-[#9187F2]">$ curl -s https://api.ghostcode/health</p>
                      <div className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#a4a7b5]">
                        <p>
                          <span className="text-emerald-400">200 OK</span> &middot; TLS 1.3 &middot;
                          HTTPS Enforced
                        </p>
                        <p>
                          Headers: <span className="text-white">Helmet</span> &middot; Strict CORS
                          Allow-List
                        </p>
                        <p>
                          Sanitize: <span className="text-white">mongo-sanitize</span> + Rate Limit
                        </p>
                        <p>
                          Auth: <span className="text-white">bcrypt</span> + Rotating Refresh Token
                        </p>
                        <p>
                          Stack: <span className="text-[#9187F2]">React · Node · Express · MongoDB</span>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 2. Editorial Capabilities Index -------------------- */
const CAPABILITIES = [
  {
    num: "01",
    title: "Full Stack Web Development",
    meta: "React · Next.js · Node.js · MongoDB",
    desc: "Fast, responsive business sites, e-commerce stores, and production web applications built for clarity and conversion.",
    image: svcWebImg,
  },
  {
    num: "02",
    title: "Custom Business Software",
    meta: "Admin Panels · CRM · Billing · Dashboards",
    desc: "Tailored internal tools and SaaS workflows that centralize operations and eliminate repetitive spreadsheet work.",
    image: svcSoftwareImg,
  },
  {
    num: "03",
    title: "Mobile App Development",
    meta: "React Native · Expo · REST APIs",
    desc: "Cross-platform Android and iOS experiences designed around smooth navigation and clean backend integrations.",
    image: svcMobileImg,
  },
  {
    num: "04",
    title: "AI & Workflow Automation",
    meta: "Voice AI · Smart Assistants · BPO Tools",
    desc: "Practical AI prototypes and automated pipelines that streamline enquiries, operations, and repetitive tasks.",
    image: svcBpoImg,
  },
  {
    num: "05",
    title: "Cybersecurity Solutions",
    meta: "Hardening · SIEM Labs · Phishing Defense",
    desc: "Security-conscious development practices, authentication architecture, vulnerability awareness, and monitoring.",
    image: svcSecurityImg,
  },
  {
    num: "06",
    title: "Digital Growth & SEO",
    meta: "Technical SEO · Local SEO · Social Setup",
    desc: "Search-friendly structure, Google Business Profile optimization, Open Graph previews, and clean launch kits.",
    image: svcMarketingImg,
  },
];

function CapabilitiesIndex() {
  const [hovered, setHovered] = useState(CAPABILITIES[0]);

  return (
    <section className="container-prose py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            What we engineer.
          </h2>
        </div>
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-primary"
        >
          Explore full services <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-10 pt-4 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7 divide-y divide-border/80">
          {CAPABILITIES.map((cap) => {
            const active = hovered.num === cap.num;
            return (
              <Link
                key={cap.num}
                to="/services"
                onMouseEnter={() => setHovered(cap)}
                onFocus={() => setHovered(cap)}
                className="group flex flex-col gap-2 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={cn(
                      "font-mono text-xs transition-colors",
                      active ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {cap.num}
                  </span>
                  <div>
                    <h3
                      className={cn(
                        "font-display text-lg font-semibold tracking-tight transition-colors sm:text-xl",
                        active ? "text-foreground" : "text-foreground/75 group-hover:text-foreground",
                      )}
                    >
                      {cap.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{cap.meta}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform",
                    active
                      ? "translate-x-0.5 -translate-y-0.5 text-primary"
                      : "text-muted-foreground",
                  )}
                />
              </Link>
            );
          })}
        </div>

        {/* Right Live Visual Preview Panel */}
        <div className="hidden lg:block lg:col-span-5 sticky top-24 pt-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elevated">
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-surface-elevated">
              <AnimatePresence mode="wait">
                <motion.img
                  key={hovered.num}
                  src={hovered.image}
                  alt={hovered.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                {hovered.num} / {hovered.meta}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{hovered.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 3. Selected Client Work -------------------- */
const CLIENT_WORK = [
  {
    name: "ShushrutamVed Care",
    category: "Healthcare · Real Client Project",
    desc: "Responsive healthcare web platform designed for patient trust, clear service discovery, and mobile speed.",
    url: "https://shushrutam-ved.vercel.app/",
    image: shushrutamImg,
  },
  {
    name: "Namaste Darbar",
    category: "Hospitality · Real Client Project",
    desc: "Modern digital brand presence showcasing authentic hospitality identity and seamless mobile browsing.",
  },
  {
    name: "RM Construction",
    category: "Construction · Real Client Project",
    desc: "Corporate showcase highlighting construction capabilities, project credibility, and direct enquiries.",
  },
  {
    name: "JEVORA",
    category: "E-Commerce · Real Client Project",
    desc: "Clean e-commerce storefront architecture built for modern browsing and scalable product management.",
  },
];

function SelectedClientWork() {
  return (
    <section className="border-y border-border/70 bg-surface/40 py-20 md:py-28">
      <div className="container-prose">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Real client projects.
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-primary"
          >
            View full portfolio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          {CLIENT_WORK.map((project, i) => (
            <motion.article
              key={project.name}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/45"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-surface-elevated">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} website preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-grid px-6">
                    <div className="text-center">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
                        Project 0{i + 1}
                      </span>
                      <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-foreground">
                        {project.name}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {project.category}
                </p>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {project.name}
                  </h3>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                      Live <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.desc}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- 4. Engineering Standards -------------------- */
function EngineeringStandards() {
  const items = [
    {
      icon: Landmark,
      title: "MSME Registered",
      desc: "Officially registered under India's MSME framework.",
      watermark: true,
    },
    {
      icon: ShieldCheck,
      title: "Security-Conscious",
      desc: "Authentication hygiene, validation, and safe API defaults.",
    },
    {
      icon: Lock,
      title: "Client Ownership",
      desc: "Domain, hosting, and collected data remain in your name.",
    },
    {
      icon: Cpu,
      title: "Modern Stack",
      desc: "Built on React, Node.js, Express, MongoDB, and Tailwind CSS.",
    },
  ];
  return (
    <section id="why-choose-us" className="container-prose py-20 md:py-24 scroll-mt-24">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div key={it.title} className="relative bg-card p-6 md:p-7">
              {it.watermark && (
                <img
                  src={msmeLogo}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-16 w-16 select-none object-contain opacity-30"
                />
              )}
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                {it.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------- 5. 6-Step Delivery Process -------------------- */
function DeliveryProcess() {
  const steps = [
    { num: "01", title: "Discovery", desc: "Goals, audience, scope boundaries, and requirements aligned." },
    { num: "02", title: "Architecture", desc: "Data models, API structure, hosting plan, and security baseline." },
    { num: "03", title: "UI / UX Design", desc: "Responsive brand layouts, typography, and clear user flows." },
    { num: "04", title: "Engineering", desc: "Clean frontend, backend, database, and AI integrations." },
    { num: "05", title: "QA & Security", desc: "Multi-device testing, validation, and performance checks." },
    { num: "06", title: "Launch & Support", desc: "Deployment, SSL/DNS setup, handover walkthrough, and care." },
  ];
  return (
    <section className="container-prose pb-20 md:pb-28">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">Process</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Transparent delivery, zero guesswork.
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s) => (
          <div key={s.num} className="border-t border-border pt-5">
            <span className="font-mono text-xs text-primary">{s.num}</span>
            <h3 className="mt-2 font-display text-lg font-semibold text-foreground">{s.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------- 6. Founder Editorial -------------------- */
function FounderEditorial() {
  return (
    <section className="border-y border-border/70 bg-surface/40 py-20 md:py-24">
      <div className="container-prose grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <div className="mx-auto aspect-[4/5] max-w-[280px] overflow-hidden rounded-2xl border border-border bg-card shadow-elevated lg:mx-0">
            <img
              src={founderImg}
              alt="Jeet Ahirwar — Founder of GhostCode Dynamics"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            Founder-Led
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Direct collaboration. Zero agency bloat.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I&apos;m <span className="font-medium text-foreground">Jeet Ahirwar</span> — MCA
            (Cyber Security) graduate and MERN stack developer. When you work with GhostCode
            Dynamics, you talk directly to the person designing, architecting, and shipping your
            product.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CtaLink to="/founder" variant="secondary">
              Founder Profile
            </CtaLink>
            <CtaLink to="/about" variant="ghost">
              About GhostCode
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 7. Closing CTA -------------------- */
function ClosingCta() {
  return (
    <section className="container-prose py-20 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 text-center md:p-16">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-45" aria-hidden />
          <div className="relative z-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
              Start a Conversation
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Ready to build something that stands out?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Share your idea, timeline, or requirements — receive a clear scope, realistic
              timeline, and transparent quotation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaLink to="/contact" variant="primary" className="px-6 py-3">
                Build Your Scope
              </CtaLink>
              {WHATSAPP_URL && (
                <CtaLink href={WHATSAPP_URL} external variant="secondary" icon={false} className="px-6 py-3">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  WhatsApp Us
                </CtaLink>
              )}
              <CtaLink
                href="mailto:ghostcodedynamics@gmail.com"
                external
                variant="ghost"
                icon={false}
              >
                ghostcodedynamics@gmail.com
              </CtaLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
