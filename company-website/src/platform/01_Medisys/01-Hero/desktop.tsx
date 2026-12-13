import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import { PlatformHeroDesktop } from "../../_shared/PlatformHeroLayout";
import { medisysHeroData, type MedisysSectionProps } from "./data";
import MedisysHeroVisual from "./MedisysHeroVisual";

export default function MedisysHeroDesktop({ onNavigate }: MedisysSectionProps) {
  return (
    <PlatformHeroDesktop
      sectionId="medisys-hero"
      staggerClass="medisys-hero-stagger"
      productLabel="MEDISYS™"
      platformsHash="#pulseneX"
      eyebrow={medisysHeroData.eyebrow}
      eyebrowIcon={<LocalHospitalOutlinedIcon sx={{ fontSize: 13 }} />}
      eyebrowIconBg="#1D4ED8"
      headlineTop={medisysHeroData.headlineTop}
      headlineAccent={medisysHeroData.headlineAccent}
      subtitle={medisysHeroData.subtitle}
      primaryAction={{
        label: medisysHeroData.primaryCta,
        href: "/contact",
        navigatePage: "contact",
      }}
      secondaryAction={{
        label: medisysHeroData.secondaryCta,
        href: "#medisys-journey",
        scrollToId: "medisys-journey",
      }}
      standards={medisysHeroData.standards}
      visual={<MedisysHeroVisual />}
      onNavigate={onNavigate}
    />
  );
}
