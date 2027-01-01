import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Button from "@/components/ui/Button";
import LiquidGlassButton from "@/components/buttons/LiquidGlassButton";
import HeroBackgroundSlot from "@/components/ui/HeroBackgroundSlot";
import InteractiveDotsBackground from "@/components/library/osmo/hover/InteractiveDotsBackground";
import TextAnimation from "@/components/ui/TextAnimation";
import AvatarGroup from "@/components/ui/AvatarGroup";

const LOGO_VARIANTS = {
  "slide-up": {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  },
  "fade-blur": {
    initial: { opacity: 0, filter: "blur(10px)" },
    animate: { opacity: 1, filter: "blur(0px)" },
  },
  "fade": {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
};

type HeroOverlayStatisticsProps = {
  title: string;
  titleLogoSrc?: string;
  description: string;
  primaryButton?: { text: string; href: string; variant?: "default" | "liquid" };
  secondaryButton?: { text: string; href: string; variant?: "default" | "liquid" };
  showMenuSlot?: boolean;
  avatarsSrc?: string[];
  avatarsLabel?: string;
  statistics?: { title: string; subtitle: string }[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  bottomTransition?: boolean;
} & (
  | { imageSrc: string; videoSrc?: never }
  | { videoSrc: string; imageSrc?: never }
  | { imageSrc?: never; videoSrc?: never }
);

const HeroOverlayStatistics = ({
  title,
  titleLogoSrc,
  description,
  primaryButton,
  secondaryButton,
  showMenuSlot = false,
  avatarsSrc,
  avatarsLabel,
  statistics,
  textAnimation,
  bottomTransition = false,
}: HeroOverlayStatisticsProps) => {
  const logoVariant = LOGO_VARIANTS[textAnimation];
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (!showMenuSlot) return;
    window.dispatchEvent(new Event("webild:hero-rec-slot"));
    return () => {
      window.dispatchEvent(new Event("webild:hero-rec-slot"));
    };
  }, [showMenuSlot]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);
  const useDepthMotion = bottomTransition && !reduceMotion;

  return (
    <section
      ref={sectionRef}
      aria-label="Hero section"
      className={`relative isolate w-full overflow-hidden flex flex-col items-center justify-center bg-background-accent ${
        bottomTransition
          ? "h-[100lvh] min-h-[34rem] pt-[env(safe-area-inset-top)] md:h-[94svh] md:pt-0 mb-0"
          : "h-svh mb-20"
      }`}
    >
      <HeroBackgroundSlot />

      <InteractiveDotsBackground
        className="z-[1]"
        gap="1.5em"
        dotSize="0.16em"
        colorInactive="color-mix(in srgb, var(--color-primary-cta-text) 22%, transparent)"
        colorActive="color-mix(in srgb, var(--color-primary-cta-text) 92%, transparent)"
        dotMaxScale={2}
        pressScale={1.4}
        hoverRadius={10}
        easeDuration={0.45}
      />

      <motion.div
        style={
          useDepthMotion
            ? { y: contentY, scale: contentScale, opacity: contentOpacity }
            : undefined
        }
        className={`relative z-10 w-content-width mx-auto flex justify-center will-change-transform ${
          bottomTransition ? "pb-20 md:pb-14" : "pb-12 md:pb-0"
        }`}
      >
        <div className="flex flex-col items-center text-center gap-3 w-full md:w-8/10 lg:w-7/10 xl:w-6/10 2xl:w-1/2 max-w-[46rem]">
          {avatarsSrc && avatarsSrc.length > 0 && (
            <div className="w-fit mb-1 p-2 pr-4 backdrop-blur-xl bg-background/8 border border-background/15 rounded-full">
              <AvatarGroup avatarsSrc={avatarsSrc} size="sm" label={avatarsLabel} labelClassName="text-background" />
            </div>
          )}

          {titleLogoSrc ? (
            <motion.h1
              aria-label={title}
              initial={logoVariant.initial}
              animate={logoVariant.animate}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-1/2 max-w-[19rem] py-1 mx-auto"
            >
              <span className="block drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
                <span className="relative block w-full overflow-hidden aspect-[814/173]">
                  <img
                    src={titleLogoSrc}
                    alt={title}
                    className="absolute left-1/2 top-1/2 w-[192.015%] h-auto max-w-none -translate-x-[50.064%] -translate-y-[51.056%] pointer-events-none select-none"
                  />
                </span>
              </span>
            </motion.h1>
          ) : (
            <TextAnimation
              text={title}
              variant={textAnimation}
              gradientText={true}
              tag="h1"
              className="text-7xl 2xl:text-8xl leading-[1.15] font-semibold text-white text-center text-balance"
            />
          )}

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="max-w-[40rem] text-lg md:text-xl text-white leading-snug text-center text-balance"
          />

          <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
            {showMenuSlot ? (
              <div
                id="hero-rec-slot"
                aria-hidden="true"
                className="size-10 shrink-0 pointer-events-none"
              />
            ) : (
              <>
                {primaryButton && (primaryButton.variant === "liquid" ? (
                  <LiquidGlassButton text={primaryButton.text} href={primaryButton.href} />
                ) : (
                  <Button text={primaryButton.text} href={primaryButton.href} variant="primary"/>
                ))}
                {secondaryButton && (secondaryButton.variant === "liquid" ? (
                  <LiquidGlassButton
                    text={secondaryButton.text}
                    href={secondaryButton.href}
                    animationDelay={0.1}
                  />
                ) : (
                  <Button text={secondaryButton.text} href={secondaryButton.href} variant="secondary"animationDelay={0.1} />
                ))}
              </>
            )}
          </div>
        </div>
      </motion.div>

      {statistics && statistics.length > 0 && (
        <div className="absolute z-10 left-4 right-4 bottom-4 md:left-auto md:right-5 md:bottom-5 2xl:right-6 2xl:bottom-6 p-4 xl:p-5 2xl:p-6 backdrop-blur-xl bg-background/8 border border-background/15 rounded flex gap-3 xl:gap-4 2xl:gap-5">
          {statistics.map((stat, index) => (
            <div key={stat.title} className="flex items-center gap-5">
              {index > 0 && <div className="w-px self-stretch bg-background/15" />}
              <div className="flex flex-col">
                <h3 className="text-lg font-medium leading-snug text-background">{stat.title}</h3>
                <p className="text-base leading-snug text-background/60">{stat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default HeroOverlayStatistics;
