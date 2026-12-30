import { useRef, useState } from "react";
import { Mail, Linkedin, Instagram, Github, MessageCircle, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { PageHero, Reveal } from "../components/Section";
import { ProjectEstimator } from "../components/ProjectEstimator";
import { Seo } from "../components/Seo";
import { webPageSchema, breadcrumbSchema } from "../lib/seo";
import { SITE_EMAIL, GITHUB_ORG_URL, WHATSAPP_URL } from "../lib/site";
import { apiClient, apiErrorMessage } from "../services/apiClient";
import contactSurfaceArt from "../assets/brand/cta-bg-light.webp";

const TOPICS = [
  ["project", "Project"],
  ["mentorship", "Mentorship"],
  ["collab", "Collaboration"],
  ["other", "Other"],
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const formRef = useRef(null);

  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const values = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      company: String(formData.get("company") || ""),
      service: String(formData.get("service") || ""),
      topic: String(formData.get("topic") || "project"),
      message: String(formData.get("message") || ""),
    };

    const errs = {};
    if (!values.name.trim()) errs.name = "Please tell us your name";
    if (values.name.trim().length > 80) errs.name = "Name must be under 80 characters";
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      errs.email = "That doesn't look like a valid email";
    if (values.email.trim().length > 160) errs.email = "Email must be under 160 characters";
    if (values.phone.trim().length < 10 || values.phone.trim().length > 15)
      errs.phone = "Please enter a valid mobile number";
    if (!values.message.trim() || values.message.trim().length < 10)
      errs.message = "A few more words would help";
    if (values.message.trim().length > 1500) errs.message = "Message must be under 1500 characters";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setFormError("");
    setIsSending(true);

    try {
      const metaPrefix = [
        values.company.trim() ? `Company: ${values.company.trim()}` : null,
        values.service.trim() ? `Service: ${values.service.trim()}` : null,
      ]
        .filter(Boolean)
        .join(" | ");
      const composedMessage = metaPrefix
        ? `[${metaPrefix}]\n\n${values.message.trim()}`
        : values.message.trim();

      await apiClient.post("/contact", {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        topic: values.topic,
        message: composedMessage,
      });
      setSubmittedData(values);
      setSubmitted(true);
    } catch (err) {
      const fieldErrors = {};
      if (err.errors && Array.isArray(err.errors)) {
        err.errors.forEach((fe) => {
          if (fe && typeof fe.field === "string" && fe.message) {
            fieldErrors[fe.field] = fe.message;
          }
        });
      }
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
      } else {
        setFormError(apiErrorMessage(err, "We couldn't send your message. Please try again."));
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact - GhostCode Dynamics"
        description="Start a conversation about your project, mentorship, or collaboration with GhostCode Dynamics."
        path="/contact"
        schemas={[
          webPageSchema(
            "Contact - GhostCode Dynamics",
            "Start a conversation about your project, mentorship, or collaboration with GhostCode Dynamics.",
            "/contact",
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title="Let's build something."
        description="Tell us about your project, idea, or what you're trying to learn. Direct founder replies — typically within 24 hours."
      />

      {/* LIGHT BAND — Quick Scope Builder + Project Inquiry Form & Direct Channels */}
      <section className="relative overflow-hidden bg-[#f4f4fa] py-14 text-[#08080A] sm:py-16 lg:py-20">
        {/* Seamless borderless HD optical-glass surface graphic melting straight into #f4f4fa */}
        <img
          src={contactSurfaceArt}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[520px] w-full select-none object-cover object-bottom opacity-80 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[260px] h-[300px] bg-gradient-to-b from-[#f4f4fa] to-transparent"
        />
        <div className="container-prose relative z-10 space-y-10">
          <ProjectEstimator />

          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-[0_12px_40px_rgba(18,16,38,0.06)] md:p-10">
                <div className="relative">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-10 text-center"
                    >
                      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#e8e5fc] text-[#6658db]">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <h2 className="mt-5 font-display text-2xl font-semibold text-[#08080A]">
                        Inquiry received.
                      </h2>
                      <p className="mt-2 text-sm text-[#4f545f]">
                        Thanks, {submittedData.name.split(" ")[0]}. We received your inquiry and
                        will reply within 24–48 hours at{" "}
                        <span className="font-medium text-[#08080A]">{submittedData.email}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setSubmittedData(null);
                          formRef.current?.reset();
                        }}
                        className="mt-6 text-sm font-semibold text-[#6658db] hover:underline"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <form ref={formRef} onSubmit={onSubmit} className="space-y-5" noValidate>
                      <div className="border-b border-[#ececf4] pb-4">
                        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6658db]">
                          <span className="h-px w-5 bg-[#6658db]" />
                          Project Inquiry
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#08080A]">
                          Send us the details
                        </h2>
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field id="contact-name" label="Your name" error={errors.name}>
                          <input
                            id="contact-name"
                            name="name"
                            required
                            maxLength={80}
                            className={inputCls(!!errors.name)}
                            placeholder="Enter your name"
                            autoComplete="name"
                          />
                        </Field>
                        <Field id="contact-email" label="Email" error={errors.email}>
                          <input
                            id="contact-email"
                            name="email"
                            required
                            type="email"
                            maxLength={160}
                            className={inputCls(!!errors.email)}
                            placeholder="you@company.com"
                            autoComplete="email"
                          />
                        </Field>
                        <Field id="contact-phone" label="Mobile Number" error={errors.phone}>
                          <input
                            id="contact-phone"
                            name="phone"
                            type="tel"
                            required
                            maxLength={15}
                            className={inputCls(!!errors.phone)}
                            placeholder="+91 0000000000"
                            autoComplete="tel"
                          />
                        </Field>
                        <Field id="contact-company" label="Company (Optional)">
                          <input
                            id="contact-company"
                            name="company"
                            type="text"
                            maxLength={100}
                            className={inputCls(false)}
                            placeholder="Your business or brand"
                            autoComplete="organization"
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <Field id="contact-service" label="Service Required (Optional)">
                            <select
                              id="contact-service"
                              name="service"
                              defaultValue=""
                              className={inputCls(false) + " py-2.5 leading-normal"}
                            >
                              <option value="">Select a service…</option>
                              <option value="Web Development">Web Development</option>
                              <option value="Mobile App Development">Mobile App Development</option>
                              <option value="Custom Software Development">
                                Custom Software Development
                              </option>
                              <option value="Cybersecurity Solutions">Cybersecurity Solutions</option>
                              <option value="Digital Marketing & SEO">
                                Digital Marketing &amp; SEO
                              </option>
                              <option value="Other / Consultation">Other / Consultation</option>
                            </select>
                          </Field>
                        </div>
                      </div>

                      <Field label="What can we help with?">
                        <div className="flex flex-wrap gap-2">
                          {TOPICS.map(([val, label]) => (
                            <label key={val} className="cursor-pointer">
                              <input
                                type="radio"
                                name="topic"
                                value={val}
                                defaultChecked={val === "project"}
                                className="peer sr-only"
                              />
                              <span className="inline-flex rounded-full border border-[#d6d7e2] bg-[#f4f4fa] px-3.5 py-1.5 text-xs font-medium text-[#4f545f] transition hover:text-[#08080A] peer-checked:border-[#6658db] peer-checked:bg-[#e8e5fc] peer-checked:text-[#08080A]">
                                {label}
                              </span>
                            </label>
                          ))}
                        </div>
                      </Field>

                      <Field id="contact-message" label="Message" error={errors.message}>
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          rows={6}
                          maxLength={1500}
                          className={inputCls(!!errors.message) + " resize-y"}
                          placeholder="Tell us about your project, goal or what you're trying to learn..."
                        />
                      </Field>

                      {formError && (
                        <p className="text-xs text-red-600" role="alert">
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-[#5e6370]">
                          Direct founder response · Typical reply within 24 hrs.
                        </p>
                        <button
                          type="submit"
                          disabled={isSending}
                          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#08080A] px-7 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(8,8,10,0.16)] transition hover:bg-[#1e1e26] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isSending ? "Sending..." : "Send message"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.1}>
              <div className="space-y-3.5">
                <ContactCard
                  icon={<Mail className="h-4 w-4" />}
                  label="Email"
                  value={SITE_EMAIL}
                  href={`mailto:${SITE_EMAIL}`}
                />
                <ContactCard
                  icon={<Linkedin className="h-4 w-4" />}
                  label="LinkedIn — Company"
                  value="ghostcodedynamics"
                  href="https://www.linkedin.com/company/ghostcodedynamics/"
                  external
                />
                <ContactCard
                  icon={<Linkedin className="h-4 w-4" />}
                  label="LinkedIn — Founder"
                  value="jeetahirwar"
                  href="https://www.linkedin.com/in/jeetahirwar/"
                  external
                />
                <ContactCard
                  icon={<Instagram className="h-4 w-4" />}
                  label="Instagram"
                  value="@ghostcode_dynamics"
                  href="https://www.instagram.com/ghostcode_dynamics"
                  external
                />
                <ContactCard
                  icon={<Github className="h-4 w-4" />}
                  label="GitHub"
                  value="ghostcodedynamics"
                  href={GITHUB_ORG_URL}
                  external
                />
                {WHATSAPP_URL ? (
                  <ContactCard
                    icon={<MessageCircle className="h-4 w-4" />}
                    label="WhatsApp"
                    value="Chat with us"
                    href={WHATSAPP_URL}
                    external
                  />
                ) : (
                  <ContactCard
                    icon={<MessageCircle className="h-4 w-4" />}
                    label="WhatsApp"
                    value="Available on request"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ id, label, error, children }) {
  const labelClass = "font-mono text-[10px] font-medium uppercase tracking-wider text-[#4f545f]";
  return (
    <div className="block">
      {id ? (
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
      ) : (
        <p className={labelClass}>{label}</p>
      )}
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function inputCls(hasError) {
  return [
    "w-full rounded-xl border bg-[#f8f8fc] px-4 py-2.5 text-sm text-[#08080A] placeholder:text-[#7c8090]",
    "transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9187F2]/40",
    hasError ? "border-red-500" : "border-[#d6d7e2] focus:border-[#6658db]",
  ].join(" ");
}

function ContactCard({ icon, label, value, href, external = false }) {
  const inner = (
    <div className="group flex items-center gap-4 rounded-2xl border border-white bg-white p-4 shadow-[0_6px_22px_rgba(18,16,38,0.04)] transition-all hover:border-[#9187F2]/45 hover:shadow-[0_10px_28px_rgba(145,135,242,0.12)]">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e5fc] text-[#181822] transition-colors group-hover:bg-[#9187F2] group-hover:text-white">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="font-mono text-[9.5px] uppercase tracking-widest text-[#6658db]">{label}</p>
        <p className="truncate text-sm font-medium text-[#08080A]">{value}</p>
      </div>
    </div>
  );
  if (!href) return inner;
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="block"
    >
      {inner}
    </a>
  );
}
