import { Link } from "react-router";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  MessageCircle,
  ShieldCheck,
  Lock,
  Cpu,
  Landmark,
} from "lucide-react";
import { CtaLink } from "../components/CtaButton";
import { fadeUp, stagger } from "../utils/motion";
import { cn } from "../utils/cn";
import { Seo } from "../components/Seo";
import { SITE, webPageSchema, breadcrumbSchema, servicesSchema } from "../lib/seo";
import { WHATSAPP_URL } from "../lib/site";
import heroBgV2 from "../assets/brand/hero-bg-v2.jpg";
import heroBgLight from "../assets/brand/hero-bg-light.jpg";
import ctaBgV2 from "../assets/brand/cta-bg-v2.jpg";
import ctaBgLight from "../assets/brand/cta-bg-light.jpg";
import founderImg from "../assets/founder.webp";
import msmeLogo from "../assets/msme-logo.webp";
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
      <TechMarquee />
      <SignatureCapabilities />
      <TrustPillars />
      <FounderFeature />
      <LuxuryClosingCta />
    </>
  );
}

/* -------------------- 1. Full-Bleed Dual-Theme Luxury Hero -------------------- */
function LuxuryHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-white text-[#08080a] dark:bg-[#050507] dark:text-white"
    >
      {/* Light Mode: brushed titanium & frosted pearl glass (full clarity) */}
      <motion.img
        src={heroBgLight}
        alt=""
        aria-hidden="true"
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none block dark:hidden absolute inset-0 h-full w-full object-cover opacity-100 select-none"
      />
      {/* Dark Mode: dramatic obsidian smoked-glass (full clarity) */}
      <motion.img
        src={heroBgV2}
        alt=""
        aria-hidden="true"
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none hidden dark:block absolute inset-0 h-full w-full object-cover opacity-100 select-none"
      />

      {/* Light scrims so BOTH Dark & Light graphics stay bold and clearly visible */}
      <div
        className="pointer-events-none block dark:hidden absolute inset-0 bg-gradient-to-r from-white/55 via-white/15 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none block dark:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-r from-[#050507]/62 via-[#050507]/20 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none hidden dark:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050507] to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        aria-hidden
      />

      <motion.div style={{ y: textY }} className="container-prose relative z-10 py-32 md:py-40">
        <motion.div initial="hidden" animate="show" variants={stagger} className="max-w-4xl">
          <motion.p
            variants={fadeUp}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary"
          >
            Where Intelligence Meets Innovation.
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.035em] text-[#08080a] dark:text-white sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Built for the
            <span className="block text-[#08080a]/55 dark:text-white/60">next era of</span>
            <span className="block bg-gradient-to-r from-[#08080a] via-[#5b4fd6] to-[#9187F2] dark:from-white dark:via-[#d6d2fb] dark:to-[#9187F2] bg-clip-text text-transparent">
              digital power.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-2xl text-base leading-relaxed text-[#30343b] dark:text-[#c9cbd6] sm:text-lg md:text-xl"
          >
            Custom software, web &amp; mobile platforms, AI automation, and security-conscious
            engineering — crafted with luxury precision for ambitious businesses.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <CtaLink
              to="/contact"
              variant="primary"
              className="bg-[#08080a] px-7 py-3.5 text-white hover:opacity-90 dark:bg-white dark:text-[#08080a]"
            >
              Start a Project
            </CtaLink>
            <CtaLink
              to="/portfolio"
              variant="secondary"
              className="border-black/15 bg-white/75 px-7 py-3.5 text-[#08080a] backdrop-blur hover:border-primary/60 dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Explore Client Work
            </CtaLink>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* -------------------- 2. Quiet Tech Marquee Band -------------------- */
const MARQUEE_ITEMS = [
  "React & Next.js",
  "Node.js & Express",
  "MongoDB",
  "React Native",
  "AI & Automation",
  "Cybersecurity",
  "REST APIs",
  "Technical SEO",
  "Cloud Deployment",
  "Custom Software",
];

function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="relative overflow-hidden border-y border-border bg-surface/60 py-4 dark:bg-[#08080c]"
      aria-label="Core technologies and capabilities"
    >
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground"
          >
            <span>{item}</span>
            <span className="h-1 w-1 rounded-full bg-primary/70" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------- 3. Full-Width Cinematic Service Showcases -------------------- */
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
    <section className="bg-background text-foreground dark:bg-[#050507] dark:text-white">
      <div className="container-prose pt-24 pb-12 md:pt-32">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
          Our Capabilities
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-5xl md:text-6xl">
          Six disciplines. One luxury standard.
        </h2>
      </div>

      <div className="divide-y divide-border border-y border-border dark:divide-white/[0.08] dark:border-white/[0.08]">
        {SERVICES_SHOWCASE.map((svc, idx) => (
          <ServiceBand key={svc.num} svc={svc} reverse={idx % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

function ServiceBand({ svc, reverse }) {
  const bandRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={bandRef} className="container-prose py-16 md:py-24">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="grid gap-10 lg:grid-cols-12 lg:gap-14 items-center"
      >
        <motion.div
          variants={fadeUp}
          className={cn("lg:col-span-7", reverse && "lg:order-2")}
        >
          <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-border bg-[#0b0b10] shadow-elevated dark:border-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_30px_80px_-24px_rgba(0,0,0,0.85)]">
            <motion.img
              src={svc.image}
              alt={svc.title}
              loading="lazy"
              style={{ y: imgY, scale: 1.08 }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#050507]/35 via-transparent to-white/[0.06]"
              aria-hidden
            />
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className={cn("lg:col-span-5", reverse && "lg:order-1")}
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em]">
            <span className="text-primary">{svc.num}</span>
            <span className="h-px w-8 bg-border dark:bg-white/20" />
            <span className="text-muted-foreground">{svc.eyebrow}</span>
          </div>
          <h3 className="mt-5 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground dark:text-white sm:text-4xl">
            {svc.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground dark:text-[#a8abb8]">
            {svc.desc}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {svc.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground/80 dark:border-white/15 dark:bg-white/[0.04] dark:text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>
          <Link
            to="/services"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground transition hover:text-primary dark:text-white dark:hover:text-[#9187F2]"
          >
            View service details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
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
      className="border-y border-border bg-surface/40 py-20 text-foreground dark:border-white/[0.08] dark:bg-[#050507] dark:text-white scroll-mt-24"
    >
      <div className="container-prose grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.title}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 dark:border-white/10 dark:bg-[#0b0b10] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              {it.watermark && (
                <img
                  src={msmeLogo}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-16 w-16 select-none object-contain opacity-25"
                />
              )}
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground dark:text-white">
                {it.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground dark:text-[#a8abb8]">
                {it.desc}
              </p>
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
    <section className="bg-background py-24 text-foreground dark:bg-[#08080c] dark:text-white md:py-28">
      <div className="container-prose grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <div className="mx-auto aspect-[4/5] max-w-[290px] overflow-hidden rounded-3xl border border-border bg-card shadow-elevated dark:border-white/15 dark:bg-[#0e0e15] lg:mx-0">
            <img
              src={founderImg}
              alt="Jeet Ahirwar — Founder of GhostCode Dynamics"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-primary">
            Leadership
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-foreground dark:text-white sm:text-5xl">
            Direct collaboration. Zero noise.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground dark:text-[#a8abb8] sm:text-lg">
            I&apos;m <span className="font-medium text-foreground dark:text-white">Jeet Ahirwar</span> — MCA (Cyber
            Security) graduate and MERN stack developer. Every project is personally architected,
            reviewed, and shipped with transparent milestones.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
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

/* -------------------- 6. Dual-Theme Luxury Closing CTA -------------------- */
function LuxuryClosingCta() {
  return (
    <section className="relative overflow-hidden bg-white py-28 text-center text-[#08080a] dark:bg-[#050507] dark:text-white md:py-36">
      {/* Light Mode: silky pearl waves (full clarity) */}
      <img
        src={ctaBgLight}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none block dark:hidden absolute inset-0 h-full w-full object-cover opacity-100 select-none"
      />
      {/* Dark Mode: obsidian waves (full clarity) */}
      <img
        src={ctaBgV2}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none hidden dark:block absolute inset-0 h-full w-full object-cover opacity-90 select-none"
      />
      <div
        className="pointer-events-none block dark:hidden absolute inset-0 bg-gradient-to-t from-white/75 via-white/10 to-white/40"
        aria-hidden
      />
      <div
        className="pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-t from-[#050507]/80 via-[#050507]/22 to-[#050507]/60"
        aria-hidden
      />

      <div className="container-prose relative z-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
          Where Intelligence Meets Innovation.
        </p>
        <h2 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-semibold tracking-[-0.035em] text-[#08080a] dark:text-white sm:text-5xl md:text-6xl">
          Let&apos;s build something unforgettable.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#30343b] dark:text-[#c9cbd6]">
          Share your vision — get a clear scope, realistic timeline, and transparent quotation.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <CtaLink
            to="/contact"
            variant="primary"
            className="bg-[#08080a] px-7 py-3.5 text-white hover:opacity-90 dark:bg-white dark:text-[#08080a]"
          >
            Start a Project
          </CtaLink>
          {WHATSAPP_URL && (
            <CtaLink
              href={WHATSAPP_URL}
              external
              variant="secondary"
              icon={false}
              className="border-black/15 bg-white/80 px-7 py-3.5 text-[#08080a] backdrop-blur hover:border-primary/60 dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              WhatsApp Us
            </CtaLink>
          )}
        </div>
      </div>
    </section>
  );
}
