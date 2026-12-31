import Button from "@/components/ui/Button";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

interface FeaturesSpatialCarouselProps {
  tag: string;
  title: string;
  description: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  items: SpatialCardItem[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
  className?: string;
}

const FeaturesSpatialCarousel = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  items,
  textAnimation,
  className = "py-20",
}: FeaturesSpatialCarouselProps) => {
  return (
    <section aria-label="Features section" className={className}>
      <div className="flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center w-content-width mx-auto gap-2">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>

          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={false}
            tag="h2"
            className="bg-gradient-to-r from-black to-[#9e0001] bg-clip-text text-transparent pb-[0.1em] -mb-[0.1em] md:max-w-8/10 text-4xl md:text-6xl 2xl:text-7xl leading-[1.15] font-semibold text-center text-balance"
          />

          <TextAnimation
            text={description}
            variant={textAnimation}
            gradientText={false}
            tag="p"
            className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
          />

          {(primaryButton || secondaryButton) && (
            <div className="flex flex-wrap justify-center gap-3 mt-2 md:mt-3">
              {primaryButton && (
                <Button text={primaryButton.text} href={primaryButton.href} variant="primary" />
              )}
              {secondaryButton && (
                <Button
                  text={secondaryButton.text}
                  href={secondaryButton.href}
                  variant="secondary"
                  animationDelay={0.1}
                />
              )}
            </div>
          )}
        </div>

        <ScrollReveal variant={textAnimation} className="w-full">
          <SpatialCardSlider items={items} ariaLabel={title} />
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FeaturesSpatialCarousel;
