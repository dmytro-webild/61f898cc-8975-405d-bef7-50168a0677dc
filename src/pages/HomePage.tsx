import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayStatistics from "@/components/sections/hero/HeroOverlayStatistics";
import FeaturesSpatialCarousel from "@/components/sections/features/FeaturesSpatialCarousel";
import FeaturesExpandingPanels from "@/components/sections/features/FeaturesExpandingPanels";
import TeamFlipSection from "@/components/sections/about/TeamFlipSection";
import ParticleBento from "@/components/showcase/ParticleBento";
import {
  CLIENT_REFERENCES,
  FILM_ITEMS,
  PHOTO_ITEMS,
  TEAM_MEMBERS,
} from "@/data/siteContent";

export default function HomePage() {
  return (
<StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
        <SiteBackgroundSlot />

        

        <div id="hero" data-section="hero">
          <HeroOverlayStatistics
            textAnimation="slide-up"
            title="FILMEUNDSO MULTIMEDIA"
            titleLogoSrc="https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798522610631-wyx3pkbb.png"
            description=""
            primaryButton={{ text: "Was wir machen ", href: "#services", variant: "liquid" }}
            secondaryButton={{ text: "Kontakt ", href: "#services", variant: "liquid" }}
          />
        </div>

        <div id="services" data-section="services">
          <FeaturesSpatialCarousel
            textAnimation="slide-up"
            tag="Projekte"
            title="Filme "
            description=""
            items={FILM_ITEMS}
          />
        </div>

        <div id="foto" data-section="foto">
          <FeaturesExpandingPanels
            textAnimation="slide-up"
            tag="Projekte"
            title="Fotos"
            items={PHOTO_ITEMS}
          />
        </div>

        <div id="das-sind-wir" data-section="das-sind-wir">
          <TeamFlipSection
            tag="Team"
            title="Das sind wir"
            textAnimation="slide-up"
            members={TEAM_MEMBERS}
          />
        </div>

        <div id="referenzen" data-section="referenzen">
          <ParticleBento
            tag="Kunden"
            title="Referenzen"
            textAnimation="slide-up"
            items={CLIENT_REFERENCES}
          />
        </div>

        
      </StyleProvider>
  );
}
