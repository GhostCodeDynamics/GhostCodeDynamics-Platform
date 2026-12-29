import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Outlet, useLocation } from "react-router";
import { ThemeProvider } from "../components/ThemeProvider";
import { ScrollProgress } from "../components/ScrollProgress";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function RootLayout() {
  const { pathname } = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="relative flex min-h-dvh flex-col">
          <ScrollProgress />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
