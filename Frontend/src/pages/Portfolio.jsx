import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { EditorialCtaBand, PageHero, SectionHeader } from "../components/Section";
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

      {/* LIGHT BAND — Selected Client Work */}
      <section className="bg-[#f4f4fa] py-16 text-[#08080A] sm:py-20 lg:py-24">
        <div className="container-prose">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              tone="light"
              eyebrow="Selected Client Work"
              title="Trusted Client Projects & Digital Solutions"
              description="Live web platforms shipped for real businesses across healthcare, hospitality, construction, and e-commerce."
            />
            <span className="rounded-full border border-[#d6d7e2] bg-white px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#6658db]">
              4 Real Client Projects
            </span>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CLIENT_SHOWCASE.map((c) => (
              <motion.article key={c.name} variants={fadeUp}>
                <SpotlightCard className="group h-full rounded-2xl border border-white bg-white p-3.5 shadow-[0_8px_28px_rgba(18,16,38,0.06)] transition-all hover:border-[#9187F2]/45 hover:shadow-[0_14px_34px_rgba(145,135,242,0.16)]">
                  <div className="flex h-full flex-col">
                    <div className="relative">
                      <BrowserFrame
                        src={c.image}
                        alt={`${c.name} live website preview`}
                        url={c.liveUrl}
                        label={c.name}
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute left-2.5 top-9 inline-flex items-center gap-1 rounded-full bg-[#08080A]/80 px-2 py-0.5 font-mono text-[8.5px] font-medium uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-0.5 pt-3.5">
                      <p className="font-mono text-[9.5px] uppercase tracking-widest text-[#6658db]">
                        {c.category.replace("Real Client Project · ", "")}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-[#08080A]">
                        {c.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4f545f]">
                        {c.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {c.tech.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center rounded-full border border-[#e3e4ee] bg-[#f4f4fa] px-2 py-0.5 font-mono text-[9.5px] text-[#4f545f]"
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
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6658db] hover:underline"
                          >
                            <ExternalLink className="h-3 w-3" /> Visit Live
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DARK BAND — Internal Product Initiatives & Labs */}
      <section id="initiatives" className="scroll-mt-20 bg-[#08080A] py-20 text-white sm:py-24">
        <div className="container-prose">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              tone="dark"
              eyebrow="Internal Software & R&D"
              title="Product Initiatives & Engineering Labs"
              description="In-house software platforms, real-time experiments, and security research concepts built alongside client work."
            />
            <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#c9c3ff]">
              Company Initiatives
            </span>
          </div>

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
                className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111118] transition-colors hover:border-[#9187F2]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0b0b12]">
                  <img
                    src={item.image}
                    alt={`${item.name} conceptual visual`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[#11101d]/85 px-2.5 py-0.5 font-mono text-[8.5px] font-medium uppercase tracking-wider text-[#c9c3ff] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9187F2]" />
                    {item.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#9187F2]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#b4b7c5]">{item.summary}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* LIGHT BAND — CMS Archive */}
      <section className="bg-[#f4f4fa] py-20 text-[#08080A] sm:py-24">
        <div className="container-prose">
          <div className="mb-10">
            <SectionHeader
              tone="light"
              eyebrow="Engineering Labs & CMS Archive"
              title="Additional Builds & Initiatives"
              description="Live archive fetched from the GhostCode CMS whenever new documented builds are published."
            />
          </div>

          {status === "loading" && (
            <div
              className="flex min-h-48 items-center justify-center rounded-2xl border border-white bg-white shadow-[0_6px_26px_rgba(18,16,38,0.04)]"
              role="status"
              aria-live="polite"
            >
              <div
                className="h-8 w-8 animate-spin rounded-full border-2 border-[#e3e4ee] border-t-[#6658db]"
                aria-label="Loading projects"
              />
            </div>
          )}

          {status === "error" && (
            <div className="rounded-3xl border border-dashed border-[#c9cad8] bg-white p-10 text-center text-sm text-[#4f545f]">
              <p>We couldn&apos;t load the portfolio archive right now.</p>
              <button
                type="button"
                onClick={loadProjects}
                className="mt-4 font-semibold text-[#6658db] hover:underline"
              >
                Try again
              </button>
            </div>
          )}

          {status === "ready" && projects.length === 0 && (
            <div className="rounded-3xl border border-dashed border-[#c9cad8] bg-white p-10 text-center text-sm text-[#4f545f]">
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
                  className="group relative overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-[0_8px_28px_rgba(18,16,38,0.06)] transition-all hover:border-[#9187F2]/45 md:p-8"
                >
                  <div className="relative -mx-6 -mt-6 mb-6 h-44 overflow-hidden rounded-t-3xl border-b border-[#ececf4] bg-[#0b0b12] md:-mx-8 md:-mt-8">
                    <ProjectCover image={p.image} name={p.name} index={i} />
                  </div>

                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#6658db]">
                    {p.category}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#08080A]">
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
                        className="inline-flex items-center rounded-full border border-[#e3e4ee] bg-[#f4f4fa] px-2.5 py-0.5 font-mono text-[10px] text-[#4f545f]"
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d7e2] bg-[#f4f4fa] px-3 py-1.5 text-xs font-medium text-[#08080A] transition hover:border-[#6658db]"
                      >
                        <Github className="h-3.5 w-3.5" /> Code
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#c9cad8] px-3 py-1.5 text-xs font-medium text-[#5e6370]">
                        <Github className="h-3.5 w-3.5" /> Code — coming soon
                      </span>
                    )}
                    {p.liveUrl ? (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#d6d7e2] bg-[#f4f4fa] px-3 py-1.5 text-xs font-medium text-[#08080A] transition hover:border-[#6658db]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live link
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#c9cad8] px-3 py-1.5 text-xs font-medium text-[#5e6370]">
                        <ExternalLink className="h-3.5 w-3.5" /> Live link — coming soon
                      </span>
                    )}
                    <ArrowUpRight className="ml-auto h-4 w-4 text-[#6658db] opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <EditorialCtaBand
        title="Ready to Ship Your Next Project?"
        description="More builds are in progress. Share your idea and let's plan the right architecture together."
        primaryLabel="Start Your Project"
      />
    </>
  );
}

function Block({ label, text }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-[#6658db]">{label}</p>
      <p className="mt-1 text-[#3d414d]">{text}</p>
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
