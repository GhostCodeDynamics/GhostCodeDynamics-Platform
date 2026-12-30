import { Link } from "react-router";
import { Linkedin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { EditorialCtaBand, PageHero, Reveal, SectionHeader } from "../components/Section";
import { fadeUp, stagger } from "../utils/motion";
import founderImg from "../assets/founder.webp";
import { Seo } from "../components/Seo";
import { webPageSchema, breadcrumbSchema, founderSchema } from "../lib/seo";

const TIMELINE = [
  {
    year: "Early",
    title: "First lines of code",
    desc: "Discovered programming and got hooked on solving real problems with code.",
  },
  {
    year: "Education",
    title: "MCA — Cyber Security",
    desc: "Deep dive into security fundamentals, networks, and modern web technologies.",
  },
  {
    year: "Build phase",
    title: "MERN Stack Developer",
    desc: "Shipped full-stack projects — job portals, real-time apps, dashboards.",
  },
  {
    year: "Now",
    title: "Founded GhostCode Dynamics",
    desc: "Started a founder-led brand to combine building, mentoring and security learning.",
  },
  {
    year: "Next",
    title: "GhostCode Labs",
    desc: "Internships, workshops and an open community for student builders.",
  },
];

export default function Founder() {
  const title = "Founder - Jeet Ahirwar | GhostCode Dynamics";
  const description =
    "Meet Jeet Ahirwar, MCA Cybersecurity graduate, MERN developer, and founder of GhostCode Dynamics.";
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/founder"
        type="profile"
        schemas={[
          webPageSchema(title, description, "/founder"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Founder", path: "/founder" },
          ]),
          founderSchema(),
        ]}
      />
      <PageHero
        eyebrow="Founder"
        title="From Learner to Builder."
        description="The story behind GhostCode Dynamics — written by someone still in love with the craft."
      />

      {/* LIGHT BAND — Sticky Portrait + Founder Narrative */}
      <section className="bg-[#f4f4fa] py-16 text-[#08080A] sm:py-20 lg:py-24">
        <div className="container-prose">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden rounded-3xl border-4 border-white bg-[#0b0b12] shadow-[0_22px_54px_rgba(18,16,38,0.22)] sm:max-w-[280px] lg:max-w-[320px]">
                <img
                  src={founderImg}
                  alt="Jeet Ahirwar — Founder of GhostCode Dynamics"
                  className="h-full w-full object-cover"
                  width={600}
                  height={750}
                  loading="eager"
                />
              </div>
              <div className="mt-5 text-center">
                <p className="font-display text-xl font-semibold text-[#08080A]">Jeet Ahirwar</p>
                <p className="text-sm text-[#4f545f]">Founder, GhostCode Dynamics</p>
                <a
                  href="https://www.linkedin.com/in/jeetahirwar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#d6d7e2] bg-white px-4 py-1.5 text-xs font-semibold text-[#08080A] transition hover:border-[#6658db] hover:text-[#6658db]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#6658db]" /> Connect on LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>

            <div className="space-y-12 lg:col-span-7">
              <Reveal>
                <Heading label="The story">A long-form path, written in short steps.</Heading>
                <Prose>
                  <p>
                    I&apos;m Jeet — a developer who took the long, quiet route into tech. My
                    postgraduate work in{" "}
                    <span className="font-medium text-[#08080A]">MCA (Cyber Security)</span> taught me
                    to look at software not just as features, but as systems with people on the
                    other end.
                  </p>
                  <p>
                    Somewhere between debugging Express APIs at 2am and chasing logs in a SIEM lab,
                    I realized I didn&apos;t want to pick one. I wanted to build, secure, and teach.
                  </p>
                  <p>
                    GhostCode Dynamics is the answer to that — a small, founder-led brand that ships
                    real digital work for businesses while staying close to the student community I
                    came from.
                  </p>
                </Prose>
              </Reveal>

              <Reveal>
                <Heading label="Education & focus">MCA — Cybersecurity. MERN by craft.</Heading>
                <Prose>
                  <p>
                    My focus areas blend cleanly: full-stack MERN development for building, and
                    cybersecurity fundamentals — SIEM, incident response, phishing analysis — for
                    thinking about resilience.
                  </p>
                </Prose>
              </Reveal>

              <Reveal>
                <Heading label="Philosophy">What I believe.</Heading>
                <Prose>
                  <p>
                    Build small things that work. Tell the truth about timelines. Treat students
                    like future peers, not customers. And keep learning — always.
                  </p>
                </Prose>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#08080A] px-6 py-3 text-sm font-medium text-white shadow-[0_8px_22px_rgba(8,8,10,0.16)] transition hover:bg-[#1e1e26]"
                  >
                    Work with me
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    to="/portfolio"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#d6d7e2] bg-white px-6 py-3 text-sm font-medium text-[#08080A] transition hover:border-[#6658db] hover:text-[#6658db]"
                  >
                    See projects
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* DARK BAND — Bold Dashed Journey Timeline (matches Home Process band) */}
      <section className="bg-[#08080A] py-20 text-white sm:py-24">
        <div className="container-prose">
          <SectionHeader
            tone="dark"
            eyebrow="The Journey"
            title="Milestones along the path."
            description="From first lines of code to shipping client work and mentoring student builders."
          />

          <div className="relative mt-14">
            <motion.ol
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5"
            >
              {TIMELINE.map((t, idx) => (
                <motion.li key={t.title} variants={fadeUp} className="relative flex flex-col">
                  {idx < TIMELINE.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-10 -right-8 top-[19px] hidden border-t-[2.5px] border-dashed border-[#9187F2]/65 lg:block"
                    />
                  )}
                  <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9187F2] font-mono text-[11px] font-semibold text-[#08080A] shadow-[0_0_20px_rgba(145,135,242,0.45)] ring-4 ring-[#08080A]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#b8b0fc]">
                    {t.year}
                  </span>
                  <p className="mt-1.5 font-display text-lg font-semibold text-white">{t.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#b4b7c5]">{t.desc}</p>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </div>
      </section>

      <EditorialCtaBand
        title="Have an Idea? Let's Build It Together."
        description="Reach out directly — every project inquiry goes straight to the founder."
        primaryLabel="Start a Conversation"
      />
    </>
  );
}

function Heading({ label, children }) {
  return (
    <>
      <p className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6658db]">
        <span className="h-px w-6 bg-[#6658db]" />
        {label}
      </p>
      <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#08080A] sm:text-3xl">
        {children}
      </h2>
    </>
  );
}

function Prose({ children }) {
  return (
    <div className="mt-4 space-y-4 text-base leading-relaxed text-[#4f545f] sm:text-lg">
      {children}
    </div>
  );
}
