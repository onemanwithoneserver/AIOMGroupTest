import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { PlatformHeroDesktop } from "../../_shared/PlatformHeroLayout";
import { emplOSHeroData, type EmplOSSectionProps } from "./data";
import EmplOSHeroVisual from "./EmplOSHeroVisual";

export default function EmplOSHeroDesktop({ onNavigate }: EmplOSSectionProps) {
  return (
    <PlatformHeroDesktop
      sectionId="emplos-hero"
      staggerClass="emplos-hero-stagger"
      productLabel="EmplOS™"
      platformsHash="#products"
      eyebrow={emplOSHeroData.eyebrow}
      eyebrowIcon={<GroupsOutlinedIcon sx={{ fontSize: 13 }} />}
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
      visual={<EmplOSHeroVisual />}
      onNavigate={onNavigate}
    />
  );
}
