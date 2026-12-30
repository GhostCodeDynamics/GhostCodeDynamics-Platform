import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import {
  ArrowUpRight,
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
import { EditorialCtaBand, PageHero, Reveal, SectionHeader } from "../components/Section";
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
import servicesHeroImg from "../assets/brand/hero-bg-light.webp";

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
        <div className="flex flex-wrap gap-3.5">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#9187F2] px-7 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_28px_rgba(145,135,242,0.3)] transition hover:bg-[#a39af6]"
          >
            Start a Conversation
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#08080A]/50 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:border-[#9187F2]/70 hover:bg-white/[0.08]"
          >
            See Past Work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </PageHero>

      {/* LIGHT BAND — Surface Showcase + 6 Capability Photo Cards */}
      <section className="bg-[#f4f4fa] py-16 text-[#08080A] sm:py-20 lg:py-24">
        <div className="container-prose space-y-10">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white bg-white shadow-[0_12px_40px_rgba(18,16,38,0.08)]">
              <img
                src={servicesHeroImg}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/75 via-[44%] to-transparent"
              />
              <div className="relative z-10 max-w-xl px-7 py-14 sm:px-10 sm:py-16 md:px-12">
                <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6658db]">
                  <span className="h-px w-6 bg-[#6658db]" />
                  Crafted End-to-End
                </p>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#08080A] sm:text-3xl md:text-4xl">
                  Strategy, design &amp; engineering under one roof.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4f545f] sm:text-base">
                  From initial scoping to secure production deployment, every capability is built
                  around practical business outcomes.
                </p>
              </div>
            </div>
          </Reveal>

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
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-white bg-[#08080a] shadow-[0_10px_30px_rgba(18,16,38,0.12)] transition-colors hover:border-[#9187F2]/60"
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
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#b8b0fc]">
                      {cap.tag}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {cap.title}
                    </h3>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition group-hover:border-[#9187F2] group-hover:bg-[#9187F2] group-hover:text-[#08080A]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      <ServiceGroup
        sectionId="core-engineering"
        tone="dark"
        eyebrow="01 · Engineering"
        title="Software, Web & Mobile Solutions"
        description="Core full-stack capabilities built around reliability, clean architecture, and long-term maintainability."
        services={CORE_ENGINEERING}
      />

      <ServiceGroup
        sectionId="security-growth"
        tone="light"
        eyebrow="02 · Security & Digital Growth"
        title="Cybersecurity, Marketing & SEO"
        description="Security-conscious development practices paired with clear digital positioning and technical visibility."
        services={SECURITY_AND_GROWTH}
      />

      <ServiceGroup
        sectionId="web-formats"
        tone="dark"
        eyebrow="03 · Formats"
        title="Web Experiences We Ship"
        description="From focused launch pages to full-stack storefronts and operational platforms."
        services={WEB_FORMATS}
      />

      <ServiceGroup
        sectionId="mentorship"
        tone="light"
        eyebrow="04 · Community"
        title="Student Mentorship & Learning"
        description="Honest, project-led guidance alongside our commercial engineering work."
        services={STUDENT}
      />

      <EditorialCtaBand
        title="Not Sure Which Service Fits?"
        description="Send a short note about your project or goal — we'll suggest the cleanest path forward."
        primaryLabel="Get in Touch"
      />
    </>
  );
}

function ServiceGroup({ sectionId, tone = "light", eyebrow, title, description, services }) {
  const isDark = tone === "dark";
  return (
    <section
      id={sectionId}
      className={
        isDark
          ? "scroll-mt-20 bg-[#08080A] py-20 text-white sm:py-24"
          : "scroll-mt-20 bg-[#f4f4fa] py-20 text-[#08080A] sm:py-24"
      }
    >
      <div className="container-prose">
        <SectionHeader tone={tone} eyebrow={eyebrow} title={title} description={description} />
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
              className={
                isDark
                  ? "group relative scroll-mt-28 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111118] p-6 transition-colors hover:border-[#9187F2]/50 md:p-8"
                  : "group relative scroll-mt-28 overflow-hidden rounded-2xl border border-white bg-white p-6 shadow-[0_6px_26px_rgba(18,16,38,0.05)] transition-all hover:border-[#9187F2]/45 hover:shadow-[0_14px_34px_rgba(145,135,242,0.15)] md:p-8"
              }
            >
              <div
                className={
                  isDark
                    ? "inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#9187F2]/18 text-[#c9c3ff] transition-colors group-hover:bg-[#9187F2] group-hover:text-[#08080A]"
                    : "inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#e8e5fc] text-[#181822] transition-colors group-hover:bg-[#9187F2] group-hover:text-white"
                }
              >
                {s.icon}
              </div>
              <h3
                className={
                  isDark
                    ? "mt-5 font-display text-xl font-semibold text-white"
                    : "mt-5 font-display text-xl font-semibold text-[#08080A]"
                }
              >
                {s.title}
              </h3>
              <p
                className={
                  isDark
                    ? "mt-2 text-sm leading-relaxed text-[#b4b7c5]"
                    : "mt-2 text-sm leading-relaxed text-[#4f545f]"
                }
              >
                {s.desc}
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <DetailList label="Benefits" items={s.benefits} isDark={isDark} />
                <DetailList label="Deliverables" items={s.deliverables} isDark={isDark} />
              </div>

              <div
                className={
                  isDark
                    ? "mt-6 border-t border-white/[0.08] pt-5"
                    : "mt-6 border-t border-[#ececf4] pt-5"
                }
              >
                <Link
                  to="/contact"
                  className={
                    isDark
                      ? "inline-flex items-center gap-1.5 text-sm font-medium text-[#b8b0fc] transition hover:text-white"
                      : "inline-flex items-center gap-1.5 text-sm font-medium text-[#08080A] transition hover:text-[#6658db]"
                  }
                >
                  Discuss this
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function DetailList({ label, items, isDark }) {
  return (
    <div>
      <p
        className={
          isDark
            ? "font-mono text-[10px] uppercase tracking-widest text-[#9187F2]"
            : "font-mono text-[10px] uppercase tracking-widest text-[#6658db]"
        }
      >
        {label}
      </p>
      <ul
        className={
          isDark ? "mt-2 space-y-1.5 text-sm text-[#c2c5d2]" : "mt-2 space-y-1.5 text-sm text-[#4f545f]"
        }
      >
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2">
            <span
              className={
                isDark
                  ? "mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9187F2]"
                  : "mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6658db]"
              }
            />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
