import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import { PlatformHeroMobile } from "../../_shared/PlatformHeroLayout";
import { nexDriftHeroData, type NexDriftSectionProps } from "./data";
import NexDriftHeroVisual from "./NexDriftHeroVisual";

export default function NexDriftHeroMobile({
  onNavigate,
}: NexDriftSectionProps) {
  return (
    <PlatformHeroMobile
      sectionId="nexdrift-hero"
      staggerClass="nexdrift-hero-stagger"
      productLabel="NexDrift"
      platformsHash="#products"
      eyebrow={nexDriftHeroData.eyebrow}
      eyebrowIcon={<ShieldOutlinedIcon sx={{ fontSize: 12 }} />}
      eyebrowIconBg="#1D4ED8"
      backdrop="nexdrift-matrix"
      headlineTop={nexDriftHeroData.headlineTop}
      headlineAccent={nexDriftHeroData.headlineAccent}
      subtitle={nexDriftHeroData.subtitle}
      primaryAction={{
        label: nexDriftHeroData.primaryCta,
        href: "/contact",
        navigatePage: "contact",
      }}
      secondaryAction={{
        label: nexDriftHeroData.secondaryCta,
        href: "#nexdrift-how",
        scrollToId: "nexdrift-how",
      }}
      standards={nexDriftHeroData.standards}
      visual={<NexDriftHeroVisual compact />}
      onNavigate={onNavigate}
    />
  );
}
