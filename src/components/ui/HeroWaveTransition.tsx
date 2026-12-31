"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type HeroWaveTransitionProps = {
  id?: string;
};

const BACK_WAVE_PATH =
  "M0,48 C240,6 470,118 790,94 C1090,72 1280,18 1440,42 L1440,224 L0,224 Z";
const MID_WAVE_PATH =
  "M0,104 C310,42 560,144 880,110 C1140,84 1300,58 1440,84 L1440,224 L0,224 Z";
const FRONT_WAVE_PATH =
  "M0,148 C340,86 670,182 1020,136 C1220,110 1350,116 1440,132 L1440,224 L0,224 Z";
const FRONT_CREST_PATH =
  "M0,148 C340,86 670,182 1020,136 C1220,110 1350,116 1440,132";

const HeroWaveTransition = ({ id = "hero-transition" }: HeroWaveTransitionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backScaleY = useTransform(scrollYProgress, [0, 0.85], [1.15, 0.5]);
  const backX = useTransform(scrollYProgress, [0, 1], ["-2%", "2.5%"]);

  const midScaleY = useTransform(scrollYProgress, [0, 0.85], [1.08, 0.42]);
  const midX = useTransform(scrollYProgress, [0, 1], ["2.5%", "-2%"]);

  const frontScaleY = useTransform(scrollYProgress, [0, 0.9], [1.02, 0.34]);
  const frontX = useTransform(scrollYProgress, [0, 1], ["-1%", "1%"]);

  const mistOpacity = useTransform(scrollYProgress, [0, 0.6], [0.9, 0.45]);

  return (
    <div
      id={id}
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none relative z-10 w-full h-[clamp(6.5rem,13vw,11rem)] -mt-[clamp(6.5rem,13vw,11rem)] overflow-x-clip overflow-y-visible select-none"
    >
      {/* Subtle luminous mist softening the base of the hero right behind the silk waves */}
      <motion.div
        style={reduceMotion ? undefined : { opacity: mistOpacity }}
        className="absolute inset-x-0 bottom-0 h-full"
      >
        <div
          className="size-full"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--background) 8%, transparent) 60%, color-mix(in srgb, var(--background) 22%, transparent) 100%)",
          }}
        />
      </motion.div>

      {/* Back translucent silk wave */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { scaleY: backScaleY, x: backX, transformOrigin: "50% 100%" }
        }
        className="absolute bottom-0 -left-[4%] w-[108%] h-full will-change-transform"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="block size-full"
        >
          <path
            d={BACK_WAVE_PATH}
            fill="var(--background)"
            fillOpacity={0.18}
          />
        </svg>
      </motion.div>

      {/* Mid translucent silk wave */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { scaleY: midScaleY, x: midX, transformOrigin: "50% 100%" }
        }
        className="absolute bottom-0 -left-[4%] w-[108%] h-full will-change-transform"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="block size-full"
        >
          <path
            d={MID_WAVE_PATH}
            fill="var(--background)"
            fillOpacity={0.42}
          />
        </svg>
      </motion.div>

      {/* Front warm-white horizon wave merging seamlessly into Filme */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { scaleY: frontScaleY, x: frontX, transformOrigin: "50% 100%" }
        }
        className="absolute bottom-0 -left-[3%] w-[106%] h-full will-change-transform"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="block size-full"
          style={{
            filter:
              "drop-shadow(0 -14px 30px color-mix(in srgb, var(--background) 22%, transparent))",
          }}
        >
          <path d={FRONT_WAVE_PATH} fill="var(--background)" />
          <path
            d={FRONT_CREST_PATH}
            fill="none"
            stroke="var(--background)"
            strokeOpacity={0.65}
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default HeroWaveTransition;
