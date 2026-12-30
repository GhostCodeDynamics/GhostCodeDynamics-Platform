import { Link } from "react-router";
import { Eye, Target, Heart, Sprout, Shield, Lightbulb, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { EditorialCtaBand, PageHero, Reveal, SectionHeader } from "../components/Section";
import { fadeUp, stagger } from "../utils/motion";
import { Seo } from "../components/Seo";
import { webPageSchema, breadcrumbSchema } from "../lib/seo";
import aboutSurfaceArt from "../assets/brand/cta-bg-light.webp";
import msmeLogo from "../assets/msme-logo.webp";

const VALUES = [
  {
    icon: <Sprout className="h-5 w-5" />,
    title: "Growth mindset",
    desc: "Every project is a chance to learn something we didn't know yesterday.",
  },
  {
    icon: <Eye className="h-5 w-5" />,
    title: "Transparency",
    desc: "Honest timelines, public code, no inflated promises.",
  },
  {
    icon: <Heart className="h-5 w-5" />,
    title: "Craft",
    desc: "Small details matter — typography, motion, words, all of it.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Trust",
    desc: "We protect the work, the relationship, and the people we serve.",
  },
  {
    icon: <Target className="h-5 w-5" />,
    title: "Focus",
    desc: "Tight scope. Real outcomes. No buzzwords.",
  },
  {
    icon: <Lightbulb className="h-5 w-5" />,
    title: "Empowerment",
    desc: "We grow by helping others grow — students, peers, clients.",
  },
];

export default function About() {
  const title = "About - GhostCode Dynamics";
  const description =
    "The story, mission and values behind GhostCode Dynamics, a founder-led tech brand built on practical work, transparency and student empowerment.";
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/about"
        schemas={[
          webPageSchema(title, description, "/about"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="About"
        title="A founder-led tech brand."
        description="GhostCode Dynamics is built on a simple belief — practical work and continuous learning create real impact."
      />

      {/* LIGHT BAND — Clean Editorial Story + Borderless Optical-Glass Surface */}
      <section className="relative overflow-hidden bg-[#f4f4fa] py-20 text-[#08080A] sm:py-24 lg:py-28">
        <img
          src={aboutSurfaceArt}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] w-full select-none object-cover object-bottom opacity-70 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[210px] h-[220px] bg-gradient-to-b from-[#f4f4fa] to-transparent"
        />

        <div className="container-prose relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                tone="light"
                eyebrow="Why It Started"
                title="Built from a real gap."
              />
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#d6d7e2] bg-white/95 px-4 py-2 shadow-[0_4px_16px_rgba(18,16,38,0.04)] backdrop-blur">
                <span className="inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-[#f4f4fa] p-0.5">
                  <img
                    src={msmeLogo}
                    alt="MSME India"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#2a2d3a]">
                  MSME Registered · India
                </span>
              </div>
            </Reveal>

            <Reveal className="space-y-5 text-base leading-relaxed text-[#4f545f] sm:text-lg lg:col-span-7">
              <p>
                GhostCode Dynamics started as a quiet response to a problem I kept seeing — students
                learning technology in theory, but unsure how to apply it; small businesses needing
                digital presence, but not knowing where to start.
              </p>
              <p>
                Instead of pretending to be a large agency or pushing inflated promises, GhostCode
                is built as a focused, founder-led brand — small enough to care about every detail,
                serious enough to actually ship.
              </p>
              <div className="pt-2">
                <Link
                  to="/founder"
                  className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#6658db] transition hover:text-[#08080A]"
                >
                  Meet the Founder — Jeet Ahirwar
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#d8d9e6] pt-7 sm:grid-cols-4">
                {[
                  ["Innovation", "First"],
                  ["Security", "Always"],
                  ["Scalable", "Solutions"],
                  ["Long-Term", "Support"],
                ].map(([top, bottom]) => (
                  <div key={top} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -top-[31px] left-0 h-1.5 w-1.5 rounded-full bg-[#6658db]"
                    />
                    <p className="font-display text-xs font-semibold leading-snug text-[#08080A] sm:text-[13.5px]">
                      {top}
                      <span className="block text-[#4f545f]">{bottom}</span>
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DARK BAND — Mission & Vision Split */}
      <section className="bg-[#08080A] py-20 text-white sm:py-24">
        <div className="container-prose">
          <div className="mb-10">
            <SectionHeader
              tone="dark"
              eyebrow="Direction"
              title="Mission & Vision."
              description="Practical software delivery today, paired with long-term learning and ecosystem growth."
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-white/[0.1] bg-[#111118] p-8 md:p-10">
                <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#9187F2]">
                  <span className="h-px w-5 bg-[#9187F2]" />
                  Mission
                </p>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-white">
                  Practical digital solutions, accessible to everyone.
                </h3>
                <p className="mt-4 leading-relaxed text-[#b4b7c5]">
                  Help businesses move forward with modern web experiences, while making technology
                  career paths clearer for students and learners.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-[#9187F2]/30 bg-[#12111f] p-8 md:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#9187F2]/18 blur-3xl"
                />
                <div className="relative z-10">
                  <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#c9c3ff]">
                    <span className="h-px w-5 bg-[#c9c3ff]" />
                    Vision
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-white">
                    A community where building and learning grow together.
                  </h3>
                  <p className="mt-4 leading-relaxed text-[#c2c5d2]">
                    Evolving from a freelance practice into an ecosystem — internships, courses,
                    workshops, labs — where the next generation of tech professionals find a home.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LIGHT BAND — Core Values */}
      <section className="bg-[#f4f4fa] py-20 text-[#08080A] sm:py-24">
        <div className="container-prose">
          <SectionHeader
            tone="light"
            eyebrow="Core Values"
            title="What we won't compromise on."
            description="A short list. Easy to say, hard to actually keep — which is exactly why we name them."
          />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            variants={stagger}
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {VALUES.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="group rounded-2xl border border-white bg-white p-6 shadow-[0_6px_26px_rgba(18,16,38,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#9187F2]/45 hover:shadow-[0_14px_34px_rgba(145,135,242,0.14)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#e8e5fc] text-[#181822] transition-colors group-hover:bg-[#9187F2] group-hover:text-white">
                  {v.icon}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#08080A]">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4f545f]">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <EditorialCtaBand
        title="Building Trust, One Project at a Time."
        description="Every meaningful collaboration starts with a single success story. Let's build yours cleanly."
        primaryLabel="Start Your Project"
      />
    </>
  );
}
