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
import heroSphere from "../assets/brand/hero-sphere.jpg";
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

/* -------------------- 1. Centered Sculptural 3D Glass Hero -------------------- */
function LuxuryHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const sphereY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const sphereRotate = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const wordX = useTransform(scrollYProgress, [0, 1], [0, -36]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[96vh] flex-col justify-between overflow-hidden bg-[#06040d] text-white pt-28 pb-14 md:pt-32 md:pb-16"
    >
      {/* Rich radial obsidian-violet ambient lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 48%, rgba(124,92,255,0.28) 0%, rgba(145,135,242,0.12) 38%, rgba(6,4,13,0) 72%), radial-gradient(45% 45% at 15% 40%, rgba(107,78,255,0.24) 0%, transparent 70%), radial-gradient(40% 45% at 88% 30%, rgba(145,135,242,0.18) 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9187F2]/55 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050507] to-transparent"
        aria-hidden
      />

      {/* Top row: subtle pill left + sleek hairline callouts right */}
      <div className="container-prose relative z-20 flex flex-wrap items-start justify-between gap-6 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#9187F2]/35 bg-white/[0.05] px-4 py-1.5 text-[11px] font-medium tracking-wide text-[#dcd8ff] backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#9187F2]" />
          Where Intelligence Meets Innovation.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="hidden sm:flex flex-col gap-3 text-right"
        >
          <Link
            to="/services"
            className="group flex items-center justify-end gap-3 border-b border-white/15 pb-2 text-xs text-white/80 transition hover:border-[#9187F2]/60 hover:text-white"
          >
            <span>Security-First Engineering</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#9187F2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/founder"
            className="group flex items-center justify-end gap-3 border-b border-white/15 pb-2 text-xs text-white/80 transition hover:border-[#9187F2]/60 hover:text-white"
          >
            <span>Direct Founder Delivery</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#9187F2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>

      {/* Center stage: GIANT watermark typography behind floating 3D liquid-glass sphere */}
      <div className="relative flex flex-1 items-center justify-center py-6 md:py-0">
        <motion.div
          aria-hidden="true"
          style={{ x: wordX }}
          className="pointer-events-none select-none absolute inset-x-0 flex items-center justify-center overflow-hidden"
        >
          <span className="whitespace-nowrap font-display text-[17vw] sm:text-[14.5vw] lg:text-[12.2vw] font-semibold uppercase leading-none tracking-[0.04em] bg-gradient-to-b from-white/35 via-white/15 to-transparent bg-clip-text text-transparent">
            INTELLIGENT
          </span>
        </motion.div>

        {/* Centered floating iridescent 3D sculpture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: sphereY, rotate: sphereRotate }}
          className="relative z-10 w-[290px] sm:w-[390px] md:w-[460px] lg:w-[500px] aspect-square"
        >
          <div
            className="pointer-events-none absolute inset-10 rounded-full bg-[#7c5cff]/35 blur-[70px]"
            aria-hidden
          />
          <motion.img
            src={heroSphere}
            alt="GhostCode Dynamics sculptural liquid-glass 3D sphere"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-full w-full object-contain mix-blend-screen select-none"
            style={{
              maskImage: "radial-gradient(circle at center, black 58%, transparent 74%)",
              WebkitMaskImage: "radial-gradient(circle at center, black 58%, transparent 74%)",
            }}
            fetchPriority="high"
          />
        </motion.div>
      </div>

      {/* Bottom editorial bar: headline left + summary & purple CTA right */}
      <div className="container-prose relative z-20 grid gap-8 md:grid-cols-12 md:items-end">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="md:col-span-6"
        >
          <h1 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.85rem]">
            Engineering Digital
            <span className="block text-[#9187F2]">Power &amp; AI.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="flex flex-col items-start gap-5 md:col-span-6 md:items-end md:text-right"
        >
          <p className="max-w-md text-sm leading-relaxed text-[#c9cbd6] sm:text-base">
            Custom software, web &amp; mobile platforms, AI automation, and cybersecurity-focused
            systems built for businesses across India.
          </p>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <CtaLink
              to="/contact"
              variant="primary"
              className="bg-gradient-to-r from-[#7c5cff] to-[#9187F2] px-7 py-3 text-white shadow-[0_12px_36px_-10px_rgba(145,135,242,0.75)] hover:opacity-95"
            >
              Start a Project
            </CtaLink>
            <CtaLink
              to="/portfolio"
              variant="secondary"
              className="border-white/20 bg-white/[0.06] px-6 py-3 text-white backdrop-blur hover:border-[#9187F2]/60 hover:bg-white/10"
            >
              View Work
            </CtaLink>
          </div>
        </motion.div>
      </div>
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
