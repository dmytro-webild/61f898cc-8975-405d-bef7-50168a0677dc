"use client";

import { useStyle } from "@/components/ui/useStyle";
import CornerGlowBackground from "@/components/ui/CornerGlowBackground";
import GradientBarsBackground from "@/components/ui/GradientBarsBackground";
import GrainGradientBackground from "@/components/backgrounds/GrainGradientBackground";
import HorizonGlowBackground from "@/components/ui/HorizonGlowBackground";
import LightRaysCenterBackground from "@/components/ui/LightRaysCenterBackground";
import LightRaysCornerBackground from "@/components/ui/LightRaysCornerBackground";
import RadialGradientBackground from "@/components/ui/RadialGradientBackground";

const HeroBackgroundSlot = () => {
  const { heroBackground } = useStyle();

  switch (heroBackground) {
    case "grainGradient":
      return (
        <GrainGradientBackground
          className="absolute"
          light="color-mix(in oklab, var(--accent) 62%, #ff3b2f)"
          soft="color-mix(in oklab, var(--accent) 85%, #e62619)"
          rich="var(--accent)"
          deep="color-mix(in oklab, var(--accent) 32%, black)"
          speed={0.9}
        />
      );
    case "cornerGlow":
      return <CornerGlowBackground position="absolute" />;
    case "gradientBars":
      return <GradientBarsBackground position="absolute" />;
    case "horizonGlow":
      return <HorizonGlowBackground position="absolute" />;
    case "lightRaysCenter":
      return <LightRaysCenterBackground position="absolute" />;
    case "lightRaysCorner":
      return <LightRaysCornerBackground position="absolute" />;
    case "radialGradient":
      return <RadialGradientBackground position="absolute" />;
    default:
      return null;
  }
};

export default HeroBackgroundSlot;
