"use client";

import type { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface GlassSurfaceProps {
  children?: ReactNode;
  blur?: string;
  tone?: "dark" | "light";
  className?: string;
  contentClassName?: string;
}

const white = (pct: number) => `color-mix(in srgb, white ${pct}%, transparent)`;
const ink = (pct: number) => `color-mix(in srgb, var(--color-foreground) ${pct}%, transparent)`;

const GlassSurface = ({
  children,
  blur = "0.75em",
  tone = "dark",
  className,
  contentClassName,
}: GlassSurfaceProps) => {
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-[50em]",
        isLight ? "text-foreground" : "text-white",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]"
        style={{
          backdropFilter: `saturate(120%) blur(${blur})`,
          WebkitBackdropFilter: `saturate(120%) blur(${blur})`,
        }}
      >
        <div
          className="absolute inset-0 rounded-[inherit]"
          style={{
            backgroundColor: isLight
              ? "color-mix(in srgb, var(--color-background) 68%, transparent)"
              : white(12),
          }}
        />
        <div
          className="absolute inset-0 rounded-[inherit] bg-current mix-blend-color-burn"
          style={{ opacity: isLight ? 0.03 : 0.05 }}
        />
        <div
          className="absolute inset-0 rounded-[inherit] mix-blend-overlay"
          style={{
            boxShadow: `inset -0.28125em -0.28125em 0.09375em -0.328125em ${white(isLight ? 75 : 50)}`,
          }}
        />
        <div
          className="absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow: `inset 0.28125em 0.28125em 0.09375em -0.328125em ${white(isLight ? 95 : 80)}`,
          }}
        />
        <div
          className="absolute inset-0 rounded-[inherit] mix-blend-plus-lighter"
          style={{
            boxShadow: `inset 0.1875em 0.28125em 0.09375em -0.1875em ${white(isLight ? 45 : 35)}`,
          }}
        />
        <div
          className="absolute inset-0 rounded-[inherit] mix-blend-overlay"
          style={{
            boxShadow: `inset -0.1875em -0.28125em 0.09375em -0.1875em ${white(isLight ? 35 : 20)}`,
          }}
        />
        <div
          className="absolute inset-0 rounded-[inherit] mix-blend-darken"
          style={{
            boxShadow: isLight
              ? `inset 0 0 1.75em ${ink(6)}`
              : `inset 0 0 1.75em ${white(28)}`,
          }}
        />
      </div>
      <div className={cn("relative z-10 w-full", contentClassName)}>{children}</div>
    </div>
  );
};

export default GlassSurface;
