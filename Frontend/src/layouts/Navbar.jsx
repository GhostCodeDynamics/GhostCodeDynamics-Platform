import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "../components/Logo";
import { ThemeToggle } from "../components/ThemeToggle";
import logoDark from "../assets/brand/logo-dark.png";
import { cn } from "../utils/cn";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/blog", label: "Insights" },
  { to: "/about", label: "About" },
  { to: "/founder", label: "Founder" },
  { to: "/contact", label: "Contact" },
];

const DARK_HERO_PATHS = new Set([
  "/",
  "/services",
  "/portfolio",
  "/about",
  "/founder",
  "/contact",
  "/blog",
  "/careers",
  "/community",
  "/internships",
  "/labs",
  "/verify",
  "/privacy-policy",
  "/terms",
]);

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // All main routes open with a dark (#08080A) hero band, so keep light nav chrome while unscrolled
  const overDarkHero = DARK_HERO_PATHS.has(pathname) && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border/60 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-prose flex h-[72px] items-center justify-between">
        <Link to="/" className="group shrink-0" aria-label="GhostCode Dynamics home">
          {overDarkHero ? (
            <img
              src={logoDark}
              alt="GhostCode Dynamics"
              draggable={false}
              style={{ height: 38, width: "auto" }}
              className="block select-none object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <Logo height={38} />
          )}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "group relative inline-flex px-3 py-2 text-sm transition-colors",
                    overDarkHero
                      ? isActive
                        ? "font-medium text-white"
                        : "text-white/75"
                      : isActive
                        ? "font-medium text-foreground"
                        : "text-muted-foreground",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative inline-block overflow-hidden align-top leading-tight [perspective:400px]">
                      <span className="block origin-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:[transform:translateY(-100%)_rotateX(80deg)]">
                        {l.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-full block origin-bottom text-[#9187F2] [transform:rotateX(-80deg)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:[transform:translateY(-100%)_rotateX(0deg)]"
                      >
                        {l.label}
                      </span>
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#9187F2]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle
            className={
              overDarkHero
                ? "border-white/20 bg-white/10 text-white hover:border-white/35 hover:bg-white/20 hover:text-white"
                : undefined
            }
          />
          <Link
            to="/contact"
            className="hidden h-9 items-center gap-1.5 rounded-full bg-[#9187F2] px-4 text-sm font-semibold leading-none text-[#08080A] transition hover:bg-[#a39af6] sm:inline-flex"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full border lg:hidden transition-colors",
              overDarkHero
                ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                : "border-border bg-surface/60 text-foreground",
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[calc(100dvh-72px)] flex-col justify-between border-t border-border/60 bg-background/98 px-5 py-6 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        isActive
                          ? "bg-[#9187F2]/14 text-[#9187F2]"
                          : "text-foreground/80 hover:bg-accent hover:text-foreground",
                      )
                    }
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="border-t border-border/60 pt-5 pb-4">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#9187F2] px-6 py-3.5 text-sm font-semibold text-[#08080A] shadow-[0_8px_28px_rgba(145,135,242,0.28)] transition hover:bg-[#a39af6]"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Where Intelligence Meets Innovation.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
