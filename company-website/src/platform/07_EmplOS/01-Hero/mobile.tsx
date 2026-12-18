import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { PlatformHeroMobile } from "../../_shared/PlatformHeroLayout";
import { emplOSHeroData, type EmplOSSectionProps } from "./data";
import EmplOSHeroVisual from "./EmplOSHeroVisual";

export default function EmplOSHeroMobile({ onNavigate }: EmplOSSectionProps) {
  return (
    <PlatformHeroMobile
      sectionId="emplos-hero"
      staggerClass="emplos-hero-stagger"
      productLabel="EmplOS™"
      platformsHash="#products"
      eyebrow={emplOSHeroData.eyebrow}
      eyebrowIcon={<GroupsOutlinedIcon sx={{ fontSize: 12 }} />}
      eyebrowIconBg="#0F766E"
      headlineTop={emplOSHeroData.headlineTop}
      headlineAccent={emplOSHeroData.headlineAccent}
      subtitle={emplOSHeroData.subtitle}
      primaryAction={{
        label: emplOSHeroData.primaryCta,
        href: "/contact",
        navigatePage: "contact",
      }}
      secondaryAction={{
        label: emplOSHeroData.secondaryCta,
        href: "#emplos-suite",
        scrollToId: "emplos-suite",
      }}
      standards={emplOSHeroData.standards}
      visual={<EmplOSHeroVisual compact />}
      onNavigate={onNavigate}
    />
  );
}
