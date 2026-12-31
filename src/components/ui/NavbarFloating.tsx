import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLenis } from "lenis/react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

const NAVBAR_SCROLL_OFFSET = -24;
const HERO_REC_SLOT_ID = "hero-rec-slot";
const HERO_REC_SLOT_EVENT = "webild:hero-rec-slot";

interface NavbarFloatingProps {
  logo?: string;
  logoClassName?: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const NavbarFloating = ({ navItems, ctaButton }: NavbarFloatingProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [onDarkSurface, setOnDarkSurface] = useState(true);
  const [menuMaxHeight, setMenuMaxHeight] = useState<number | undefined>(undefined);
  const navRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuOpenRef = useRef(menuOpen);
  const lastOffsetRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  const updatePositionAndSurface = useCallback(() => {
    const nav = navRef.current;
    const inner = innerRef.current;
    const button = buttonRef.current;
    const baseTop = nav ? nav.getBoundingClientRect().top : 20;
    const buttonHeight = button ? button.offsetHeight : 40;
    const slot = document.getElementById(HERO_REC_SLOT_ID);

    let offsetY = 0;
    if (slot) {
      const slotRect = slot.getBoundingClientRect();
      const desiredTop = slotRect.top + (slotRect.height - buttonHeight) / 2;
      offsetY = Math.max(0, desiredTop - baseTop);
    }

    if (inner && lastOffsetRef.current !== offsetY) {
      inner.style.transform = `translate3d(0, ${offsetY}px, 0)`;
      lastOffsetRef.current = offsetY;
    }

    const probeY = baseTop + offsetY + buttonHeight / 2;
    const hero = document.getElementById("hero");

    if (!hero) {
      setOnDarkSurface(location.pathname === "/" && window.scrollY < 100);
    } else {
      const heroRect = hero.getBoundingClientRect();
      const transition = document.getElementById("hero-transition");
      const heroBottom = transition
        ? transition.getBoundingClientRect().top + transition.getBoundingClientRect().height * 0.62
        : heroRect.bottom;
      const overHero = probeY >= heroRect.top && probeY <= heroBottom;

      const contact = document.getElementById("contact");
      const contactRect = contact?.getBoundingClientRect();
      const overContact = Boolean(
        contactRect && probeY >= contactRect.top && probeY <= contactRect.bottom,
      );

      setOnDarkSurface(overHero || overContact);
    }

    if (menuOpenRef.current) {
      const available = Math.max(180, Math.floor(window.innerHeight - (baseTop + offsetY + buttonHeight) - 24));
      setMenuMaxHeight((prev) => (prev === available ? prev : available));
    }
  }, [location.pathname]);

  const scheduleUpdate = useCallback(() => {
    updatePositionAndSurface();
    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      updatePositionAndSurface();
    });
  }, [updatePositionAndSurface]);

  const lenis = useLenis(() => {
    scheduleUpdate();
  });

  useLayoutEffect(() => {
    updatePositionAndSurface();

    const handleSlotEvent = () => {
      updatePositionAndSurface();
    };

    window.addEventListener(HERO_REC_SLOT_EVENT, handleSlotEvent);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener(HERO_REC_SLOT_EVENT, handleSlotEvent);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver?.disconnect();
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [location.pathname, updatePositionAndSurface, scheduleUpdate]);

  useLayoutEffect(() => {
    if (menuOpen) {
      updatePositionAndSurface();
    }
  }, [menuOpen, updatePositionAndSurface]);

  useEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement);
    const accent = rootStyles.getPropertyValue("--background-accent").trim() || "#9e0001";
    const bg = rootStyles.getPropertyValue("--background").trim() || "#fafaf9";
    const color = onDarkSurface ? accent : bg;

    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", color);
    document.documentElement.style.backgroundColor = color;
  }, [onDarkSurface]);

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
        className="fixed z-1000 top-[calc(1.25rem+env(safe-area-inset-top))] left-1/2 -translate-x-1/2 w-content-width pointer-events-none"
      >
        <div ref={innerRef} className="flex flex-col items-center will-change-transform">
          <div className="relative flex items-center justify-center pointer-events-auto">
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
                ref={buttonRef}
                type="button"
                aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
                aria-expanded={menuOpen}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                transition={{ type: "spring", stiffness: 520, damping: 28 }}
                className={`relative z-10 flex items-center justify-center shrink-0 size-10 p-0 rounded-full cursor-pointer bg-transparent border-2 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  onDarkSurface
                    ? "border-white focus-visible:outline-white"
                    : "border-foreground/85 focus-visible:outline-foreground"
                }`}
                onClick={handleToggleMenu}
              >
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    width: menuOpen ? 15 : 26,
                    height: menuOpen ? 15 : 26,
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
                  className={`block shrink-0 bg-[#E80415] ${
                    onDarkSurface ? "shadow-[0_1px_4px_rgba(0,0,0,0.22)]" : ""
                  }`}
                />
              </motion.button>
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
                <div
                  style={menuMaxHeight !== undefined ? { maxHeight: menuMaxHeight } : undefined}
                  className="flex flex-col gap-3 xl:gap-4 2xl:gap-5 p-3 xl:p-4 2xl:p-5 overflow-y-auto"
                >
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
