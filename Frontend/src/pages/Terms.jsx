import { PageHero } from "../components/Section";
import { Seo } from "../components/Seo";
import { webPageSchema, breadcrumbSchema } from "../lib/seo";
import { SITE_EMAIL } from "../lib/site";

const TERMS = [
  {
    title: "1. Website Use",
    body: "This website is provided for general information about GhostCode Dynamics, our services, and selected work. You agree to use this website lawfully and not to disrupt its availability, security, or integrity.",
  },
  {
    title: "2. Project Scope & Quotations",
    body: "Descriptions and indicative information on this website do not constitute a binding offer or contract. Final project scope, deliverables, timelines, ownership terms, pricing, and payment schedules are established strictly through a written proposal, quotation, or agreement.",
  },
  {
    title: "3. Third-Party Costs & Ownership",
    body: "Unless expressly stated otherwise in writing, third-party expenses — such as domain registration, cloud hosting, paid APIs, and software subscriptions — remain separate from professional service fees and are preferably owned directly by the client.",
  },
  {
    title: "4. Intellectual Property",
    body: "GhostCode Dynamics branding, logo assets, website design, and original content belong to GhostCode Dynamics. Intellectual property transfer for custom client deliverables is governed by the applicable project agreement upon full payment.",
  },
  {
    title: "5. Limitation of Liability",
    body: "We strive to keep website information accurate and up to date, but the website is provided on an 'as is' basis without warranties of any kind. GhostCode Dynamics is not liable for indirect or consequential losses arising from use of this website or external links.",
  },
  {
    title: "6. Contact",
    body: `For questions regarding these Terms & Conditions, please contact ${SITE_EMAIL}.`,
  },
];

export default function Terms() {
  const title = "Terms & Conditions - GhostCode Dynamics";
  const description =
    "Terms governing use of the GhostCode Dynamics website and project engagement information.";

  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/terms"
        schemas={[
          webPageSchema(title, description, "/terms"),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms & Conditions", path: "/terms" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Standard terms covering use of this website and general project engagement guidelines."
      />
      <section className="bg-[#f4f4fa] py-16 text-[#08080A] md:py-24">
        <div className="container-prose">
          <div className="mx-auto max-w-3xl space-y-8 rounded-3xl border border-white bg-white p-7 shadow-[0_8px_28px_rgba(18,16,38,0.05)] sm:p-10 md:p-12">
            {TERMS.map((t) => (
              <article key={t.title} className="border-b border-[#ececf4] pb-7 last:border-b-0 last:pb-0">
                <h2 className="font-display text-xl font-semibold text-[#08080A]">{t.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4f545f] sm:text-base">{t.body}</p>
              </article>
            ))}
            <p className="pt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6658db]">
              Last updated: December 2026 · Contact: {SITE_EMAIL}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
