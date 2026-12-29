import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import FeaturesExpandingPanels from "@/components/sections/features/FeaturesExpandingPanels";
import { PHOTO_ITEMS } from "@/data/siteContent";

export default function FotoPage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
      <SiteBackgroundSlot />
      <div id="foto" data-section="foto" className="pt-20 md:pt-24">
        <FeaturesExpandingPanels
          textAnimation="slide-up"
          tag="Projekte"
          title="Fotos"
          items={PHOTO_ITEMS}
        />
      </div>
    </StyleProvider>
  );
}
