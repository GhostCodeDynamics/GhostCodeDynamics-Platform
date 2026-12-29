import { Link } from "react-router";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";
import { Logo } from "../components/Logo";
import { SITE_EMAIL, GITHUB_ORG_URL } from "../lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-surface/30 dark:bg-[#08080A]">
      <div className="container-prose py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo height={48} />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9187F2]">
              Where Intelligence Meets Innovation.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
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
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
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
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <FooterLink to="/services">Web Development</FooterLink>
              <FooterLink to="/services">Mobile App Development</FooterLink>
              <FooterLink to="/services">Custom Software</FooterLink>
              <FooterLink to="/services">Cybersecurity Solutions</FooterLink>
              <FooterLink to="/services">API &amp; Backend Systems</FooterLink>
              <FooterLink to="/services">SEO &amp; Digital Growth</FooterLink>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Get in touch
            </h4>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="mt-4 block text-sm text-foreground transition-colors hover:text-[#9187F2]"
            >
              {SITE_EMAIL}
            </a>
            <p className="mt-2 text-sm text-muted-foreground">
              For project inquiries, collaborations &amp; technical consulting.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} GhostCode Dynamics. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <Link to="/privacy-policy" className="transition hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-foreground">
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
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/60 text-muted-foreground transition hover:border-[#9187F2]/50 hover:text-foreground"
    >
      {children}
    </a>
  );
}

function FooterLink({ to, hash, children }) {
  const href = hash ? `/${to.replace(/^\//, "")}#${hash}` : to;
  return (
    <li>
      <Link to={href} className="text-muted-foreground transition-colors hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}
