import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import ParticleBento from "@/components/showcase/ParticleBento";
import { CLIENT_REFERENCES } from "@/data/siteContent";

export default function ReferenzenPage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
      <SiteBackgroundSlot />
      <div id="referenzen" data-section="referenzen" className="pt-20 md:pt-24">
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
