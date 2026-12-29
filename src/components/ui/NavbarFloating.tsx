import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLenis } from "lenis/react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

const GLOW_SPRING = { stiffness: 260, damping: 28, mass: 0.4 };
const NAVBAR_SCROLL_OFFSET = -24;

interface NavbarFloatingProps {
  logo?: string;
  logoClassName?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const NavbarFloating = ({ navItems, ctaButton }: NavbarFloatingProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [glassHovered, setGlassHovered] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const glassRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const lenis = useLenis();
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToTop = (delay = 0, immediate = Boolean(shouldReduceMotion)) => {
    const run = () => {
      if (lenis) {
        lenis.scrollTo(0, { immediate });
      } else {
        window.scrollTo({
          top: 0,
          behavior: immediate ? "auto" : "smooth",
        });
      }
    };

    if (delay > 0) {
      window.setTimeout(run, delay);
    } else {
      run();
    }
  };

  const scrollToSection = (sectionId: string, delay = 50) => {
    window.setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      if (lenis) {
        lenis.scrollTo(element, {
          offset: NAVBAR_SCROLL_OFFSET,
          immediate: Boolean(shouldReduceMotion),
        });
      } else {
        const top = element.getBoundingClientRect().top + window.scrollY + NAVBAR_SCROLL_OFFSET;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
      }
    }, delay);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const isExternalLink = /^(https?:\/\/|www\.)/.test(href);
    const isEmailOrPhone = /^(mailto:|tel:)/.test(href);

    if (isExternalLink) {
      e.preventDefault();
      window.open(
        href.startsWith("www.") ? `https://${href}` : href,
        "_blank",
        "noopener,noreferrer",
      );
    } else if (isEmailOrPhone) {
      setMenuOpen(false);
      return;
    } else if (href.startsWith("/")) {
      e.preventDefault();
      const [path, hash] = href.split("#");
      const targetPath = path || "/";
      if (targetPath !== location.pathname) {
        navigate(targetPath);
        if (hash) {
          scrollToSection(hash, 180);
        } else {
          scrollToTop(0, true);
        }
      } else if (hash) {
        scrollToSection(hash, 50);
      } else {
        scrollToTop();
      }
    } else if (href.startsWith("#")) {
      e.preventDefault();
      scrollToSection(href.slice(1), 50);
    } else {
      e.preventDefault();
      scrollToSection(href, 50);
    }

    setMenuOpen(false);
  };

  const glareX = useMotionValue(28);
  const glareY = useMotionValue(18);
  const smoothGlareX = useSpring(glareX, GLOW_SPRING);
  const smoothGlareY = useSpring(glareY, GLOW_SPRING);

  const pointerPool = useMotionTemplate`radial-gradient(125% 160% at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.1) 30%, rgba(255, 255, 255, 0) 62%)`;
  const rimHighlight = useMotionTemplate`radial-gradient(95% 180% at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.48) 32%, rgba(255, 255, 255, 0.16) 62%, rgba(255, 255, 255, 0.26) 100%)`;

  const handleGlassMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!glassRef.current || window.innerWidth < 768) return;
    const rect = glassRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    glareX.set(Math.max(0, Math.min(100, px)));
    glareY.set(Math.max(0, Math.min(100, py)));
  };

  const handleGlassMouseLeave = () => {
    setGlassHovered(false);
    glareX.set(28);
    glareY.set(18);
  };

  const handleToggleMenu = () => {
    setMenuOpen((prev) => !prev);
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

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDownOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDownOutside);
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
              ref={glassRef}
              onMouseMove={handleGlassMouseMove}
              onMouseEnter={() => setGlassHovered(true)}
              onMouseLeave={handleGlassMouseLeave}
              style={{
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                boxShadow: glassHovered
                  ? "0 10px 26px -6px rgba(0, 0, 0, 0.24), 0 2px 8px rgba(0, 0, 0, 0.12), 0 0 20px rgba(255, 255, 255, 0.12)"
                  : "0 6px 20px -6px rgba(0, 0, 0, 0.18), 0 1px 4px rgba(0, 0, 0, 0.1)",
              }}
              className="relative z-10 flex items-center justify-center p-3 xl:p-3.5 rounded transition-[box-shadow] duration-300"
              onClick={(e) => {
                if (menuOpen && e.target === e.currentTarget) {
                  setMenuOpen(false);
                }
              }}
            >
              {/* Clear transparent liquid glass body */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.02) 48%, rgba(255, 255, 255, 0.06) 100%)",
                }}
              >
                {/* Subtle inner glass edge refraction */}
                <span
                  className="absolute inset-0 rounded-[inherit]"
                  style={{
                    boxShadow:
                      "inset 0 1px 1px rgba(255, 255, 255, 0.62), inset 0 -1px 1px rgba(255, 255, 255, 0.28), inset 1.5px 0 2px -1px rgba(255, 255, 255, 0.42), inset -1.5px 0 2px -1px rgba(255, 255, 255, 0.32)",
                  }}
                />

                {/* Delicate upper curved glass sheen */}
                <span
                  className="absolute inset-x-[2px] top-[1.5px] h-[46%] rounded-[inherit]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.06) 58%, rgba(255, 255, 255, 0) 100%)",
                    opacity: glassHovered ? 0.78 : 0.6,
                    transition: "opacity 260ms ease",
                  }}
                />

                {/* Subtle bottom caustic light bounce */}
                <span
                  className="absolute inset-x-3 bottom-[1px] h-[36%] rounded-[inherit]"
                  style={{
                    background:
                      "radial-gradient(85% 100% at 50% 100%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 74%)",
                  }}
                />

                {/* Pointer-tracking liquid specular pool */}
                <motion.span
                  className="absolute inset-0 rounded-[inherit] mix-blend-screen"
                  style={{
                    background: pointerPool,
                    opacity: glassHovered ? 0.85 : 0.35,
                    transition: "opacity 280ms ease",
                  }}
                />
              </span>

              {/* Crisp neutral glass rim (1px specular ring) */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px]"
                style={{
                  background: rimHighlight,
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  opacity: glassHovered ? 1 : 0.82,
                  transition: "opacity 260ms ease",
                }}
              />

              {/* Hairline secondary glass highlight edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit]"
                style={{
                  boxShadow: "inset 0 0 0 0.5px rgba(255, 255, 255, 0.32)",
                }}
              />

              <div className="relative z-10 flex items-center justify-center shrink-0">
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
                          onClick={(e) => handleNavClick(e, item.href)}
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
