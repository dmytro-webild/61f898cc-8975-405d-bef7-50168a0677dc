"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useButtonClick } from "@/hooks/useButtonClick";
import { cls } from "@/lib/utils";

interface LiquidGlassButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  animate?: boolean;
  animationDelay?: number;
  className?: string;
}

const MAGNETIC_SPRING = { stiffness: 180, damping: 18, mass: 0.6 };
const GLOW_SPRING = { stiffness: 260, damping: 28, mass: 0.4 };

const LiquidGlassButton = ({
  text,
  href = "#",
  onClick,
  animate = true,
  animationDelay = 0,
  className = "",
}: LiquidGlassButtonProps) => {
  const handleClick = useButtonClick(href, onClick);
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, MAGNETIC_SPRING);
  const springY = useSpring(y, MAGNETIC_SPRING);

  const glareX = useMotionValue(28);
  const glareY = useMotionValue(18);
  const smoothGlareX = useSpring(glareX, GLOW_SPRING);
  const smoothGlareY = useSpring(glareY, GLOW_SPRING);

  const pointerPool = useMotionTemplate`radial-gradient(125% 160% at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.16) 28%, rgba(255, 255, 255, 0) 62%)`;
  const rimHighlight = useMotionTemplate`radial-gradient(95% 180% at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.98) 0%, rgba(220, 242, 255, 0.62) 28%, rgba(255, 224, 228, 0.34) 52%, rgba(255, 255, 255, 0.22) 100%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current || window.innerWidth < 768) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    glareX.set(Math.max(0, Math.min(100, px)));
    glareY.set(Math.max(0, Math.min(100, py)));

    if (!prefersReducedMotion) {
      const offsetX = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const offsetY = (e.clientY - rect.top - rect.height / 2) * 0.18;
      x.set(offsetX);
      y.set(offsetY);
    }
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
    glareX.set(28);
    glareY.set(18);
  };

  const button = (
    <motion.a
      ref={ref}
      href={href}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.955 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      style={{
        x: prefersReducedMotion ? 0 : springX,
        y: prefersReducedMotion ? 0 : springY,
        boxShadow: hovered
          ? "0 14px 34px -6px rgba(0, 0, 0, 0.4), 0 4px 12px -2px rgba(0, 0, 0, 0.24), 0 0 24px rgba(255, 255, 255, 0.14)"
          : "0 10px 28px -6px rgba(0, 0, 0, 0.34), 0 2px 8px -2px rgba(0, 0, 0, 0.22)",
      }}
      className={cls(
        "group relative isolate inline-flex items-center justify-center h-10 px-6 text-sm font-medium tracking-[-0.01em] text-white rounded-full whitespace-nowrap cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-background-accent transition-[box-shadow] duration-300",
        className,
      )}
    >
      {/* Frosted optical backdrop & liquid glass body */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        style={{
          backdropFilter: "blur(10px) saturate(195%) brightness(1.1)",
          WebkitBackdropFilter: "blur(10px) saturate(195%) brightness(1.1)",
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.09) 46%, rgba(255, 255, 255, 0.17) 100%)",
        }}
      >
        {/* Subtle inner depth & refractive bounce shadows */}
        <span
          className="absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow:
              "inset 2px 2px 2.5px -1px rgba(255, 255, 255, 0.88), inset -2px -2px 2.5px -1px rgba(255, 255, 255, 0.56), inset 0 1px 5px rgba(255, 255, 255, 0.38), inset 0 -4px 10px rgba(255, 255, 255, 0.2), inset 0 0 14px rgba(0, 0, 0, 0.09)",
          }}
        />

        {/* Upper curved liquid dome sheen */}
        <span
          className="absolute inset-x-[2px] top-[1.5px] h-[48%] rounded-full"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.62) 0%, rgba(255, 255, 255, 0.16) 56%, rgba(255, 255, 255, 0) 100%)",
            opacity: hovered ? 0.92 : 0.78,
            transition: "opacity 260ms ease",
          }}
        />

        {/* Bottom caustic light bounce */}
        <span
          className="absolute inset-x-3 bottom-[1px] h-[38%] rounded-full"
          style={{
            background:
              "radial-gradient(85% 100% at 50% 100%, rgba(255, 255, 255, 0.44) 0%, rgba(255, 255, 255, 0) 74%)",
          }}
        />

        {/* Pointer-tracking liquid specular pool */}
        <motion.span
          className="absolute inset-0 rounded-[inherit] mix-blend-screen"
          style={{
            background: pointerPool,
            opacity: hovered ? 0.95 : 0.5,
            transition: "opacity 280ms ease",
          }}
        />
      </span>

      {/* Crisp chromatic glass rim (1px specular ring) */}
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
          opacity: hovered ? 1 : 0.88,
          transition: "opacity 260ms ease",
        }}
      />

      {/* Hairline secondary glass highlight edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          boxShadow: "inset 0 0 0 0.5px rgba(255, 255, 255, 0.36)",
        }}
      />

      <span
        className="relative z-10"
        style={{ textShadow: "0 1px 2px rgba(0, 0, 0, 0.28)" }}
      >
        {text}
      </span>
    </motion.a>
  );

  if (!animate) return button;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: animationDelay, ease: "easeOut" }}
    >
      {button}
    </motion.div>
  );
};

export default LiquidGlassButton;
