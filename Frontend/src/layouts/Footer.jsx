import { Link } from "react-router";
import { Github, Linkedin, Instagram, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import logoDark from "../assets/brand/logo-dark.png";
import { SITE_EMAIL, GITHUB_ORG_URL, WHATSAPP_URL } from "../lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#08080A] text-[#ececf2]">
      {/* Geometric dark-slate & violet beveled corner graphic (bottom-right) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 220"
        className="pointer-events-none absolute bottom-0 right-0 hidden h-[190px] w-[225px] select-none opacity-45 sm:block"
      >
        <defs>
          <linearGradient id="gcd-footer-prism" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b0a7fa" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#776ae0" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#26224a" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="gcd-footer-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1b1a28" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#09090d" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        {/* Background dark matte faceted wedge */}
        <polygon points="90,220 185,62 260,220" fill="url(#gcd-footer-shadow)" />
        {/* Sharp overlapping violet architectural ribbon frame */}
        <polygon
          points="156,220 218,118 260,118 260,142 230,142 184,220"
          fill="url(#gcd-footer-prism)"
        />
        <polygon
          points="196,220 238,150 260,150 260,220"
          fill="#101018"
          fillOpacity="0.88"
        />
      </svg>

      <div className="container-prose relative z-10 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src={logoDark}
              alt="GhostCode Dynamics"
              draggable={false}
              style={{ height: 48, width: "auto" }}
              className="block select-none object-contain"
            />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9187F2]">
              Where Intelligence Meets Innovation.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#a4a7b5]">
              Building custom software, web &amp; mobile applications, cybersecurity solutions, and
              digital growth systems for ambitious businesses.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <SocialLink
                href="https://www.linkedin.com/company/ghostcodedynamics/"
                label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </SocialLink>
              <SocialLink href="https://www.instagram.com/ghostcode_dynamics" label="Instagram">
                <Instagram className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={GITHUB_ORG_URL} label="GitHub">
                <Github className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={`mailto:${SITE_EMAIL}`} label="Email">
                <Mail className="h-4 w-4" />
              </SocialLink>
              {WHATSAPP_URL && (
                <SocialLink href={WHATSAPP_URL} label="WhatsApp">
                  <MessageCircle className="h-4 w-4" />
                </SocialLink>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/portfolio">Portfolio</FooterLink>
              <FooterLink to="/blog">Insights</FooterLink>
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/founder">Founder</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <FooterLink to="/services#web">Web Development</FooterLink>
              <FooterLink to="/services#mobile">Mobile App Development</FooterLink>
              <FooterLink to="/services#software">Custom Software</FooterLink>
              <FooterLink to="/services#security">Cybersecurity Solutions</FooterLink>
              <FooterLink to="/services#marketing">Digital Marketing</FooterLink>
              <FooterLink to="/services#seo">SEO &amp; Digital Growth</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Get in touch
            </h4>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-[#9187F2]"
            >
              <Mail className="h-4 w-4 text-[#9187F2]" />
              {SITE_EMAIL}
            </a>
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 flex items-center gap-2 text-sm text-[#c7c9d6] transition-colors hover:text-[#9187F2]"
              >
                <MessageCircle className="h-4 w-4 text-[#9187F2]" />
                Chat on WhatsApp
              </a>
            )}
            <p className="mt-3 text-sm text-[#a4a7b5]">
              For project inquiries, collaborations &amp; technical consulting.
            </p>
            <Link
              to="/contact"
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white transition hover:text-[#9187F2]"
            >
              Let&apos;s Build Together
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#9b9fb0]">
            © {new Date().getFullYear()} GhostCode Dynamics. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#b8bccb]">
            <Link to="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-[#a4a7b5] transition hover:border-[#9187F2]/60 hover:text-white"
    >
      {children}
    </a>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="text-[#a4a7b5] transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
