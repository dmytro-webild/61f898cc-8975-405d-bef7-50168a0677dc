"use client";

import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cls } from "@/lib/utils";

const EASE = [0.65, 0, 0.35, 1] as const;
const DURATION = 0.65;
const GAP = 10;
const ACTIVE_SIZE_DESKTOP = 0.62;
const ACTIVE_SIZE_MOBILE = 0.54;
const INTRO_EASE = [0.16, 1, 0.3, 1] as const;

export type ExpandingPanelItem = {
  title?: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  imagePosition?: string;
} & (
  | { imageSrc: string; imageAlt: string; videoSrc?: never }
  | { videoSrc: string; imageSrc?: never; imageAlt?: never }
);

interface ExpandingPanelSliderProps {
  items: ExpandingPanelItem[];
  intro?: boolean;
  shade?: "blur" | "gradient";
  panelsClassName?: string;
  ariaLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  onActiveChange?: (index: number) => void;
}

function readSiteRadiusPx(): number {
  if (typeof window === "undefined") return 24;
  const styles = getComputedStyle(document.documentElement);
  const raw = styles.getPropertyValue("--radius").trim();
  if (!raw) return 24;
  const value = parseFloat(raw);
  if (Number.isNaN(value)) return 24;
  if (raw.endsWith("rem")) {
    const rootFontSize = parseFloat(styles.fontSize) || 16;
    return Math.round(value * rootFontSize);
  }
  return Math.round(value);
}

const ExpandingPanelSlider = ({
  items,
  intro = true,
  shade = "gradient",
  panelsClassName,
  ariaLabel = "Bildergalerie",
  prevLabel = "Zurück",
  nextLabel = "Weiter",
  onActiveChange,
}: ExpandingPanelSliderProps) => {
  const navigate = useNavigate();
  const viewportRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [isVertical, setIsVertical] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768,
  );
  const [radiusPx, setRadiusPx] = useState(24);
  const [activeIndex, setActiveIndex] = useState(0);
  const isInView = useInView(viewportRef, { once: true, margin: "0px 0px -15% 0px" });
  const reduceMotion = useReducedMotion() || !intro;
  const isShown = isInView || !!reduceMotion;
  const count = items.length;
  const isDense = count > 6;
  const effectivePanelsClassName =
    panelsClassName ??
    (isDense
      ? "h-[42rem] sm:h-[44rem] md:h-[30rem] lg:h-[34rem] xl:h-[37rem]"
      : "h-[36rem] sm:h-[40rem] md:h-[30rem] lg:h-[34rem] xl:h-[37rem]");

  useEffect(() => onActiveChange?.(activeIndex), [activeIndex, onActiveChange]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const update = () => {
      setSize({ width: viewport.offsetWidth, height: viewport.offsetHeight });
      setIsVertical(window.innerWidth < 768);
      setRadiusPx(readSiteRadiusPx());
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  if (count === 0) return null;

  const length = isVertical ? size.height : size.width;
  const gap = isDense ? (isVertical ? 6 : 8) : GAP;
  const activeShare = isVertical
    ? isDense
      ? 0.44
      : ACTIVE_SIZE_MOBILE
    : isDense
      ? 0.52
      : ACTIVE_SIZE_DESKTOP;
  const staggerStep = isDense ? 0.05 : 0.08;
  const slideSize = length * activeShare;
  const narrowSize = Math.max(
    0,
    (length - slideSize - (count - 1) * gap) / Math.max(1, count - 1),
  );

  let start = 0;
  const slots = items.map((_, index) => {
    const slotSize = index === activeIndex ? slideSize : narrowSize;
    const slot = {
      offset: start + slotSize / 2 - slideSize / 2,
      clip: Math.max(0, (slideSize - slotSize) / 2),
    };
    start += slotSize + gap;
    return slot;
  });

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + count) % count);
    } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % count);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full outline-none focus-visible:ring-2 focus-visible:ring-background-accent/40 rounded-[var(--radius)]"
    >
      <div
        ref={viewportRef}
        className={cls("relative w-full overflow-hidden", effectivePanelsClassName)}
      >
        {size.width > 0 &&
          size.height > 0 &&
          items.map((item, index) => {
            const isActive = index === activeIndex;
            const hasCopy = Boolean(item.title || item.description || item.href);
            const itemKey = item.imageSrc ?? item.videoSrc ?? `panel-${index}`;
            const label = item.title
              ? `${item.title} (${index + 1} von ${count})`
              : item.imageAlt ?? `Foto ${index + 1} von ${count}`;

            return (
              <motion.div
                key={itemKey}
                role="group"
                aria-roledescription="slide"
                aria-label={label}
                aria-current={isActive ? "true" : undefined}
                onClick={() => {
                  if (isActive && item.href) {
                    navigate(item.href);
                  } else {
                    setActiveIndex(index);
                  }
                }}
                initial={false}
                animate={
                  isVertical
                    ? {
                        x: 0,
                        y: slots[index].offset,
                        clipPath: `inset(${slots[index].clip}px 0px round ${radiusPx}px)`,
                      }
                    : {
                        x: slots[index].offset,
                        y: 0,
                        clipPath: `inset(0px ${slots[index].clip}px round ${radiusPx}px)`,
                      }
                }
                transition={{ duration: reduceMotion ? 0 : DURATION, ease: EASE }}
                style={{
                  width: isVertical ? "100%" : slideSize,
                  height: isVertical ? slideSize : "100%",
                  zIndex: isActive ? 10 : 5,
                }}
                className="group absolute top-0 left-0 overflow-hidden select-none cursor-pointer will-change-transform bg-card"
              >
                <motion.div
                  initial={reduceMotion ? false : { y: "100%" }}
                  animate={isShown ? { y: "0%" } : undefined}
                  transition={{ duration: 1.1, ease: INTRO_EASE, delay: index * staggerStep }}
                  className="absolute inset-0 overflow-hidden"
                >
                  <motion.div
                    initial={reduceMotion ? false : { scale: 1.25 }}
                    animate={isShown ? { scale: 1 } : undefined}
                    transition={{ duration: 1.4, ease: INTRO_EASE, delay: index * staggerStep }}
                    className="absolute inset-0"
                  >
                    {item.videoSrc ? (
                      <video
                        src={item.videoSrc}
                        className="absolute inset-0 w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                      />
                    ) : (
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        draggable={false}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        style={
                          item.imagePosition
                            ? { objectPosition: item.imagePosition }
                            : undefined
                        }
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                  </motion.div>

                  {!isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-foreground/15 transition-colors duration-300 group-hover:bg-foreground/0"
                    />
                  )}

                  {hasCopy && (
                    <>
                      <div
                        className={cls(
                          "pointer-events-none absolute -inset-x-px -bottom-px h-2/5",
                          shade === "blur"
                            ? "backdrop-blur-xl mask-[linear-gradient(to_bottom,transparent,black_60%)]"
                            : "bg-gradient-to-t from-foreground/75 via-foreground/25 to-transparent",
                        )}
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 xl:p-7 2xl:p-8">
                        <motion.div
                          initial={false}
                          animate={{
                            opacity: isActive && isShown ? 1 : 0,
                            y: isActive && isShown ? "0em" : "0.25em",
                          }}
                          transition={{
                            duration: 0.3,
                            ease: [0.645, 0.045, 0.355, 1],
                            delay: isActive ? 0.35 : 0,
                          }}
                          className="flex flex-wrap items-end justify-between gap-3 text-primary-cta-text"
                        >
                          <div className="flex flex-col gap-1">
                            {item.title && (
                              <h3 className="text-2xl md:text-3xl 2xl:text-4xl font-semibold leading-tight">
                                {item.title}
                              </h3>
                            )}
                            {item.description && (
                              <p className="max-w-md text-sm md:text-base 2xl:text-lg leading-snug text-balance">
                                {item.description}
                              </p>
                            )}
                          </div>
                          {item.href && (
                            <Link
                              to={item.href}
                              tabIndex={isActive ? 0 : -1}
                              onClick={(event) => event.stopPropagation()}
                              aria-label={`${item.title ?? "Kapitel"} – ${item.linkLabel ?? "Galerie ansehen"}`}
                              className={cls(
                                "group/link inline-flex items-center gap-1.5 rounded-full bg-background/18 border border-background/30 backdrop-blur-md px-4 py-2 text-sm font-medium text-primary-cta-text transition-colors hover:bg-background/30 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                                !isActive && "pointer-events-none",
                              )}
                            >
                              <span>{item.linkLabel ?? "Galerie ansehen"}</span>
                              <ArrowUpRight
                                className="size-4 transition-transform duration-300 group-hover/link:rotate-45"
                                strokeWidth={2}
                                aria-hidden="true"
                              />
                            </Link>
                          )}
                        </motion.div>
                      </div>
                    </>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
      </div>

      <motion.nav
        aria-label={`${ariaLabel} Navigation`}
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={isShown ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: INTRO_EASE, delay: count * staggerStep + 0.15 }}
        className="flex items-center justify-center gap-2 sm:gap-4 md:gap-5 mt-8"
      >
        <button
          type="button"
          onClick={() => setActiveIndex((index) => (index - 1 + count) % count)}
          aria-label={prevLabel}
          className="card inline-flex h-10 w-10 sm:w-auto cursor-pointer items-center justify-center gap-1.5 rounded px-0 sm:px-4 md:px-5 text-sm font-medium text-foreground transition-opacity hover:opacity-80 shrink-0"
        >
          <ChevronLeft className="size-4 text-foreground" strokeWidth={2} />
          <span className="hidden sm:inline">{prevLabel}</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Foto Auswahl">
          {items.map((item, i) => (
            <button
              key={`dot-${item.imageSrc ?? item.videoSrc ?? i}`}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={item.title ?? `Foto ${i + 1}`}
              onClick={() => setActiveIndex(i)}
              className={cls(
                "h-2 cursor-pointer rounded-full transition-all duration-300",
                i === activeIndex
                  ? "w-6 bg-background-accent"
                  : "w-2 bg-foreground/25 hover:bg-foreground/45",
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex((index) => (index + 1) % count)}
          aria-label={nextLabel}
          className="primary-button inline-flex h-10 w-10 sm:w-auto cursor-pointer items-center justify-center gap-1.5 rounded px-0 sm:px-4 md:px-5 text-sm font-medium text-primary-cta-text transition-opacity hover:opacity-90 shrink-0"
        >
          <span className="hidden sm:inline">{nextLabel}</span>
          <ChevronRight className="size-4 text-primary-cta-text" strokeWidth={2} />
        </button>
      </motion.nav>
    </div>
  );
};

export default ExpandingPanelSlider;
