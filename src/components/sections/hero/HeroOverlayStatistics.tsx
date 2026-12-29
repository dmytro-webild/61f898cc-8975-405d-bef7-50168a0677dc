import Button from "@/components/ui/Button";
import HeroBackgroundSlot from "@/components/ui/HeroBackgroundSlot";
import FlutedGradientBackground from "@/components/backgrounds/FlutedGradientBackground";
import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import AvatarGroup from "@/components/ui/AvatarGroup";

type HeroOverlayStatisticsProps = {
  title: string;
  description: string;
  primaryButton: { text: string; href: string };
  secondaryButton: { text: string; href: string };
  avatarsSrc?: string[];
  avatarsLabel?: string;
  statistics?: { title: string; subtitle: string }[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const HeroOverlayStatistics = ({
  title,
  description,
  primaryButton,
  secondaryButton,
  imageSrc,
  videoSrc,
  avatarsSrc,
  avatarsLabel,
  statistics,
  textAnimation,
}: HeroOverlayStatisticsProps) => {
  return (
    <section
      aria-label="Hero section"
      className="relative isolate w-full min-h-svh overflow-hidden flex flex-col justify-between mb-20"
    >
      <FlutedGradientBackground
        className="absolute inset-0 z-0"
        light="var(--background)"
        soft="color-mix(in oklab, var(--accent) 16%, var(--background))"
        rich="color-mix(in oklab, var(--primary-cta) 26%, var(--background))"
        deep="color-mix(in oklab, var(--primary-cta) 42%, var(--background))"
      />
      <HeroBackgroundSlot />

      <div className="relative z-10 w-content-width mx-auto flex-1 flex items-center pt-28 pb-8 lg:pt-32 lg:pb-6">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          <div className="flex flex-col gap-3 lg:col-span-6">
            {avatarsSrc && avatarsSrc.length > 0 && (
              <div className="w-fit mb-1 p-2 pr-4 backdrop-blur-xl bg-background/60 border border-foreground/10 rounded-full">
                <AvatarGroup avatarsSrc={avatarsSrc} size="sm" label={avatarsLabel} labelClassName="text-foreground" />
              </div>
            )}

            <TextAnimation
              text={title}
              variant={textAnimation}
              gradientText={false}
              tag="h1"
              className="text-7xl 2xl:text-8xl leading-[1.15] font-semibold text-foreground text-balance"
            />

            <TextAnimation
              text={description}
              variant={textAnimation}
              gradientText={false}
              tag="p"
              className="text-lg md:text-xl text-foreground/80 leading-snug text-balance"
            />

            <div className="flex flex-wrap gap-3 mt-2 md:mt-3">
              <Button
                text={primaryButton.text}
                href={primaryButton.href}
                variant="primary"
                className="border border-foreground/10"
              />
              <Button
                text={secondaryButton.text}
                href={secondaryButton.href}
                variant="secondary"
                animationDelay={0.1}
                className="text-foreground bg-background/55! border-foreground/15! hover:bg-background/75! backdrop-blur-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full aspect-4/3 lg:aspect-5/6 max-h-[54svh] rounded overflow-hidden border border-background/60 shadow-2xl shadow-foreground/10">
              <ImageOrVideo
                imageSrc={imageSrc}
                videoSrc={videoSrc}
                className="w-full h-full object-cover rounded-none"
              />
            </div>
          </div>
        </div>
      </div>

      {statistics && statistics.length > 0 && (
        <div className="relative z-10 w-content-width mx-auto pb-6 md:pb-8 flex justify-end">
          <div className="w-full md:w-fit p-4 xl:p-5 2xl:p-6 backdrop-blur-xl bg-background/65 border border-foreground/10 rounded flex flex-col sm:flex-row gap-3 sm:gap-4 xl:gap-5 2xl:gap-6 shadow-lg shadow-foreground/5">
            {statistics.map((stat, index) => (
              <div key={stat.title} className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                {index > 0 && <div className="h-px w-full sm:h-auto sm:w-px sm:self-stretch bg-foreground/12" />}
                <div className="flex flex-col">
                  <h3 className="text-lg font-medium leading-snug text-foreground">{stat.title}</h3>
                  <p className="text-base leading-snug text-foreground/65">{stat.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroOverlayStatistics;
