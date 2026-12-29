import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import TeamFlipSection from "@/components/sections/about/TeamFlipSection";
import { TEAM_MEMBERS } from "@/data/siteContent";

export default function DasSindWirPage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
      <SiteBackgroundSlot />
      <div id="das-sind-wir" data-section="das-sind-wir" className="pt-20 md:pt-24">
        <TeamFlipSection
          tag="Team"
          title="Das sind wir"
          textAnimation="slide-up"
          members={TEAM_MEMBERS}
        />
      </div>
    </StyleProvider>
  );
}
