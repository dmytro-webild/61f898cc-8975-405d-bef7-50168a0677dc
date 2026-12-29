import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import FeaturesSpatialCarousel from "@/components/sections/features/FeaturesSpatialCarousel";
import { FILM_ITEMS } from "@/data/siteContent";

export default function FilmPage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
      <SiteBackgroundSlot />
      <div id="services" data-section="services" className="pt-20 md:pt-24">
        <FeaturesSpatialCarousel
          textAnimation="slide-up"
          tag="Projekte"
          title="Filme "
          description=""
          items={FILM_ITEMS}
        />
      </div>
    </StyleProvider>
  );
}
