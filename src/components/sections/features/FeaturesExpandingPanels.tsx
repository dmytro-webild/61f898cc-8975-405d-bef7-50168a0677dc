import TextAnimation from "@/components/ui/TextAnimation";
import ExpandingPanelSlider, {
  type ExpandingPanelItem,
} from "@/components/animation/ExpandingPanelSlider";

interface FeaturesExpandingPanelsProps {
  tag: string;
  title: string;
  description?: string;
  items: ExpandingPanelItem[];
  textAnimation: "slide-up" | "fade-blur" | "fade";
}

const FeaturesExpandingPanels = ({
  tag,
  title,
  description,
  items,
  textAnimation,
}: FeaturesExpandingPanelsProps) => {
  return (
    <section aria-label={title} className="py-20 bg-background text-foreground">
      <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col items-center gap-2">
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

          {description && (
            <TextAnimation
              text={description}
              variant={textAnimation}
              gradientText={false}
              tag="p"
              className="md:max-w-7/10 text-lg md:text-xl leading-snug text-center text-balance"
            />
          )}
        </div>

        <ExpandingPanelSlider items={items} ariaLabel={title} />
      </div>
    </section>
  );
};

export default FeaturesExpandingPanels;
