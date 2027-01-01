"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import SelectorButton from "@/components/buttons/SelectorButton";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import { cls } from "@/lib/utils";

export type TeamFlipMember = {
  id: string;
  name: string;
  role: string;
  frontImageSrc: string;
  frontImageAlt: string;
  frontImagePosition?: string;
  backImageSrc: string;
  backImageAlt: string;
  backImagePosition?: string;
  bio: string[];
};

interface TeamFlipSectionProps {
  tag?: string;
  title: string;
  description?: string;
  members: TeamFlipMember[];
  textAnimation?: "slide-up" | "fade-blur" | "fade";
  className?: string;
}

const TRANSITION_EASE = [0.22, 1, 0.36, 1] as const;

const TeamFlipCard = ({ member }: { member: TeamFlipMember }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const pointerTypeRef = useRef<string>("");
  const reduceMotion = useReducedMotion();

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    pointerTypeRef.current = e.pointerType;
    if (e.pointerType === "mouse") {
      setIsFlipped(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse") {
      setIsFlipped(false);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0 || pointerTypeRef.current !== "mouse") {
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <button
      type="button"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      aria-pressed={isFlipped}
      aria-label={`${member.name} – Bild umdrehen`}
      className="group relative block w-full aspect-[4/5] cursor-pointer [perspective:1200px] rounded-[var(--radius)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent text-left"
    >
      <div
        className={cls(
          "relative h-full w-full rounded-[var(--radius)] [transform-style:preserve-3d]",
          !reduceMotion && "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isFlipped && "[transform:rotateY(180deg)]",
        )}
      >
        {/* Front photo */}
        <div className="card absolute inset-0 overflow-hidden rounded-[var(--radius)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
          <img
            src={member.frontImageSrc}
            alt={member.frontImageAlt}
            style={member.frontImagePosition ? { objectPosition: member.frontImagePosition } : undefined}
            className="h-full w-full object-cover object-top select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-foreground/30 to-transparent"
          />
        </div>

        {/* Back photo */}
        <div className="card absolute inset-0 overflow-hidden rounded-[var(--radius)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]">
          <img
            src={member.backImageSrc}
            alt={member.backImageAlt}
            style={member.backImagePosition ? { objectPosition: member.backImagePosition } : undefined}
            className="h-full w-full object-cover object-top select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-foreground/30 to-transparent"
          />
        </div>
      </div>
    </button>
  );
};

const TeamFlipSection = ({
  tag,
  title,
  description,
  members,
  textAnimation = "slide-up",
  className,
}: TeamFlipSectionProps) => {
  const [activeId, setActiveId] = useState(members[0]?.id ?? "");
  const reduceMotion = useReducedMotion();

  const activeMember = members.find((m) => m.id === activeId) ?? members[0];
  if (!activeMember) return null;

  const options = members.map((member) => ({
    value: member.id,
    label: member.name,
  }));

  return (
    <section
      aria-label={title}
      className={cls("py-20 bg-background text-foreground", className)}
    >
      <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-2">
          {tag && (
            <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
              <p>{tag}</p>
            </div>
          )}

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={false}
            tag="h2"
            className="bg-gradient-to-r from-black to-[#9e0001] bg-clip-text text-transparent pb-[0.1em] -mb-[0.1em] md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
          />

          {description && (
            <TextAnimation
              text={description}
              variant={textAnimation}
              gradientText={false}
              tag="p"
              className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
            />
          )}

          <div className="mt-4 md:mt-5">
            <SelectorButton
              options={options}
              activeValue={activeMember.id}
              onValueChange={setActiveId}
              ariaLabel={`${title} Auswahl`}
            />
          </div>
        </div>

        <ScrollReveal variant={textAnimation} className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMember.id}
              role="tabpanel"
              aria-label={activeMember.name}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: TRANSITION_EASE }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10 items-stretch"
            >
              <div className="md:col-span-5 lg:col-span-5 w-full max-w-[26rem] md:max-w-none mx-auto">
                <TeamFlipCard member={activeMember} />
              </div>

              <div className="md:col-span-7 lg:col-span-7 card rounded-[var(--radius)] p-7 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center gap-5">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent">
                    {activeMember.role}
                  </p>
                  <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.1]">
                    {activeMember.name}
                  </h3>
                </div>

                <div className="h-[2px] w-12 bg-background-accent rounded-full" aria-hidden="true" />

                <div className="flex flex-col gap-4 max-w-[46ch]">
                  {activeMember.bio.map((paragraph, index) => (
                    <p
                      key={`${activeMember.id}-bio-${index}`}
                      className="text-base md:text-lg leading-relaxed text-foreground/80"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default TeamFlipSection;
