import AgricultureOutlinedIcon from "@mui/icons-material/AgricultureOutlined";
import { PlatformHeroMobile } from "../../_shared/PlatformHeroLayout";
import { organNestHeroData, type OrganNestSectionProps } from "./data";
import OrganNestHeroVisual from "./OrganNestHeroVisual";

export default function OrganNestHeroMobile({
  onNavigate,
}: OrganNestSectionProps) {
  return (
    <PlatformHeroMobile
      sectionId="organnest-hero"
      staggerClass="organnest-hero-stagger"
      productLabel="OrganNest"
      platformsHash="#products"
      eyebrow={organNestHeroData.eyebrow}
      eyebrowIcon={<AgricultureOutlinedIcon sx={{ fontSize: 12 }} />}
      eyebrowIconBg="#0F766E"
      headlineTop={organNestHeroData.headlineTop}
      headlineAccent={organNestHeroData.headlineAccent}
      accentGradient="linear-gradient(90deg,#0F766E,#16A34A)"
      ctaGradient="linear-gradient(90deg,#059669 0%,#15803D 100%)"
      backdrop="organnest-organic"
      glowTopClass="bg-[#34D399]/16"
      subtitle={organNestHeroData.subtitle}
      primaryAction={{
        label: organNestHeroData.primaryCta,
        href: "#organnest-ecosystem",
        scrollToId: "organnest-ecosystem",
      }}
      secondaryAction={{
        label: organNestHeroData.secondaryCta,
        href: "/contact",
        navigatePage: "contact",
      }}
      standards={organNestHeroData.standards}
      visual={<OrganNestHeroVisual compact />}
      onNavigate={onNavigate}
    />
  );
}
