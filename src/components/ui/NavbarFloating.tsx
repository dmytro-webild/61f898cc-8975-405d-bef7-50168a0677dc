import { useState, useEffect, useLayoutEffect, useRef, useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLenis } from "lenis/react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  useReducedMotion,
} from "motion/react";
import GlassSurface from "@/components/library/osmo/effects/GlassSurface";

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
  const [heroAtTop, setHeroAtTop] = useState(
    () => typeof window !== "undefined" && window.location.pathname === "/",
  );
  const [activeHref, setActiveHref] = useState<string | null>(navItems[0]?.href ?? null);
  const navRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const lastOffsetRef = useRef<number | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticScrollTimerRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();

  const allItems = useMemo(
    () => [
      ...navItems,
      { name: ctaButton.text.trim(), href: ctaButton.href },
    ],
    [navItems, ctaButton.text, ctaButton.href],
  );

  const resolveActiveHref = useCallback((): string | null => {
    if (location.pathname.startsWith("/fotos")) {
      return navItems.find((item) => item.href.includes("#foto"))?.href ?? null;
    }
    if (location.pathname !== "/") {
      return null;
    }

    const ctaHashIndex = ctaButton.href.indexOf("#");
    const ctaId = ctaHashIndex >= 0 ? ctaButton.href.slice(ctaHashIndex + 1) : null;
    if (ctaId && document.getElementById(ctaId)) {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        return ctaButton.href;
      }
    }

    const probeY = window.innerHeight * 0.35;
    const hashItems = allItems
      .map((item) => {
        const hashIndex = item.href.indexOf("#");
        const id = hashIndex >= 0 ? item.href.slice(hashIndex + 1) : null;
        return { href: item.href, id };
      })
      .filter((entry): entry is { href: string; id: string } => Boolean(entry.id));

    for (let i = hashItems.length - 1; i >= 0; i--) {
      const el = document.getElementById(hashItems[i].id);
      if (el && el.getBoundingClientRect().top <= probeY) {
        return hashItems[i].href;
      }
    }

    const homeItem = navItems.find(
      (item) => item.href === "/" || item.href === "/#hero" || item.href === "#hero",
    );
    return homeItem?.href ?? navItems[0]?.href ?? null;
  }, [allItems, ctaButton.href, location.pathname, navItems]);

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
      const initialHome = location.pathname === "/" && window.scrollY < 100;
      setOnDarkSurface(initialHome);
      setHeroAtTop(initialHome);
    } else {
      const heroRect = hero.getBoundingClientRect();
      const transition = document.getElementById("hero-transition");
      let heroBottom = heroRect.bottom;
      if (transition && transition.children.length > 0) {
        const slats = transition.children;
        const rowHeight = transition.getBoundingClientRect().height / slats.length;
        for (let i = 0; i < slats.length; i++) {
          const slatRect = slats[i].getBoundingClientRect();
          if (slatRect.height >= rowHeight * 0.5 && slatRect.top < heroBottom) {
            heroBottom = slatRect.top;
          }
        }
      }
      const overHero = probeY >= heroRect.top && probeY <= heroBottom;

      const contact = document.getElementById("contact");
      const contactRect = contact?.getBoundingClientRect();
      const overContact = Boolean(
        contactRect && probeY >= contactRect.top && probeY <= contactRect.bottom,
      );

      setOnDarkSurface(overHero || overContact);
      setHeroAtTop(heroRect.top <= 1 && heroBottom > 0);
    }

    if (!isProgrammaticScrollRef.current) {
      const nextActive = resolveActiveHref();
      setActiveHref((prev) => (prev === nextActive ? prev : nextActive));
    }
  }, [location.pathname, resolveActiveHref]);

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
    if (!isProgrammaticScrollRef.current) {
      setActiveHref(resolveActiveHref());
    }
  }, [location.pathname, resolveActiveHref]);

  useEffect(() => {
    return () => {
      if (programmaticScrollTimerRef.current !== null) {
        window.clearTimeout(programmaticScrollTimerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    const rootStyles = getComputedStyle(document.documentElement);
    const accent = rootStyles.getPropertyValue("--background-accent").trim() || "#9e0001";
    const bg = rootStyles.getPropertyValue("--background").trim() || "#fafaf9";
    const color = heroAtTop ? accent : bg;

    document.documentElement.dataset.heroTop = heroAtTop ? "true" : "false";
    document.documentElement.style.backgroundColor = "";

    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", color);
  }, [heroAtTop]);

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
      setMenuOpen(false);
      return;
    }

    if (isEmailOrPhone) {
      setMenuOpen(false);
      return;
    }

    e.preventDefault();
    if (allItems.some((item) => item.href === href)) {
      setActiveHref(href);
      isProgrammaticScrollRef.current = true;
      if (programmaticScrollTimerRef.current !== null) {
        window.clearTimeout(programmaticScrollTimerRef.current);
      }
      programmaticScrollTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        programmaticScrollTimerRef.current = null;
      }, 1200);
    }

    if (href.startsWith("/")) {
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
      scrollToSection(href.slice(1), 50);
    } else {
      scrollToSection(href, 50);
    }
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
      {heroAtTop && (
        <div
          aria-hidden="true"
          className="fixed inset-x-0 top-0 z-999 h-[env(safe-area-inset-top)] pointer-events-none bg-background-accent"
        />
      )}
      <nav
        ref={navRef}
        data-section="navbar"
        data-surface={onDarkSurface ? "dark" : "light"}
        className="fixed z-1000 top-[calc(1.25rem+env(safe-area-inset-top))] left-1/2 -translate-x-1/2 w-fit max-w-[calc(100vw-0.5rem)] md:max-w-[calc(100vw-1rem)] pointer-events-none"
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
              className={`relative z-10 flex items-center justify-center shrink-0 size-8 md:size-10 p-0 rounded-full cursor-pointer bg-transparent border-2 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 after:content-[''] after:absolute after:-inset-1.5 md:after:hidden ${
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
                  width: menuOpen ? "42%" : "72%",
                  height: menuOpen ? "42%" : "72%",
                  borderRadius: menuOpen ? "25%" : "50%",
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
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
              }
              style={{ transformOrigin: "top center" }}
              className="mt-3 flex items-center justify-center max-w-[calc(100vw-0.5rem)] md:max-w-[calc(100vw-1rem)] pointer-events-auto"
            >
              <GlassSurface
                blur="1em"
                tone={onDarkSurface ? "dark" : "light"}
                className={`max-w-[calc(100vw-0.75rem)] md:max-w-[calc(100vw-1.5rem)] rounded-full transition-[box-shadow,border-color,background-color] duration-300 ${
                  onDarkSurface
                    ? "border border-white/25 shadow-[0_18px_44px_-14px_rgba(0,0,0,0.38),0_4px_14px_rgba(0,0,0,0.16)]"
                    : "bg-foreground/[0.055] border border-foreground/12 shadow-[0_14px_40px_-14px_rgba(12,10,9,0.22),0_4px_12px_rgba(12,10,9,0.08)]"
                }`}
                contentClassName="w-auto max-w-full"
              >
                <LayoutGroup id="navbar-glass-tabs">
                  <div className="isolate flex flex-nowrap items-center justify-center gap-0 min-[400px]:gap-0.5 md:gap-1 p-1 sm:p-1.5 max-w-full">
                    {allItems.map((item) => {
                      const isActive = activeHref === item.href;
                      return (
                        <a
                          key={`${item.name}-${item.href}`}
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={(e) => handleNavClick(e, item.href)}
                          className={`relative flex items-center justify-center px-1 min-[340px]:px-1.5 min-[390px]:px-2 min-[430px]:px-2.5 sm:px-3 md:px-3.5 lg:px-4 py-2 text-[10px] min-[360px]:text-[11px] min-[430px]:text-[11.5px] sm:text-[13px] min-[769px]:text-base font-medium leading-none whitespace-nowrap shrink-0 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
                            isActive
                              ? onDarkSurface
                                ? "text-foreground focus-visible:outline-foreground"
                                : "text-primary-cta-text focus-visible:outline-primary-cta-text"
                              : onDarkSurface
                                ? "text-white/85 hover:text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.18)] focus-visible:outline-white"
                                : "text-foreground/72 hover:text-foreground focus-visible:outline-foreground"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="navbar-active-pill"
                              aria-hidden="true"
                              transition={
                                shouldReduceMotion
                                  ? { duration: 0 }
                                  : {
                                      type: "spring",
                                      stiffness: 420,
                                      damping: 34,
                                      mass: 0.85,
                                    }
                              }
                              className={`absolute inset-0 z-0 rounded-full transition-colors duration-300 ${
                                onDarkSurface
                                  ? "bg-white shadow-[0_4px_14px_rgba(0,0,0,0.18)]"
                                  : "bg-primary-cta shadow-[0_4px_14px_color-mix(in_srgb,var(--color-primary-cta)_32%,transparent)]"
                              }`}
                            />
                          )}
                          <span className="relative z-10">{item.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </LayoutGroup>
              </GlassSurface>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      </nav>
    </>
  );
};

export default NavbarFloating;
