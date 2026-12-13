import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import { PlatformHeroMobile } from "../../_shared/PlatformHeroLayout";
import { bioGateHeroData, type BioGateSectionProps } from "./data";
import BioGateHeroVisual from "./BioGateHeroVisual";

export default function BioGateHeroMobile({
  onNavigate,
}: BioGateSectionProps) {
  return (
    <PlatformHeroMobile
      sectionId="biogate-hero"
      staggerClass="biogate-hero-stagger"
      productLabel="BIOGATE 2035"
      platformsHash="#products"
      eyebrow={bioGateHeroData.eyebrow}
      eyebrowIcon={<SensorsOutlinedIcon sx={{ fontSize: 12 }} />}
      eyebrowIconBg="#0284C7"
      headlineTop={bioGateHeroData.headlineTop}
      headlineAccent={bioGateHeroData.headlineAccent}
      accentGradient="linear-gradient(90deg,#0284C7,#0D9488)"
      ctaGradient="linear-gradient(90deg,#0284C7 0%,#0F766E 100%)"
      backdrop="biogate-radar"
      glowTopClass="bg-[#38BDF8]/16"
      subtitle={bioGateHeroData.subtitle}
      primaryAction={{
        label: bioGateHeroData.primaryCta,
        href: "/contact",
        navigatePage: "contact",
      }}
      secondaryAction={{
        label: bioGateHeroData.secondaryCta,
        href: "#biogate-capabilities",
        scrollToId: "biogate-capabilities",
      }}
      standards={bioGateHeroData.standards}
      visual={<BioGateHeroVisual compact />}
      onNavigate={onNavigate}
    />
  );
}
