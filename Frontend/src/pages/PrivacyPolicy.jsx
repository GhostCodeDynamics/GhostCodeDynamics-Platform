import { PageHero } from "../components/Section";
import { Seo } from "../components/Seo";
import { webPageSchema, breadcrumbSchema } from "../lib/seo";
import { SITE_EMAIL } from "../lib/site";

const SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you submit an inquiry through our website contact form, we collect the information you voluntarily provide: your name, email address, phone number (if supplied), inquiry category, and project description. We do not sell personal information to third parties.",
  },
  {
    title: "2. How We Use Information",
    body: "Information submitted through GhostCode Dynamics is used solely to respond to your inquiry, prepare project proposals or quotations, communicate regarding ongoing engagements, and maintain basic security and reliability of our website.",
  },
  {
    title: "3. Data Storage & Security",
    body: "We apply reasonable technical and organizational safeguards — including HTTPS transport, input validation, and restricted administrative access — to protect inquiry records against unauthorized access, disclosure, or misuse.",
  },
  {
    title: "4. Third-Party Links & Services",
    body: "Our website may contain links to external platforms (such as GitHub, LinkedIn, Instagram, or live client project websites). Those external sites operate under their own privacy policies, and GhostCode Dynamics is not responsible for their content or practices.",
  },
  {
    title: "5. Your Rights & Contact",
    body: `You may request access, correction, or deletion of personal information you have submitted to us at any time by emailing ${SITE_EMAIL}. We will review and respond within a reasonable timeframe.`,
  },
  {
    title: "6. Policy Updates",
    body: "We may update this Privacy Policy periodically as our services and website evolve. Changes take effect once posted on this page.",
  },
];

export default function PrivacyPolicy() {
  const title = "Privacy Policy - GhostCode Dynamics";
  const description =
    "How GhostCode Dynamics collects, uses, and protects information submitted through ghostcodedynamics.vercel.app.";

  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/privacy-policy"
        schemas={[
          webPageSchema(title, description, "/privacy-policy"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Transparent information about how GhostCode Dynamics handles data submitted through this website."
      />
      <section className="container-prose py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-10">
          {SECTIONS.map((s) => (
            <article key={s.title} className="border-b border-border pb-8 last:border-b-0">
              <h2 className="font-display text-xl font-semibold text-foreground dark:text-white">
                {s.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {s.body}
              </p>
            </article>
          ))}
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Last updated: December 2026 · Contact: {SITE_EMAIL}
          </p>
        </div>
      </section>
    </>
  );
}
