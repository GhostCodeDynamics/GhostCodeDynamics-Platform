import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero, Reveal } from "../components/Section";
import { fadeUp, stagger } from "../utils/motion";
import { Seo } from "../components/Seo";
import { webPageSchema, breadcrumbSchema } from "../lib/seo";
import { apiClient } from "../services/apiClient";
import { projectImageSrc } from "../utils/cloudinary";
import { BrowserFrame } from "../components/BrowserFrame";
import { SpotlightCard } from "../components/SpotlightCard";
import shushrutamImg from "../assets/brand/shushrutamved-care.webp";
import namasteDarbarImg from "../assets/brand/namaste-darbar.webp";
import rmConstructionImg from "../assets/brand/rm-construction.webp";
import jevoraImg from "../assets/brand/jevora.webp";
import projOpportunityXImg from "../assets/brand/proj-opportunityx.webp";
import projChatImg from "../assets/brand/proj-chat.webp";
import projJevionImg from "../assets/brand/proj-jevion.webp";
import projPhishGhostImg from "../assets/brand/proj-phishghost.webp";

const INTERNAL_INITIATIVES = [
  {
    name: "OpportunityX — Job Portal",
    category: "Recruitment Platform",
    status: "In Development",
    summary:
      "Career and recruitment portal initiative exploring structured listings, candidate registration, and pipeline workflows.",
    image: projOpportunityXImg,
  },
  {
    name: "Real-Time Chat Application",
    category: "Communication Software",
    status: "Internal Project",
    summary:
      "Web messaging platform exploring Socket.IO real-time events, presence states, and responsive conversation UI.",
    image: projChatImg,
  },
  {
    name: "Jevion — Voice AI Model",
    category: "Artificial Intelligence",
    status: "R&D Prototype",
    summary:
      "Research and experimentation initiative focused on custom voice AI workflows and conversational interfaces.",
    image: projJevionImg,
  },
  {
    name: "PhishGhostAI",
    category: "Cybersecurity",
    status: "Internal Project",
    summary:
      "Phishing email awareness and detection concept designed to support safer inbox inspection and threat literacy.",
    image: projPhishGhostImg,
  },
];

const CLIENT_SHOWCASE = [
  {
    name: "ShushrutamVed Care",
    category: "Real Client Project · Healthcare",
    summary:
      "Modern digital presence designed for patient trust, clear service discovery, and mobile-first accessibility.",
    tech: ["React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://shushrutam-ved.vercel.app/",
    image: shushrutamImg,
  },
  {
    name: "Namaste Darbar",
    category: "Real Client Project · Hospitality",
    summary:
      "Royal Indian family restaurant platform with menu discovery, reviews, gallery, and direct table reservations.",
    tech: ["React", "Responsive UI", "SEO"],
    liveUrl: "https://namastedarbar.vercel.app/",
    image: namasteDarbarImg,
  },
  {
    name: "RM Construction",
    category: "Real Client Project · Construction",
    summary:
      "Corporate construction website highlighting services, project portfolio, dark/light themes, and instant quote enquiries.",
    tech: ["React", "UI/UX", "Mobile-First"],
    liveUrl: "https://rm-construction-sigma.vercel.app/",
    image: rmConstructionImg,
  },
  {
    name: "JEVORA",
    category: "Real Client Project · E-Commerce",
    summary:
      "Full e-commerce storefront with curated categories, search, wishlist, cart, order tracking, and COD/secure payments.",
    tech: ["Full Stack", "E-Commerce", "REST API"],
    liveUrl: "https://jevora.vercel.app/",
    image: jevoraImg,
  },
];

export default function Portfolio() {
  const { hash } = useLocation();
  const title = "Portfolio - GhostCode Dynamics";
  const description =
    "Selected GhostCode Dynamics projects across MERN web applications and cybersecurity labs, built end-to-end and documented.";
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.replace("#", ""));
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  }, [hash]);

  function loadProjects() {
    setStatus("loading");
    apiClient
      .get("/projects")
      .then((res) => {
        setProjects(Array.isArray(res.data) ? res.data : []);
        setStatus("ready");
      })
      .catch(() => {
        setStatus("error");
      });
  }

  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .get("/projects", { signal: controller.signal })
      .then((res) => {
        setProjects(Array.isArray(res.data) ? res.data : []);
        setStatus("ready");
      })
      .catch((err) => {
        if (err && err.name === "AbortError") return;
        setStatus("error");
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/portfolio"
        schemas={[
          webPageSchema(title, description, "/portfolio"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Portfolio"
        title="Work that ships."
        description="A growing collection of real projects across full-stack development and cybersecurity. Code-first, polished, documented."
      />

      <section className="container-prose pt-12 pb-8 md:pt-16">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                Selected Client Work
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Trusted Client Projects &amp; Digital Solutions
              </h2>
            </div>
            <span className="rounded-full border border-primary/25 bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">
              4 Real Client Projects
            </span>
          </div>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CLIENT_SHOWCASE.map((c) => (
            <motion.article key={c.name} variants={fadeUp}>
              <SpotlightCard className="group flex h-full flex-col p-3.5 shadow-elevated">
                <BrowserFrame
                  src={c.image}
                  alt={`${c.name} live website preview`}
                  url={c.liveUrl}
                  label={c.name}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col pt-3.5 px-0.5">
                  <p className="font-mono text-[9.5px] uppercase tracking-widest text-primary">
                    {c.category.replace("Real Client Project · ", "")}
                  </p>
                  <h3 className="mt-1 font-display text-base font-semibold text-foreground">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                    {c.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {c.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-2 py-0.5 text-[9.5px] font-mono text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {c.liveUrl && (
                    <div className="mt-auto pt-3">
                      <a
                        href={c.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" /> Visit Live
                      </a>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section id="initiatives" className="container-prose scroll-mt-24 pt-12 pb-6 md:pt-16">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
                Internal Software &amp; R&amp;D
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Product Initiatives &amp; Engineering Labs
              </h2>
            </div>
            <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Company Initiatives
            </span>
          </div>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {INTERNAL_INITIATIVES.map((item) => (
            <motion.article
              key={item.name}
              variants={fadeUp}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-elevated"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0b0b12]">
                <img
                  src={item.image}
                  alt={`${item.name} conceptual visual`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-[#9187F2]/30 bg-[#9187F2]/10 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-[#9187F2]">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="container-prose pt-10 pb-24 md:pt-14">
        <Reveal className="mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Engineering Labs &amp; CMS Archive
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
            Additional Builds &amp; Initiatives
          </h2>
        </Reveal>
        {status === "loading" && (
          <div
            className="flex min-h-48 items-center justify-center"
            role="status"
            aria-live="polite"
          >
            <div
              className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-primary"
              aria-label="Loading projects"
            />
          </div>
        )}

        {status === "error" && (
          <div className="rounded-3xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            <p>We couldn't load the portfolio right now.</p>
            <button
              type="button"
              onClick={loadProjects}
              className="mt-4 text-primary hover:underline"
            >
              Try again
            </button>
          </div>
        )}

        {status === "ready" && projects.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            <p>Projects are being prepared — check back soon.</p>
          </div>
        )}

        {status === "ready" && projects.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid gap-6 lg:grid-cols-2"
          >
            {projects.map((p, i) => (
              <motion.article
                key={p.slug || p.name}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-8 transition-colors hover:border-primary/40 shadow-elevated"
              >
                <div
                  className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-hidden
                />

                <div className="relative -mx-6 md:-mx-8 -mt-6 md:-mt-8 mb-6 h-44 overflow-hidden rounded-t-3xl border-b border-border bg-aurora">
                  <ProjectCover image={p.image} name={p.name} index={i} />
                </div>

                <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  {p.category}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
                  {p.name}
                </h2>

                <div className="mt-5 space-y-4 text-sm leading-relaxed">
                  <Block label="Problem" text={p.problem} />
                  <Block label="Solution" text={p.solution} />
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {(p.tech || []).map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-2 py-0.5 text-[10px] font-mono text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {p.repoUrl ? (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40"
                    >
                      <Github className="h-3.5 w-3.5" /> Code
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
                      <Github className="h-3.5 w-3.5" /> Code — coming soon
                    </span>
                  )}
                  {p.liveUrl ? (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live link
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
                      <ExternalLink className="h-3.5 w-3.5" /> Live link — coming soon
                    </span>
                  )}
                  <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}

        <Reveal className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            More projects in progress. Want to collaborate or commission something custom?
          </p>
          <a
            href="mailto:ghostcodedynamics@gmail.com"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
          >
            ghostcodedynamics@gmail.com <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </section>
    </>
  );
}

function Block({ label, text }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-foreground/90">{text}</p>
    </div>
  );
}

function ProjectCover({ image, name, index }) {
  const [failed, setFailed] = useState(false);
  if (!image || failed) {
    return (
      <>
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/40">
            Screenshot · #{String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </>
    );
  }
  return (
    <img
      src={projectImageSrc(image)}
      alt={name ? `${name} project preview` : "Project preview"}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}
