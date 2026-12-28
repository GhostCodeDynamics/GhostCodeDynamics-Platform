import { Link } from "react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Lock,
  Cpu,
  Landmark,
} from "lucide-react";
import { CtaLink } from "../components/CtaButton";
import { BrowserFrame } from "../components/BrowserFrame";
import { SpotlightCard } from "../components/SpotlightCard";
import { fadeUp, stagger } from "../utils/motion";
import { cn } from "../utils/cn";
import { Seo } from "../components/Seo";
import { SITE, webPageSchema, breadcrumbSchema, servicesSchema } from "../lib/seo";
import { WHATSAPP_URL } from "../lib/site";
import heroBgV2 from "../assets/brand/hero-bg-v2.jpg";
import ctaBgV2 from "../assets/brand/cta-bg-v2.jpg";
import founderImg from "../assets/founder.webp";
import msmeLogo from "../assets/msme-logo.webp";
import shushrutamImg from "../assets/brand/shushrutamved-care.png";
import namasteDarbarImg from "../assets/brand/namaste-darbar.png";
import rmConstructionImg from "../assets/brand/rm-construction.png";
import jevoraImg from "../assets/brand/jevora.png";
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
      <LuxuryHero />
      <SignatureCapabilities />
      <SelectedClientWork />
      <TrustPillars />
      <FounderFeature />
      <LuxuryClosingCta />
    </>
  );
}

/* -------------------- 1. Full-Bleed Cinematic Luxury Hero -------------------- */
function LuxuryHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#050507] text-white"
    >
      {/* Full-bleed dramatic obsidian glass artwork */}
      <motion.img
        src={heroBgV2}
        alt=""
        aria-hidden="true"
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80 select-none"
      />
      {/* Dramatic cinematic vignette & bottom blend */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050507]/75 via-[#050507]/45 to-[#050507]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507]/85 via-[#050507]/35 to-transparent"
        aria-hidden
      />
      {/* Subtle luxury top rim light */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9187F2]/50 to-transparent"
        aria-hidden
      />

      <motion.div style={{ y: textY }} className="container-prose relative z-10 py-32 md:py-40">
        <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-4xl">
          <motion.p
            variants={fadeUp}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#9187F2]"
          >
            GhostCode Dynamics &middot; Where Intelligence Meets Innovation.
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Built for the
            <span className="block text-white/60">next era of</span>
            <span className="block bg-gradient-to-r from-white via-[#d6d2fb] to-[#9187F2] bg-clip-text text-transparent">
              digital power.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-2xl text-base leading-relaxed text-[#c9cbd6] sm:text-lg md:text-xl"
          >
            Custom software, web &amp; mobile platforms, AI automation, and security-conscious
            engineering — crafted with luxury precision for ambitious businesses.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <CtaLink
              to="/contact"
              variant="primary"
              className="bg-white px-7 py-3.5 text-[#08080A] hover:bg-[#ececf2]"
            >
              Start a Project
            </CtaLink>
            <CtaLink
              to="/portfolio"
              variant="secondary"
              className="border-white/25 bg-white/5 px-7 py-3.5 text-white backdrop-blur hover:border-[#9187F2]/60 hover:bg-white/10"
            >
              Explore Client Work
            </CtaLink>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* -------------------- 2. Full-Width Cinematic Service Showcases -------------------- */
const SERVICES_SHOWCASE = [
  {
    num: "01",
    eyebrow: "Web Platforms",
    title: "Full Stack Web Development",
    desc: "High-converting corporate websites, modern web applications, and scalable e-commerce platforms engineered with React, Next.js, Node.js, and MongoDB.",
    tags: ["React & Next.js", "Node.js APIs", "Performance-First"],
    image: svcWebImg,
  },
  {
    num: "02",
    eyebrow: "Custom Systems",
    title: "Enterprise & Business Software",
    desc: "Bespoke admin panels, CRM workflows, billing systems, and internal dashboards designed to eliminate manual chaos and give you complete data ownership.",
    tags: ["Admin Panels", "CRM & Billing", "MongoDB"],
    image: svcSoftwareImg,
  },
  {
    num: "03",
    eyebrow: "Mobile Engineering",
    title: "Mobile App Development",
    desc: "Fluid Android and cross-platform applications crafted in React Native with crisp interfaces, real-time updates, and secure REST API integration.",
    tags: ["React Native", "Cross-Platform", "API Sync"],
    image: svcMobileImg,
  },
  {
    num: "04",
    eyebrow: "Intelligent Operations",
    title: "AI & Workflow Automation",
    desc: "Practical AI integrations, voice AI prototypes, and automated business workflows that save team hours and modernize customer operations.",
    tags: ["AI Workflows", "BPO Tools", "Automation"],
    image: svcBpoImg,
  },
  {
    num: "05",
    eyebrow: "Defense & Trust",
    title: "Cybersecurity Solutions",
    desc: "Security-first architecture, hardened authentication, vulnerability awareness, phishing defense research, and SIEM monitoring practices.",
    tags: ["API Hardening", "SIEM & Splunk", "Auth Security"],
    image: svcSecurityImg,
  },
  {
    num: "06",
    eyebrow: "Organic Visibility",
    title: "Digital Growth & SEO",
    desc: "Technical SEO foundations, Google Business Profile optimization, Open Graph launch kits, and strategic digital presence across key channels.",
    tags: ["Technical SEO", "Local SEO", "Social Strategy"],
    image: svcMarketingImg,
  },
];

function SignatureCapabilities() {
  return (
    <section className="bg-[#050507] text-white">
      <div className="container-prose pt-24 pb-12 md:pt-32">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
          Our Capabilities
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
          Six disciplines. One luxury standard.
        </h2>
      </div>

      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {SERVICES_SHOWCASE.map((svc, idx) => (
          <ServiceBand key={svc.num} svc={svc} reverse={idx % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function ServiceBand({ svc, reverse }) {
  return (
    <div className="container-prose py-16 md:py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-center"
      >
        {/* Dramatic Glossy Metal/Glass Visual */}
        <motion.div
          variants={fadeUp}
          className={cn("lg:col-span-7", reverse && "lg:order-2")}
        >
          <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b10] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_30px_80px_-24px_rgba(0,0,0,0.85)]">
            <img
              src={svc.image}
              alt={svc.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#050507]/50 via-transparent to-white/[0.06]"
              aria-hidden
            />
          </div>
        </motion.div>

        {/* Clean High-Contrast Copy */}
        <motion.div
          variants={fadeUp}
          className={cn("lg:col-span-5", reverse && "lg:order-1")}
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
            <span className="text-[#9187F2]">{svc.num}</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-white/55">{svc.eyebrow}</span>
          </div>
          <h3 className="mt-5 font-display text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
            {svc.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-[#a8abb8]">{svc.desc}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {svc.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            to="/services"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-[#9187F2]"
          >
            View service details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* -------------------- 3. Real Client Builds -------------------- */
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
    desc: "Royal Indian family restaurant website featuring menu discovery, gallery, reviews, and direct table reservations.",
    url: "https://namastedarbar.vercel.app/",
    image: namasteDarbarImg,
  },
  {
    name: "RM Construction",
    category: "Construction · Real Client Project",
    desc: "Modern construction company showcase built around trust, services, project portfolio, and instant quote enquiries.",
    url: "https://rm-construction-sigma.vercel.app/",
    image: rmConstructionImg,
  },
  {
    name: "JEVORA",
    category: "E-Commerce · Real Client Project",
    desc: "Multi-category e-commerce platform with smart search, wishlist, cart, order tracking, and COD/secure checkout flows.",
    url: "https://jevora.vercel.app/",
    image: jevoraImg,
  },
];

function SelectedClientWork() {
  return (
    <section className="relative bg-[#08080c] py-24 text-white md:py-32">
      <div className="container-prose">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
              Portfolio
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Selected client work.
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition hover:text-[#9187F2]"
          >
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-14 grid gap-7 md:grid-cols-2"
        >
          {CLIENT_WORK.map((project) => (
            <motion.article key={project.name} variants={fadeUp}>
              <SpotlightCard className="group h-full border-white/10 bg-[#0d0d14] p-4 md:p-5">
                <BrowserFrame
                  src={project.image}
                  alt={`${project.name} live website preview`}
                  url={project.url}
                  label={project.name}
                  className="border-white/10 bg-[#09090e]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="px-1 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9187F2]">
                    {project.category}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {project.name}
                    </h3>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-white/80 transition hover:text-[#9187F2]"
                    >
                      Live <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#a8abb8]">{project.desc}</p>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- 4. Trust Pillars -------------------- */
function TrustPillars() {
  const items = [
    {
      icon: Landmark,
      title: "MSME Registered",
      desc: "Officially registered under India's MSME framework.",
      watermark: true,
    },
    {
      icon: ShieldCheck,
      title: "Security-First Builds",
      desc: "Auth hygiene, input validation, and hardened API defaults.",
    },
    {
      icon: Lock,
      title: "100% Ownership",
      desc: "Domain, hosting, and collected data remain under your name.",
    },
    {
      icon: Cpu,
      title: "Modern Architecture",
      desc: "Clean React, Node.js, Express, MongoDB, and Tailwind CSS.",
    },
  ];
  return (
    <section
      id="why-choose-us"
      className="border-y border-white/[0.08] bg-[#050507] py-20 text-white scroll-mt-24"
    >
      <div className="container-prose grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.title}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              {it.watermark && (
                <img
                  src={msmeLogo}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-16 w-16 select-none object-contain opacity-30"
                />
              )}
              <Icon className="h-5 w-5 text-[#9187F2]" />
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{it.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#a8abb8]">{it.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* -------------------- 5. Founder Feature -------------------- */
function FounderFeature() {
  return (
    <section className="bg-[#08080c] py-24 text-white md:py-28">
      <div className="container-prose grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <div className="mx-auto aspect-[4/5] max-w-[290px] overflow-hidden rounded-3xl border border-white/15 bg-[#0e0e15] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_25px_70px_-20px_rgba(0,0,0,0.9)] lg:mx-0">
            <img
              src={founderImg}
              alt="Jeet Ahirwar — Founder of GhostCode Dynamics"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9187F2]">
            Leadership
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Direct collaboration. Zero noise.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#a8abb8] sm:text-lg">
            I&apos;m <span className="font-medium text-white">Jeet Ahirwar</span> — MCA (Cyber
            Security) graduate and MERN stack developer. Every project is personally architected,
            reviewed, and shipped with transparent milestones.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink
              to="/founder"
              variant="secondary"
              className="border-white/20 bg-white/5 text-white hover:border-[#9187F2]/60 hover:bg-white/10"
            >
              Founder Profile
            </CtaLink>
            <CtaLink
              to="/about"
              variant="ghost"
              className="text-white/75 hover:text-[#9187F2]"
            >
              About GhostCode
            </CtaLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- 6. Dramatic Luxury Closing CTA -------------------- */
function LuxuryClosingCta() {
  return (
    <section className="relative overflow-hidden bg-[#050507] py-28 text-center text-white md:py-36">
      <img
        src={ctaBgV2}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 select-none"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-[#050507]"
        aria-hidden
      />
      <div className="container-prose relative z-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#9187F2]">
          Where Intelligence Meets Innovation.
        </p>
        <h2 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl md:text-6xl">
          Let&apos;s build something unforgettable.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#c9cbd6]">
          Share your vision — get a clear scope, realistic timeline, and transparent quotation.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <CtaLink
            to="/contact"
            variant="primary"
            className="bg-white px-7 py-3.5 text-[#08080A] hover:bg-[#ececf2]"
          >
            Start a Project
          </CtaLink>
          {WHATSAPP_URL && (
            <CtaLink
              href={WHATSAPP_URL}
              external
              variant="secondary"
              icon={false}
              className="border-white/25 bg-white/5 px-7 py-3.5 text-white backdrop-blur hover:border-[#9187F2]/60 hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-[#9187F2]" />
              WhatsApp Us
            </CtaLink>
          )}
        </div>
      </div>
    </section>
  );
}
