import { useEffect } from "react";
import { useLocation } from "react-router";
import {
  Globe,
  Layout,
  Rocket,
  AppWindow,
  Smartphone,
  Code2,
  Database,
  ShieldCheck,
  Activity,
  TrendingUp,
  Search,
  GraduationCap,
  FileCode,
  Compass,
} from "lucide-react";
import { PageHero, Reveal, SectionHeader } from "../components/Section";
import { CtaLink } from "../components/CtaButton";
import { Seo } from "../components/Seo";
import { webPageSchema, breadcrumbSchema, servicesSchema } from "../lib/seo";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../utils/motion";
import svcWebImg from "../assets/brand/svc-web.webp";
import svcMobileImg from "../assets/brand/svc-mobile.webp";
import svcSoftwareImg from "../assets/brand/svc-software.webp";
import svcSecurityImg from "../assets/brand/svc-security.webp";
import svcMarketingImg from "../assets/brand/svc-marketing.webp";
import svcBpoImg from "../assets/brand/svc-bpo.webp";
import servicesHeroImg from "../assets/brand/hero-bg-v2.webp";

const CAPABILITY_VISUALS = [
  { id: "web", title: "Full Stack Web", tag: "React · Next.js · Node", image: svcWebImg },
  { id: "mobile", title: "Mobile Apps", tag: "React Native · Cross-Platform", image: svcMobileImg },
  { id: "software", title: "Custom Software", tag: "CRM · Billing · Dashboards", image: svcSoftwareImg },
  { id: "security", title: "Cybersecurity", tag: "API Hardening · SIEM · Auth", image: svcSecurityImg },
  { id: "marketing", title: "Digital Marketing", tag: "Brand Setup · Creatives · Social", image: svcMarketingImg },
  { id: "seo", title: "SEO & Growth", tag: "Technical SEO · Local Visibility", image: svcBpoImg },
];

const CORE_ENGINEERING = [
  {
    id: "web",
    icon: <Globe className="h-5 w-5" />,
    title: "Web Development",
    desc: "Fast, responsive corporate websites, portfolios, landing pages, and full-stack MERN applications.",
    benefits: ["SEO-friendly architecture", "Mobile-first craft", "Clean maintainable code"],
    deliverables: ["Responsive pages", "CMS / API ready build", "Production deployment"],
  },
  {
    id: "mobile",
    icon: <Smartphone className="h-5 w-5" />,
    title: "Mobile App Development",
    desc: "Cross-platform Android and mobile applications built with React Native and reliable REST APIs.",
    benefits: ["Single shared codebase", "Fluid native UX", "Real-time API sync"],
    deliverables: ["Android / Expo build", "API integration", "Release-ready handover"],
  },
  {
    id: "software",
    icon: <Code2 className="h-5 w-5" />,
    title: "Custom Software Development",
    desc: "Bespoke admin panels, CRM workflows, recruitment portals, billing tools, and internal dashboards.",
    benefits: ["Tailored to real workflows", "100% client data ownership", "Scalable modular design"],
    deliverables: ["Admin dashboard", "Role-based auth", "Database & export tools"],
  },
  {
    id: "api",
    icon: <Database className="h-5 w-5" />,
    title: "API & Backend Systems",
    desc: "Structured Node.js, Express, MongoDB, and Socket.IO backends engineered for stability and clarity.",
    benefits: ["Clean REST contracts", "Validation & error handling", "Ready for integrations"],
    deliverables: ["Express API server", "MongoDB schema", "Deployment setup"],
  },
];

const SECURITY_AND_GROWTH = [
  {
    id: "security",
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Cybersecurity Solutions",
    desc: "Security-conscious development, hardened APIs, authentication hygiene, and practical awareness.",
    benefits: ["Defense-by-default code", "Auth & input hardening", "Risk-aware workflows"],
    deliverables: ["Security checklist review", "Auth & validation fixes", "Awareness guides"],
  },
  {
    id: "siem",
    icon: <Activity className="h-5 w-5" />,
    title: "SIEM & Threat Labs",
    desc: "Hands-on Splunk detections, phishing email inspection, and incident-response learning projects.",
    benefits: ["Practical detection thinking", "Reusable lab scenarios", "Triage documentation"],
    deliverables: ["Detection rules", "Lab playbooks", "Case write-ups"],
  },
  {
    id: "marketing",
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Digital Marketing",
    desc: "Business profile optimization, starter launch creatives, and structured social presence setup.",
    benefits: ["Cohesive brand identity", "Channel-ready templates", "Clear launch kit"],
    deliverables: ["Profile configuration", "Starter creative pack", "Content roadmap"],
  },
  {
    id: "seo",
    icon: <Search className="h-5 w-5" />,
    title: "SEO & Digital Growth",
    desc: "Technical SEO foundations, metadata, Open Graph cards, XML sitemaps, and Local SEO readiness.",
    benefits: ["Clean search indexing", "Social share previews", "Local discovery basics"],
    deliverables: ["Meta & schema setup", "Sitemap & robots.txt", "Performance audit"],
  },
];

const WEB_FORMATS = [
  {
    icon: <Layout className="h-5 w-5" />,
    title: "Portfolio & Brand Sites",
    desc: "Editorial sites that communicate credibility with restrained motion and sharp typography.",
    benefits: ["Custom design system", "Clear narrative flow", "Fast loading"],
    deliverables: ["Custom UI", "Responsive layouts", "Contact capture"],
  },
  {
    icon: <Rocket className="h-5 w-5" />,
    title: "Launch Landing Pages",
    desc: "Focused conversion pages built for campaigns, product launches, and MVP validation.",
    benefits: ["Above-the-fold clarity", "Direct inquiry CTAs", "Speed-optimized"],
    deliverables: ["Single-page layout", "Form / WhatsApp link", "OG share image"],
  },
  {
    icon: <AppWindow className="h-5 w-5" />,
    title: "E-Commerce & Web Apps",
    desc: "Full-stack storefronts and operational platforms with dashboards, auth, and tracking.",
    benefits: ["Scalable stack", "Clean admin controls", "Documented handover"],
    deliverables: ["Frontend + backend", "Auth & RBAC", "Production build"],
  },
];

const STUDENT = [
  {
    icon: <GraduationCap className="h-5 w-5" />,
    title: "Project Mentorship",
    desc: "1:1 guidance for college, capstone, or side projects — from architecture to deployment.",
    benefits: ["Practical scope", "Code reviews", "GitHub workflow"],
    deliverables: ["Project plan", "Review sessions", "Final walkthrough"],
  },
  {
    icon: <FileCode className="h-5 w-5" />,
    title: "Portfolio Development",
    desc: "Help shaping your portfolio site, resume narrative, and engineering case studies.",
    benefits: ["Clear presentation", "Stronger write-ups", "Recruiter-ready"],
    deliverables: ["Portfolio layout", "Case-study drafts", "Resume polish"],
  },
  {
    icon: <Compass className="h-5 w-5" />,
    title: "Career Direction",
    desc: "Honest roadmap guidance on roles, skills, and practical learning — zero false guarantees.",
    benefits: ["Prioritized learning", "Project-led growth", "Interview tips"],
    deliverables: ["1:1 session", "Custom roadmap", "Resource list"],
  },
];

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.replace("#", ""));
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [hash]);

  const title = "Services - GhostCode Dynamics";
  const description =
    "Web development, mobile apps, custom software, cybersecurity solutions, digital marketing, and technical SEO from GhostCode Dynamics.";

  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/services"
        schemas={[
          webPageSchema(title, description, "/services"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          servicesSchema(),
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="Solutions that actually ship."
        description="End-to-end digital engineering, security-conscious builds, and practical growth foundations — tailored for ambitious businesses."
      >
        <div className="flex flex-wrap gap-3">
          <CtaLink to="/contact" variant="primary">
            Start a conversation
          </CtaLink>
          <CtaLink to="/portfolio" variant="secondary">
            See past work
          </CtaLink>
        </div>
      </PageHero>

      <section className="container-prose pt-8 pb-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-elevated dark:border-white/[0.1] dark:bg-[#0b0b0f]">
            {/* Full-bleed background artwork on the card surface (exact same geometry in Light & Dark) */}
            <img
              src={servicesHeroImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[78%_80%] opacity-90 invert hue-rotate-180 brightness-[1.06] contrast-[1.04] transition-[filter] duration-500 dark:opacity-100 dark:invert-0 dark:hue-rotate-0 dark:brightness-100 dark:contrast-100"
            />
            {/* Smooth readability fade on the left so typography stays razor-sharp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/85 via-[48%] to-transparent dark:from-[#0b0b0f] dark:via-[#0b0b0f]/82 dark:via-[48%] dark:to-transparent"
            />

            <div className="relative z-10 max-w-xl px-7 py-14 sm:px-10 sm:py-16 md:px-12 md:py-20">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">
                Crafted End-to-End
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl dark:text-white">
                Strategy, design &amp; engineering under one roof.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base dark:text-[#b4b7c5]">
                From initial scoping to secure production deployment, every capability is built
                around practical business outcomes.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6 Capability Photo Cards — rich dark bottom scrim in BOTH Light & Dark modes */}
      <section className="container-prose py-10 md:py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CAPABILITY_VISUALS.map((cap) => (
            <motion.a
              key={cap.title}
              href={`#${cap.id}`}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-[#08080a] shadow-elevated transition-colors hover:border-[#9187F2]/60"
            >
              <img
                src={cap.image}
                alt={cap.title}
                loading="lazy"
                className="h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080a]/92 via-[#08080a]/42 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#b8b0fc]">
                  {cap.tag}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">
                  {cap.title}
                </h3>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </section>

      <ServiceGroup
        sectionId="core-engineering"
        eyebrow="01 · Engineering"
        title="Software, Web & Mobile Solutions"
        description="Core full-stack capabilities built around reliability, clean architecture, and long-term maintainability."
        services={CORE_ENGINEERING}
      />

      <ServiceGroup
        sectionId="security-growth"
        eyebrow="02 · Security & Digital Growth"
        title="Cybersecurity, Marketing & SEO"
        description="Security-conscious development practices paired with clear digital positioning and technical visibility."
        services={SECURITY_AND_GROWTH}
      />

      <ServiceGroup
        sectionId="web-formats"
        eyebrow="03 · Formats"
        title="Web Experiences We Ship"
        description="From focused launch pages to full-stack storefronts and operational platforms."
        services={WEB_FORMATS}
      />

      <ServiceGroup
        sectionId="mentorship"
        eyebrow="04 · Community"
        title="Student Mentorship & Learning"
        description="Honest, project-led guidance alongside our commercial engineering work."
        services={STUDENT}
      />

      <section className="container-prose pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 text-center shadow-elevated md:p-14">
            <div className="absolute inset-0 bg-aurora opacity-60" aria-hidden />
            <div className="relative">
              <h2 className="text-gradient font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Not sure which fits?
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
                Send a short note about your project or goal — we&apos;ll suggest the best path
                forward.
              </p>
              <div className="mt-6">
                <CtaLink to="/contact" variant="primary">
                  Get in touch
                </CtaLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function ServiceGroup({ sectionId, eyebrow, title, description, services }) {
  return (
    <section
      id={sectionId}
      className="container-prose scroll-mt-24 border-b border-border/60 py-16 last:border-b-0 md:py-24"
    >
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger}
        className="mt-12 grid gap-5 md:grid-cols-2"
      >
        {services.map((s) => (
          <motion.article
            key={s.title}
            id={s.id}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="group relative scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 md:p-8"
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-elevated text-primary ring-1 ring-border">
              {s.icon}
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <DetailList label="Benefits" items={s.benefits} />
              <DetailList label="Deliverables" items={s.deliverables} />
            </div>

            <div className="mt-6">
              <CtaLink to="/contact" variant="ghost" className="px-0">
                Discuss this
              </CtaLink>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

function DetailList({ label, items }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{label}</p>
      <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
