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
  MessageCircle,
} from "lucide-react";
import { Hero } from "../components/hero/Hero";
import { TechIcon } from "../components/TechIcon";
import { Seo } from "../components/Seo";
import { SITE, webPageSchema, breadcrumbSchema, servicesSchema } from "../lib/seo";
import { WHATSAPP_URL } from "../lib/site";
import { fadeUp, stagger } from "../utils/motion";
import msmeLogo from "../assets/msme-logo.webp";
import aboutBannerImg from "../assets/brand/about-ghostcode-hq.webp";
import blogMernImg from "../assets/brand/blog-mern.webp";
import jevoraImg from "../assets/brand/jevora.webp";
import shushrutamImg from "../assets/brand/shushrutamved-care.webp";
import namasteDarbarImg from "../assets/brand/namaste-darbar.webp";
import rmConstructionImg from "../assets/brand/rm-construction.webp";
import projOpportunityXImg from "../assets/brand/proj-opportunityx.webp";
import projChatImg from "../assets/brand/proj-chat.webp";
import projJevionImg from "../assets/brand/proj-jevion.webp";
import projPhishGhostImg from "../assets/brand/proj-phishghost.webp";
import blogSecurityImg from "../assets/brand/blog-security.webp";
import svcWebImg from "../assets/brand/svc-web.webp";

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
        <div className="shrink-0 text-center lg:border-r lg:border-white/[0.12] lg:pr-8 lg:text-left">
          <p className="font-display text-sm font-semibold text-white">Our Trusted</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9b9eab]">
            Clients &amp; Projects
          </p>
        </div>

        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:justify-around">
          {VERIFIED_CLIENTS.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-display text-sm font-semibold tracking-tight text-white/80 transition hover:text-[#9187F2] sm:text-base"
            >
              <span>{c.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>

        <div className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5">
          <span className="inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
            <img
              src={msmeLogo}
              alt="MSME India"
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d5d7e3]">
            MSME Registered · India
          </span>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 3. LIGHT: Services 4/8 Split -------------------- */
const LIGHT_SERVICES = [
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    desc: "Modern, scalable, and high-performance websites.",
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Cross-platform mobile apps built with React Native.",
  },
  {
    id: "software",
    icon: Code2,
    title: "Custom Software",
    desc: "Tailored internal tools and business systems.",
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Hardened APIs, auth hygiene, and security reviews.",
  },
  {
    id: "marketing",
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Brand setup, launch assets, and channel strategy.",
  },
  {
    id: "seo",
    icon: Search,
    title: "SEO & Growth",
    desc: "Technical SEO and structured search visibility.",
  },
];

function ServicesLightBand() {
  return (
    <section
      id="capabilities"
      className="bg-[#f4f4fa] py-20 text-[#08080A] sm:py-24 lg:py-28 scroll-mt-20"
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
            className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6658db]"
          >
            <span className="h-px w-6 bg-[#6658db]" />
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
              className="group inline-flex items-center gap-2 rounded-full bg-[#08080A] px-6 py-3 text-sm font-medium text-white shadow-[0_8px_22px_rgba(8,8,10,0.16)] transition hover:bg-[#1e1e26]"
            >
              View All Services
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right 8 columns — 3x2 crisp white cards with circular soft lavender icon discs */}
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
                  to={`/services#${svc.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white bg-white p-5 shadow-[0_6px_26px_rgba(18,16,38,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#9187F2]/45 hover:shadow-[0_14px_34px_rgba(145,135,242,0.15)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#e8e5fc] text-[#181822] transition-colors group-hover:bg-[#9187F2] group-hover:text-white">
                      <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#5e6270] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6658db]" />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-[15px] font-semibold text-[#08080A]">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5e6370]">{svc.desc}</p>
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

/* -------------------- 4. DARK: About / Vision Band (Asymmetric Full-Bleed) -------------------- */
const VISION_PILLARS = [
  ["Innovation", "First"],
  ["Security", "Always"],
  ["Scalable", "Solutions"],
  ["Long-Term", "Support"],
];

function AboutDarkBand() {
  return (
    <div className="bg-[#f4f4fa] py-2 sm:py-3">
      <section
        id="about"
        className="relative ml-2 overflow-hidden rounded-l-[2.25rem] bg-[#08080A] text-white sm:ml-4 sm:rounded-l-[2.75rem] lg:ml-6 lg:rounded-l-[3rem] scroll-mt-20"
      >
        {/* Full-bleed twilight architectural building image on the left, seamlessly melting into #08080A */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={aboutBannerImg}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-[28%_45%] lg:w-[64%] lg:object-[42%_46%]"
          />
          {/* Smooth obsidian fade starting cleanly AFTER the building sign */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/20 via-[#08080A]/78 via-[50%] to-[#08080A] lg:from-transparent lg:from-[26%] lg:via-[#08080A]/78 lg:via-[42%] lg:to-[#08080A] lg:to-[50%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/75 via-transparent to-[#08080A]/35" />
          {/* Subtle curved dark-glass rib silhouette on the far right matching reference */}
          <div className="pointer-events-none absolute -right-24 top-1/2 hidden h-[155%] w-[38%] -translate-y-1/2 rounded-full border border-white/[0.06] bg-[radial-gradient(circle_at_30%_50%,rgba(145,135,242,0.12),rgba(17,17,24,0.45)_55%,transparent_72%)] lg:block" />
        </div>

        <div className="container-prose relative z-10 grid min-h-[420px] gap-10 py-14 lg:min-h-[470px] lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          {/* Left column — bottom-anchored frosted "Our Vision" card */}
          <div className="flex items-end pt-44 sm:pt-52 lg:col-span-5 lg:h-full lg:pt-0">
            <Link
              to="/about"
              className="group inline-flex w-full max-w-[260px] items-center gap-4 rounded-2xl border border-white/[0.12] bg-[#0e0e16]/78 px-4 py-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.55)] backdrop-blur-md transition hover:border-[#9187F2]/60"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9187F2] text-white shadow-[0_0_24px_rgba(145,135,242,0.45)] transition-transform group-hover:scale-105">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-semibold text-white">
                  Our Vision
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-xs text-[#b4b7c5] transition group-hover:text-white">
                  Explore Story
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </span>
            </Link>
          </div>

          {/* Right column — Headline + Copy + 4 pillars with hairline divider dots */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="lg:col-span-7 lg:pl-6"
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
              className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.85rem]"
            >
              Technology That
              <span className="block">
                Moves Businesses <span className="text-[#9187F2]">Forward.</span>
              </span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[#b9bcc9] sm:text-base"
            >
              We are a forward-thinking technology company focused on building secure, scalable,
              and innovative digital solutions. Our expertise spans software development,
              cybersecurity, and digital transformation.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-3.5">
              <Link
                to="/founder"
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8b0fc] transition hover:text-white"
              >
                Founder-led by Jeet Ahirwar
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* Hairline divider with 4 subtle violet nodes above each pillar */}
            <motion.div variants={fadeUp} className="mt-8 border-t border-white/[0.12] pt-6">
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                {VISION_PILLARS.map(([top, bottom]) => (
                  <div key={top} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -top-[27px] left-0 h-1.5 w-1.5 rounded-full bg-[#9187F2]/80 shadow-[0_0_8px_#9187F2]"
                    />
                    <p className="font-display text-xs font-semibold leading-snug text-white sm:text-[13.5px]">
                      {top}
                      <span className="block">{bottom}</span>
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/* -------------------- 5. LIGHT: Portfolio 4/8 Split -------------------- */
const PORTFOLIO_GRID = [
  {
    name: "JEVORA",
    category: "E-Commerce · Client",
    status: "Live",
    img: jevoraImg,
    url: "https://jevora.vercel.app/",
    external: true,
  },
  {
    name: "ShushrutamVed Care",
    category: "Healthcare · Client",
    status: "Live",
    img: shushrutamImg,
    url: "https://shushrutam-ved.vercel.app/",
    external: true,
  },
  {
    name: "Namaste Darbar",
    category: "Hospitality · Client",
    status: "Live",
    img: namasteDarbarImg,
    url: "https://namastedarbar.vercel.app/",
    external: true,
  },
  {
    name: "RM Construction",
    category: "Construction · Client",
    status: "Live",
    img: rmConstructionImg,
    url: "https://rm-construction-sigma.vercel.app/",
    external: true,
  },
  {
    name: "OpportunityX",
    category: "Job Portal · Internal",
    status: "In Dev",
    img: projOpportunityXImg,
    url: "/portfolio#initiatives",
    external: false,
  },
  {
    name: "Real-Time Chat",
    category: "Web App · Internal",
    status: "Internal",
    img: projChatImg,
    url: "/portfolio#initiatives",
    external: false,
  },
  {
    name: "Jevion",
    category: "Voice AI · R&D",
    status: "R&D",
    img: projJevionImg,
    url: "/portfolio#initiatives",
    external: false,
  },
  {
    name: "PhishGhostAI",
    category: "Security · Internal",
    status: "Internal",
    img: projPhishGhostImg,
    url: "/portfolio#initiatives",
    external: false,
  },
];

function PortfolioLightBand() {
  return (
    <section
      id="portfolio"
      className="bg-[#f4f4fa] py-20 text-[#08080A] sm:py-24 lg:py-28 scroll-mt-20"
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
            className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6658db]"
          >
            <span className="h-px w-6 bg-[#6658db]" />
            Our Portfolio
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#08080A] sm:text-4xl"
          >
            Projects That Define Our <span className="text-[#6658db]">Expertise.</span>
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
              className="group inline-flex items-center gap-2 rounded-full border border-[#d6d7e2] bg-white px-6 py-3 text-sm font-medium text-[#08080A] transition hover:border-[#6658db] hover:text-[#6658db]"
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
                  <span
                    className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[8.5px] font-medium uppercase tracking-wider backdrop-blur-md ${
                      p.external
                        ? "bg-[#08080A]/78 text-emerald-300"
                        : "bg-[#11101d]/82 text-[#c9c3ff]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        p.external ? "bg-emerald-400" : "bg-[#9187F2]"
                      }`}
                    />
                    {p.status}
                  </span>
                  {p.external && (
                    <span className="absolute right-2 top-2 rounded-full bg-[#08080A]/75 p-1 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <p className="mt-2.5 font-display text-[13px] font-semibold text-[#08080A] transition group-hover:text-[#6658db]">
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
      {/* Subtle atmospheric left glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(145,135,242,0.14),transparent_52%)]"
      />
      {/* Delicate flowing purple wireframe wave on bottom-right corner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 220"
        className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-[52%] select-none opacity-65 lg:block"
        preserveAspectRatio="none"
      >
        <path
          d="M 120 220 Q 290 120 440 160 T 600 80"
          fill="none"
          stroke="#9187F2"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M 160 220 Q 320 140 460 176 T 600 106"
          fill="none"
          stroke="#9187F2"
          strokeOpacity="0.32"
          strokeWidth="0.9"
        />
        <path
          d="M 200 220 Q 350 158 480 190 T 600 132"
          fill="none"
          stroke="#9187F2"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
        <path
          d="M 240 220 Q 380 176 500 204 T 600 158"
          fill="none"
          stroke="#9187F2"
          strokeOpacity="0.16"
          strokeWidth="0.8"
        />
      </svg>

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

        {/* Clean 2-row natural-width tech pills with real crisp vector brand icons */}
        <div className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
          {TECH_PILLS.map((tech) => (
            <div
              key={tech}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/[0.12] bg-[#14141d]/90 px-5 py-3 text-sm font-medium text-white/95 backdrop-blur transition hover:border-[#9187F2]/60 hover:bg-[#191926]"
            >
              <TechIcon name={tech} />
              <span className="font-display text-[13.5px]">{tech}</span>
            </div>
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
    img: blogSecurityImg,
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
    <section className="bg-[#f4f4fa] py-20 text-[#08080A] sm:py-24 lg:py-28">
      <div className="container-prose">
        {/* Process Row — exact dotted horizontal timeline with purple numbered discs */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6658db]">
              <span className="h-px w-6 bg-[#6658db]" />
              Our Process
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              A Thoughtful Approach
              <span className="block">
                to <span className="text-[#6658db]">Development.</span>
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4f545f]">
              A structured and transparent process to turn your ideas into reality.
            </p>
            <Link
              to="/about"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#c9cad8] bg-white px-5 py-2.5 text-sm font-medium text-[#08080A] transition hover:border-[#6658db] hover:text-[#6658db]"
            >
              Learn More
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="relative lg:col-span-8">
            {/* Bold dashed purple connector threading behind the 01..06 discs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[8%] right-[8%] top-[53px] hidden border-t-[2.5px] border-dashed border-[#9187F2]/75 lg:block"
            />
            <div className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-3 lg:grid-cols-6">
              {PROCESS_ROW.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="relative flex flex-col items-center text-center">
                    <Icon className="h-7 w-7 text-[#232530]" strokeWidth={1.5} />
                    <span className="relative z-10 mt-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#9187F2] font-mono text-[10.5px] font-semibold text-white shadow-[0_6px_16px_rgba(145,135,242,0.38)]">
                      {step.num}
                    </span>
                    {/* Bold midpoint dash mark between steps */}
                    {idx < PROCESS_ROW.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-3 top-[52px] z-10 hidden h-[3px] w-3.5 rounded-full bg-[#6658db] lg:block"
                      />
                    )}
                    <p className="mt-3 font-display text-xs font-semibold leading-snug text-[#08080A]">
                      {step.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Insights Row */}
        <div className="mt-20 grid gap-10 border-t border-[#e1e1ec] pt-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6658db]">
              <span className="h-px w-6 bg-[#6658db]" />
              Insights
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              Latest Insights &amp; Ideas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4f545f]">
              Explore our thoughts on technology, innovation, and digital growth.
            </p>
            <Link
              to="/blog"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#c9cad8] bg-white px-5 py-2.5 text-sm font-medium text-[#08080A] transition hover:border-[#6658db] hover:text-[#6658db]"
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-white bg-white shadow-[0_8px_28px_rgba(18,16,38,0.06)] transition-all hover:-translate-y-0.5 hover:border-[#9187F2]/45 hover:shadow-[0_14px_34px_rgba(145,135,242,0.16)]"
              >
                <div className="aspect-[16/8.2] overflow-hidden bg-[#0c0c14]">
                  <img
                    src={post.img}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <h3 className="font-display text-[13px] font-semibold leading-snug text-[#08080A] transition group-hover:text-[#6658db]">
                    {post.title}
                  </h3>
                  <div className="mt-2.5 border-t border-[#ececf4] pt-2.5">
                    <span className="inline-flex items-center gap-1.5 font-sans text-[11.5px] font-medium text-[#08080A] transition group-hover:text-[#6658db]">
                      Read More
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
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
    <section className="relative overflow-hidden bg-[#08080A] py-20 text-center text-white sm:py-24 lg:py-28">
      {/* Subtle top-center ambient violet atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_68%_0%,rgba(145,135,242,0.18),transparent_70%)]"
      />

      {/* Left sculptural curved purple-lit sphere arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[260px] -left-[190px] h-[470px] w-[470px] rounded-full border-t border-r border-[#c8c2ff]/55 bg-[radial-gradient(circle_at_78%_18%,rgba(145,135,242,0.72)_0%,rgba(78,66,184,0.42)_34%,rgba(12,11,22,0.96)_70%,#08080A_100%)] shadow-[0_0_80px_rgba(145,135,242,0.28)] sm:-bottom-[250px] sm:-left-[150px] sm:h-[520px] sm:w-[520px]"
      />

      {/* Right lower dark-violet rim-lit horizon dome */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[310px] -right-[140px] h-[460px] w-[480px] rounded-full border-t border-l border-[#9187F2]/45 bg-[radial-gradient(circle_at_30%_15%,rgba(145,135,242,0.34)_0%,rgba(28,26,52,0.82)_38%,#08080A_78%)] sm:-bottom-[295px] sm:-right-[90px] sm:h-[500px] sm:w-[540px]"
      />

      {/* Crisp bottom hairline separating CTA banner and footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.08]"
      />

      <div className="container-prose relative z-10">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          Have an Idea? Let&apos;s Build Something Exceptional.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#b4b7c5] sm:text-base">
          Let&apos;s discuss your business goals and transform your ideas into reliable digital
          solutions.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#9187F2] px-8 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_32px_rgba(145,135,242,0.3)] transition hover:bg-[#a39af6]"
          >
            Start Your Project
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
