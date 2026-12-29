import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Smartphone,
  Code2,
  ShieldCheck,
  TrendingUp,
  Search,
  Lightbulb,
  Layers,
  PenTool,
  Shield,
  Rocket,
  Headphones,
  ExternalLink,
} from "lucide-react";
import { Hero } from "../components/hero/Hero";
import { Seo } from "../components/Seo";
import { SITE, webPageSchema, breadcrumbSchema, servicesSchema } from "../lib/seo";
import { fadeUp, stagger } from "../utils/motion";
import aboutBannerImg from "../assets/brand/about-studio-dark.jpg";
import blogMernImg from "../assets/brand/blog-mern.jpg";
import jevoraImg from "../assets/brand/jevora.png";
import shushrutamImg from "../assets/brand/shushrutamved-care.png";
import namasteDarbarImg from "../assets/brand/namaste-darbar.png";
import rmConstructionImg from "../assets/brand/rm-construction.png";
import projOpportunityXImg from "../assets/brand/proj-opportunityx.jpg";
import projChatImg from "../assets/brand/proj-chat.jpg";
import projJevionImg from "../assets/brand/proj-jevion.jpg";
import projPhishGhostImg from "../assets/brand/proj-phishghost.jpg";
import svcWebImg from "../assets/brand/svc-web.jpg";
import ctaBgImg from "../assets/brand/cta-bg-v2.jpg";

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

      {/* 1. DARK — Hero */}
      <Hero />

      {/* 2. DARK — Trusted Clients & Projects Strip */}
      <ClientStrip />

      {/* 3. LIGHT — Comprehensive Digital Solutions (Split 4/8 + 3x2 Grid) */}
      <ServicesLightBand />

      {/* 4. DARK — About / Vision (Rounded Architectural Studio Split) */}
      <AboutDarkBand />

      {/* 5. LIGHT — Portfolio (Split 4/8 + 4x2 Real + Internal Visual Grid) */}
      <PortfolioLightBand />

      {/* 6. DARK — Technology Stack Pills */}
      <TechStackDarkBand />

      {/* 7. LIGHT — Process Timeline + Latest Insights */}
      <ProcessAndInsightsLightBand />

      {/* 8. DARK — Final Curved Purple CTA Banner */}
      <FinalCtaDarkBand />
    </>
  );
}

/* -------------------- 2. DARK: Client & Project Strip -------------------- */
const VERIFIED_CLIENTS = [
  { name: "JEVORA", url: "https://jevora.vercel.app/" },
  { name: "Namaste Darbar", url: "https://namastedarbar.vercel.app/" },
  { name: "ShushrutamVed Care", url: "https://shushrutam-ved.vercel.app/" },
  { name: "RM Construction & Interiors", url: "https://rm-construction-sigma.vercel.app/" },
];

function ClientStrip() {
  return (
    <section
      aria-label="Our trusted clients and projects"
      className="border-y border-white/[0.08] bg-[#08080A] py-7 text-white"
    >
      <div className="container-prose flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <div className="shrink-0 text-center lg:border-r lg:border-white/[0.12] lg:pr-10 lg:text-left">
          <p className="font-display text-sm font-semibold text-white">Our Trusted</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9eab]">
            Clients &amp; Projects
          </p>
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-10 gap-y-3 lg:justify-around">
          {VERIFIED_CLIENTS.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-display text-sm font-semibold tracking-tight text-white/80 transition hover:text-[#9187F2] sm:text-base"
            >
              <span>{c.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- 3. LIGHT: Services 4/8 Split -------------------- */
const LIGHT_SERVICES = [
  {
    icon: Globe,
    title: "Web Development",
    desc: "Modern, scalable, and high-performance websites.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Cross-platform mobile apps built with React Native.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    desc: "Tailored internal tools and business systems.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Hardened APIs, auth hygiene, and security reviews.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Brand setup, launch assets, and channel strategy.",
  },
  {
    icon: Search,
    title: "SEO & Growth",
    desc: "Technical SEO and structured search visibility.",
  },
];

function ServicesLightBand() {
  return (
    <section
      id="capabilities"
      className="bg-white py-20 text-[#08080A] sm:py-24 lg:py-28 scroll-mt-20"
    >
      <div className="container-prose grid gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left 4 columns */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="lg:col-span-4"
        >
          <motion.p
            variants={fadeUp}
            className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6d62e4]"
          >
            <span className="h-px w-6 bg-[#9187F2]" />
            Our Services
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#08080A] sm:text-4xl"
          >
            Comprehensive
            <span className="block">Digital Solutions</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm leading-relaxed text-[#4f545f] sm:text-base"
          >
            From concept to deployment, we provide end-to-end technology services to help you
            innovate, grow, and stay secure.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-7">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-[#08080A] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#23252b]"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right 8 columns — 3x2 crisp cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={stagger}
          className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8"
        >
          {LIGHT_SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <motion.div key={svc.title} variants={fadeUp}>
                <Link
                  to="/services"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#e6e6ee] bg-[#fafafe] p-5 transition-all hover:border-[#9187F2]/60 hover:bg-white hover:shadow-[0_14px_32px_rgba(145,135,242,0.12)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#9187F2]/14 text-[#6d62e4] transition-colors group-hover:bg-[#9187F2] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8c909c] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6d62e4]" />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-[15px] font-semibold text-[#08080A]">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#585d68]">{svc.desc}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- 4. DARK: About / Vision Band -------------------- */
const VISION_PILLARS = [
  "Innovation First",
  "Security Always",
  "Scalable Solutions",
  "Long-Term Support",
];

function AboutDarkBand() {
  return (
    <section
      id="about"
      className="relative overflow-hidden rounded-[2rem] bg-[#08080A] mx-2 sm:mx-4 lg:mx-6 text-white scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(145,135,242,0.16),transparent_55%)]"
      />
      <div className="container-prose relative z-10 grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20">
        {/* Left — Real minimalist tech studio visual (no fake HQ signage) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111116]">
            <img
              src={aboutBannerImg}
              alt="Minimalist architectural technology workspace"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#08080A]/65 via-transparent to-[#9187F2]/12"
            />
            <Link
              to="/about"
              className="group absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#08080A]/75 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:border-[#9187F2]"
            >
              <span className="h-2 w-2 rounded-full bg-[#9187F2]" />
              Our Vision
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* Right — Headline + 4 pillars */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="lg:col-span-6"
        >
          <motion.p
            variants={fadeUp}
            className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#9187F2]"
          >
            <span className="h-px w-6 bg-[#9187F2]" />
            About GhostCode Dynamics
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.7rem]"
          >
            Technology That Moves Businesses{" "}
            <span className="text-[#9187F2]">Forward.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#b4b7c5] sm:text-base"
          >
            We are a forward-thinking technology company focused on building secure, scalable, and
            innovative digital solutions. Our expertise spans software development, cybersecurity,
            web &amp; mobile engineering, and digital transformation.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.1] pt-6 sm:grid-cols-4"
          >
            {VISION_PILLARS.map((label) => (
              <div key={label}>
                <p className="font-display text-xs font-semibold leading-snug text-white sm:text-[13px]">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- 5. LIGHT: Portfolio 4/8 Split -------------------- */
const PORTFOLIO_GRID = [
  {
    name: "JEVORA",
    category: "E-Commerce · Client",
    img: jevoraImg,
    url: "https://jevora.vercel.app/",
    external: true,
  },
  {
    name: "ShushrutamVed Care",
    category: "Healthcare · Client",
    img: shushrutamImg,
    url: "https://shushrutam-ved.vercel.app/",
    external: true,
  },
  {
    name: "Namaste Darbar",
    category: "Hospitality · Client",
    img: namasteDarbarImg,
    url: "https://namastedarbar.vercel.app/",
    external: true,
  },
  {
    name: "RM Construction",
    category: "Construction · Client",
    img: rmConstructionImg,
    url: "https://rm-construction-sigma.vercel.app/",
    external: true,
  },
  {
    name: "OpportunityX",
    category: "Job Portal · Internal",
    img: projOpportunityXImg,
    url: "/portfolio",
    external: false,
  },
  {
    name: "Real-Time Chat",
    category: "Web App · Internal",
    img: projChatImg,
    url: "/portfolio",
    external: false,
  },
  {
    name: "Jevion",
    category: "Voice AI · R&D",
    img: projJevionImg,
    url: "/portfolio",
    external: false,
  },
  {
    name: "PhishGhostAI",
    category: "Security · Internal",
    img: projPhishGhostImg,
    url: "/portfolio",
    external: false,
  },
];

function PortfolioLightBand() {
  return (
    <section
      id="portfolio"
      className="bg-white py-20 text-[#08080A] sm:py-24 lg:py-28 scroll-mt-20"
    >
      <div className="container-prose grid gap-12 lg:grid-cols-12 lg:items-center">
        {/* Left 4 columns */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="lg:col-span-4"
        >
          <motion.p
            variants={fadeUp}
            className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6d62e4]"
          >
            <span className="h-px w-6 bg-[#9187F2]" />
            Our Portfolio
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#08080A] sm:text-4xl"
          >
            Projects That Define Our <span className="text-[#6d62e4]">Expertise.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm leading-relaxed text-[#4f545f] sm:text-base"
          >
            A blend of shipped client websites and internal product initiatives across industries
            and technologies.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-7">
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-[#d6d7e2] bg-white px-6 py-3 text-sm font-medium text-[#08080A] transition hover:border-[#9187F2] hover:text-[#6d62e4]"
            >
              View All Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right 8 columns — 4x2 visual thumbnail grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8"
        >
          {PORTFOLIO_GRID.map((p) => {
            const inner = (
              <>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#e6e6ee] bg-[#f4f4f8]">
                  <img
                    src={p.img}
                    alt={`${p.name} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {p.external && (
                    <span className="absolute right-2 top-2 rounded-full bg-[#08080A]/75 p-1 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <p className="mt-2.5 font-display text-[13px] font-semibold text-[#08080A] transition group-hover:text-[#6d62e4]">
                  {p.name}
                </p>
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#6d7280]">
                  {p.category}
                </p>
              </>
            );

            return (
              <motion.div key={p.name} variants={fadeUp}>
                {p.external ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    {inner}
                  </a>
                ) : (
                  <Link to={p.url} className="group block">
                    {inner}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- 6. DARK: Technology Stack Band -------------------- */
const TECH_PILLS = [
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "Redis",
  "React Native",
  "Docker",
  "Vercel",
  "Render",
  "Linux",
];

function TechStackDarkBand() {
  return (
    <section
      id="technology"
      className="relative overflow-hidden bg-[#08080A] py-20 text-white sm:py-24 scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(145,135,242,0.14),transparent_50%)]"
      />
      <div className="container-prose relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#9187F2]">
            <span className="h-px w-6 bg-[#9187F2]" />
            Our Technology Stack
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
            Modern Technology.
            <span className="block">
              Real-World <span className="text-[#9187F2]">Impact.</span>
            </span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b4b7c5]">
            We leverage reliable, widely adopted technologies to build secure, scalable, and
            high-performance solutions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
          {TECH_PILLS.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#14141c] px-5 py-2.5 font-display text-sm font-medium text-white/90 transition hover:border-[#9187F2]/60 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#9187F2]" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- 7. LIGHT: Process + Latest Insights -------------------- */
const PROCESS_ROW = [
  { num: "01", icon: Lightbulb, title: "Discovery & Planning" },
  { num: "02", icon: Layers, title: "Strategy & Architecture" },
  { num: "03", icon: PenTool, title: "Design & Development" },
  { num: "04", icon: Shield, title: "Testing & Security" },
  { num: "05", icon: Rocket, title: "Deployment & Launch" },
  { num: "06", icon: Headphones, title: "Maintenance & Support" },
];

const BLOG_CARDS = [
  {
    title: "Hardening Express APIs for Production",
    img: projPhishGhostImg,
    to: "/blog/hardening-express-apis-for-production",
  },
  {
    title: "React Server State vs Client State",
    img: svcWebImg,
    to: "/blog/react-server-state-vs-client-state",
  },
  {
    title: "Designing Scalable MERN Architecture",
    img: blogMernImg,
    to: "/blog/designing-scalable-mern-architecture",
  },
];

function ProcessAndInsightsLightBand() {
  return (
    <section className="bg-white py-20 text-[#08080A] sm:py-24 lg:py-28">
      <div className="container-prose">
        {/* Process Row */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6d62e4]">
              <span className="h-px w-6 bg-[#9187F2]" />
              Our Process
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              A Thoughtful Approach to <span className="text-[#6d62e4]">Development.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4f545f]">
              A structured and transparent process to turn your ideas into reliable software.
            </p>
            <Link
              to="/about"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#d6d7e2] px-5 py-2.5 text-sm font-medium text-[#08080A] transition hover:border-[#9187F2] hover:text-[#6d62e4]"
            >
              Learn More
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-6">
            {PROCESS_ROW.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#e3e4ee] bg-[#fafafe] text-[#6d62e4]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-mono text-[10px] font-semibold text-[#6d62e4]">
                    {step.num}
                  </p>
                  <p className="mt-1 font-display text-xs font-semibold leading-snug text-[#08080A]">
                    {step.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Insights Row */}
        <div className="mt-20 grid gap-10 border-t border-[#ececf2] pt-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6d62e4]">
              <span className="h-px w-6 bg-[#9187F2]" />
              Insights
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              Latest Insights &amp; Ideas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4f545f]">
              Practical engineering perspectives across software architecture, security, and modern
              web development.
            </p>
            <Link
              to="/blog"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#d6d7e2] px-5 py-2.5 text-sm font-medium text-[#08080A] transition hover:border-[#9187F2] hover:text-[#6d62e4]"
            >
              Visit Blog
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
            {BLOG_CARDS.map((post) => (
              <Link
                key={post.to}
                to={post.to}
                className="group overflow-hidden rounded-2xl border border-[#e6e6ee] bg-white transition-all hover:border-[#9187F2]/60 hover:shadow-[0_14px_32px_rgba(145,135,242,0.12)]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#f4f4f8]">
                  <img
                    src={post.img}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-sm font-semibold leading-snug text-[#08080A] transition group-hover:text-[#6d62e4]">
                    {post.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#6d62e4]">
                    Read More
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 8. DARK: Final Curved Purple CTA Banner -------------------- */
function FinalCtaDarkBand() {
  return (
    <section className="relative overflow-hidden bg-[#08080A] py-20 text-center text-white sm:py-24">
      {/* Original dark purple wave graphic */}
      <img
        src={ctaBgImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-[#08080A]/35 to-[#08080A]/65"
      />

      <div className="container-prose relative z-10">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          Have an Idea? Let&apos;s Build Something Exceptional.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#b4b7c5] sm:text-base">
          Let&apos;s discuss your business goals and transform your ideas into reliable digital
          solutions.
        </p>
        <div className="mt-8">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#9187F2] px-8 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_32px_rgba(145,135,242,0.3)] transition hover:bg-[#a39af6]"
          >
            Start Your Project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
