import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

interface NavbarFloatingProps {
  logo?: string;
  logoClassName?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const formatTimecode = (totalSeconds: number) => {
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${hours}:${minutes}:${seconds}`;
};

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, onClose?: () => void) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  onClose?.();
};

const NavbarFloating = ({ navItems, ctaButton }: NavbarFloatingProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const navRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleToggleMenu = () => {
    setMenuOpen((prev) => {
      if (!prev) setElapsedSeconds(0);
      return !prev;
    });
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handlePointerDownOutside = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const intervalId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDownOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDownOutside);
      window.clearInterval(intervalId);
    };
  }, [menuOpen]);

  return (
    <>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-999 bg-foreground"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <nav
        ref={navRef}
        data-section="navbar"
        className="fixed z-1000 top-5 left-1/2 -translate-x-1/2 w-content-width pointer-events-none"
      >
        <div className="flex flex-col items-center">
          <div className="relative flex items-center justify-center pointer-events-auto">
            <div
              className="relative z-10 flex items-center justify-center p-3 xl:p-3.5 rounded backdrop-blur-sm card"
              onClick={(e) => {
                if (menuOpen && e.target === e.currentTarget) {
                  setMenuOpen(false);
                }
              }}
            >
              <div className="relative flex items-center justify-center shrink-0">
                <AnimatePresence>
                  {menuOpen && !shouldReduceMotion && (
                    <motion.span
                      key="rec-shutter-burst"
                      aria-hidden="true"
                      initial={{ scale: 0.95, opacity: 0.85 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#E80415]"
                    />
                  )}
                  {menuOpen && !shouldReduceMotion && (
                    <motion.span
                      key="rec-live-pulse"
                      aria-hidden="true"
                      initial={{ scale: 1, opacity: 0 }}
                      animate={{ scale: [1, 1.38, 1.38], opacity: [0.55, 0, 0] }}
                      exit={{ opacity: 0, scale: 1, transition: { duration: 0.2 } }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", times: [0, 0.75, 1] }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#E80415]/80"
                    />
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
                  aria-expanded={menuOpen}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 520, damping: 28 }}
                  className="relative z-10 flex items-center justify-center shrink-0 size-9 p-0 rounded-full cursor-pointer bg-[#242424] border-2 border-white ring-1 ring-foreground/15 shadow-[0_8px_24px_color-mix(in_srgb,var(--color-foreground)_18%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  onClick={handleToggleMenu}
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      width: menuOpen ? 14 : 26,
                      height: menuOpen ? 14 : 26,
                      borderRadius: menuOpen ? 4 : 13,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 460,
                            damping: 24,
                            mass: 0.7,
                          }
                    }
                    className="block shrink-0 bg-[#E80415] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                  />
                </motion.button>
              </div>
            </div>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  key="rec-timer"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -8, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -6, scale: 0.94 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-full ml-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#242424]/90 border border-white/20 text-white shadow-sm pointer-events-none select-none whitespace-nowrap"
                  aria-hidden="true"
                >
                  <motion.span
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0.25, 1] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                    className="size-1.5 rounded-full bg-[#E80415] shrink-0"
                  />
                  <span className="font-mono text-xs leading-none tracking-wider tabular-nums">
                    {formatTimecode(elapsedSeconds)}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0, y: -6 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.625, 0.05, 0, 1] }
                }
                className="w-full md:w-1/2 mt-3 overflow-hidden rounded backdrop-blur-sm card pointer-events-auto"
              >
                <div className="flex flex-col gap-3 xl:gap-4 2xl:gap-5 p-3 xl:p-4 2xl:p-5">
                  <div className="px-3 xl:px-4 2xl:px-5 py-0 md:py-1 2xl:py-2 rounded card">
                    {navItems.map((item, index) => (
                      <div key={item.name}>
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.href, () => setMenuOpen(false))}
                          className="group flex items-center justify-between py-3 w-full"
                        >
                          <span className="text-xl md:text-2xl font-medium text-foreground group-hover:ml-3 transition-[margin] duration-300">
                            {item.name}
                          </span>
                          <ArrowUpRight
                            className="h-(--text-xl) md:h-(--text-2xl) w-auto text-foreground group-hover:rotate-45 group-hover:mr-3 transition-all duration-300"
                            strokeWidth={2}
                          />
                        </a>
                        {index < navItems.length - 1 && (
                          <div className="h-px bg-accent/50" />
                        )}
                      </div>
                    ))}
                  </div>

                  <Button
                    text={ctaButton.text}
                    href={ctaButton.href}
                    variant="primary"
                    animate={false}
                    className="w-full"
                    onClick={() => setMenuOpen(false)}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  );
};

export default NavbarFloating;
