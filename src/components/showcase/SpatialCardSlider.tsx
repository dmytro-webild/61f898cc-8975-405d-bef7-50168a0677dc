"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ChevronLeft, ChevronRight, ExternalLink, Play, X } from "lucide-react";
import { cls } from "@/lib/utils";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(CustomEase);

export type SpatialCardItem = {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  embedUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
  embedAspect?: "vertical" | "video";
};

export type SpatialCardSliderProps = {
  items: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const SpatialCardSlider = ({
  items,
  curve = 22,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Carousel",
  className,
}: SpatialCardSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const hoveredRef = useRef(false);
  const itemsRef = useRef(items);
  const [active, setActive] = useState(0);
  const [activeEmbed, setActiveEmbed] = useState<SpatialCardItem | null>(null);
  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    if (!activeEmbed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveEmbed(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeEmbed]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0, moved: false };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.5 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      drag.moved = false;
      stage.dataset.dragging = "true";
    };

    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      if (Math.abs(event.clientX - drag.x) > 6) drag.moved = true;
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };

    const onUp = (event: PointerEvent) => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      if (!drag.moved) {
        const hit = document.elementFromPoint(event.clientX, event.clientY);
        const cardEl = hit?.closest<HTMLDivElement>("[data-spatial-index]");
        if (cardEl) {
          const clickedIdx = Number(cardEl.dataset.spatialIndex);
          if (!Number.isNaN(clickedIdx)) {
            let offset = wrap(clickedIdx - state.pos, count);
            if (offset > count / 2) offset -= count;
            if (Math.abs(Math.round(offset)) >= 1) {
              tweenTo(Math.round(state.pos) + Math.round(offset), 0.9);
              return;
            }
            const trigger = hit?.closest("[data-embed-trigger]");
            const item = itemsRef.current[clickedIdx % total];
            if (trigger && item?.embedUrl) {
              setActiveEmbed(item);
              return;
            }
          }
        }
      }
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    const timer =
      autoplay > 0 && !reduce
        ? window.setInterval(() => {
            if (visible && !hoveredRef.current && !drag.on && !gsap.isTweening(state) && !document.hidden) {
              goRef.current(1);
            }
          }, autoplay * 1000)
        : 0;

    measure();
    render();
    observer.observe(stage);
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goRef.current(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goRef.current(1);
    }
  };

  if (!total) return null;

  return (
    <div
      ref={bleedRef}
      className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none"
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
        className={cls(
          "flex w-full flex-col items-center gap-4 md:gap-6 overflow-x-clip outline-none focus-visible:ring-2 focus-visible:ring-background-accent/40",
          className
        )}
      >
        <div
          ref={stageRef}
          data-demo-stage
          data-dragging="false"
          className="grid w-full cursor-grab touch-pan-y select-none place-items-center py-12 md:py-16 lg:py-20 [perspective:160em] data-[dragging=true]:cursor-grabbing"
        >
          {cards.map((item, i) => (
            <div
              key={`${item.title}-${i}`}
              data-spatial-index={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              aria-hidden={i % total !== active || i >= total ? true : undefined}
              className="card flex h-full w-[16rem] sm:w-[18.5rem] md:w-[21rem] lg:w-[23rem] flex-col gap-3 xl:gap-3.5 2xl:gap-4 rounded p-3 xl:p-3.5 2xl:p-4 text-foreground will-change-transform [grid-area:1/1]"
            >
              <div className="relative aspect-6/7 w-full overflow-hidden rounded-[calc(var(--radius)*0.65)] bg-secondary-cta/40 shadow shadow-foreground/5">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title}
                  draggable={false}
                  loading={i < total ? "eager" : "lazy"}
                  decoding="async"
                  referrerPolicy={item.imageSrc.includes("cdninstagram.com") ? "no-referrer" : undefined}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
                {item.embedUrl && (
                  <button
                    type="button"
                    data-embed-trigger
                    aria-label={`${item.title} abspielen`}
                    tabIndex={i % total === active && i < total ? 0 : -1}
                    onClick={(event) => {
                      if (event.detail === 0) setActiveEmbed(item);
                    }}
                    className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-foreground/15 transition-colors duration-300 hover:bg-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-cta-text"
                  >
                    <span className="flex size-14 items-center justify-center rounded-full bg-background/85 text-foreground shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                      <Play className="ml-0.5 size-6 fill-current" strokeWidth={1.75} />
                    </span>
                  </button>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-2 xl:p-2.5 text-left">
                <h3 className="text-xl md:text-2xl font-semibold leading-tight text-foreground">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-sm md:text-base leading-snug text-foreground/60">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 md:gap-5">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            aria-label={prevLabel}
            className="card inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded px-4 md:px-5 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
          >
            <ChevronLeft className="size-4 text-foreground" strokeWidth={2} />
            <span>{prevLabel}</span>
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Slide navigation">
            {items.map((item, i) => (
              <button
                key={`dot-${item.title}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={item.title}
                onClick={() => goToRef.current(i)}
                className={cls(
                  "h-2 cursor-pointer rounded-full transition-all duration-300",
                  i === active
                    ? "w-6 bg-background-accent"
                    : "w-2 bg-foreground/25 hover:bg-foreground/45"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goRef.current(1)}
            aria-label={nextLabel}
            className="primary-button inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded px-4 md:px-5 text-sm font-medium text-primary-cta-text transition-opacity hover:opacity-90"
          >
            <span>{nextLabel}</span>
            <ChevronRight className="size-4 text-primary-cta-text" strokeWidth={2} />
          </button>
        </div>
      </div>

      {activeEmbed?.embedUrl &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeEmbed.title}
            data-lenis-prevent
            onClick={() => setActiveEmbed(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/75 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className={cls(
                "flex w-full flex-col overflow-hidden rounded-[var(--radius)] border border-foreground/10 bg-background shadow-2xl",
                activeEmbed.embedAspect === "video" ? "max-w-4xl" : "max-w-[420px]"
              )}
            >
              <div className="flex items-center justify-between gap-3 border-b border-foreground/10 px-4 py-3">
                <h3 className="truncate text-base font-semibold text-foreground">
                  {activeEmbed.title}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  {activeEmbed.externalUrl && (
                    <a
                      href={activeEmbed.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-foreground/70 transition-colors hover:bg-secondary-cta/60 hover:text-foreground"
                    >
                      <span>{activeEmbed.externalLabel ?? "Instagram"}</span>
                      <ExternalLink className="size-3.5" strokeWidth={2} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveEmbed(null)}
                    aria-label="Schließen"
                    className="flex size-8 cursor-pointer items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-secondary-cta/60 hover:text-foreground"
                  >
                    <X className="size-4" strokeWidth={2} />
                  </button>
                </div>
              </div>
              {activeEmbed.embedAspect === "video" ? (
                <div className="aspect-video w-full bg-foreground">
                  <iframe
                    src={activeEmbed.embedUrl}
                    title={activeEmbed.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                    className="block h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="max-h-[78vh] w-full overflow-y-auto bg-background">
                  <iframe
                    src={activeEmbed.embedUrl}
                    title={activeEmbed.title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    className="block h-[680px] w-full border-0"
                  />
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default SpatialCardSlider;
