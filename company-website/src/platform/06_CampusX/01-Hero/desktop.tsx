import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import { PlatformHeroDesktop } from "../../_shared/PlatformHeroLayout";
import { campusXHeroData, type CampusXSectionProps } from "./data";
import CampusXHeroVisual from "./CampusXHeroVisual";

export default function CampusXHeroDesktop({ onNavigate }: CampusXSectionProps) {
  return (
    <PlatformHeroDesktop
      sectionId="campusx-hero"
      staggerClass="campusx-hero-stagger"
      productLabel="Campus-X"
      platformsHash="#products"
      eyebrow={campusXHeroData.eyebrow}
      eyebrowIcon={<SchoolOutlinedIcon sx={{ fontSize: 13 }} />}
      eyebrowIconBg="#1D4ED8"
      headlineTop={campusXHeroData.headlineTop}
      headlineAccent={campusXHeroData.headlineAccent}
      subtitle={campusXHeroData.subtitle}
      primaryAction={{
        label: campusXHeroData.primaryCta,
        href: "/contact",
        navigatePage: "contact",
      }}
      secondaryAction={{
        label: campusXHeroData.secondaryCta,
        href: "#campusx-lifecycle",
        scrollToId: "campusx-lifecycle",
      }}
      standards={campusXHeroData.standards}
      visual={<CampusXHeroVisual />}
      onNavigate={onNavigate}
    />
  );
}
