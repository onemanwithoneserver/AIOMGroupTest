import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import { PlatformHeroMobile } from "../../_shared/PlatformHeroLayout";
import { clinicProHeroData, type ClinicProSectionProps } from "./data";
import ClinicProHeroVisual from "./ClinicProHeroVisual";

export default function ClinicProHeroMobile({
  onNavigate,
}: ClinicProSectionProps) {
  return (
    <PlatformHeroMobile
      sectionId="clinicpro-hero"
      staggerClass="clinicpro-hero-stagger"
      productLabel="ClinicPro"
      platformsHash="#pulseneX"
      eyebrow={clinicProHeroData.eyebrow}
      eyebrowIcon={<MedicalServicesOutlinedIcon sx={{ fontSize: 12 }} />}
      eyebrowIconBg="#0F766E"
      headlineTop={clinicProHeroData.headlineTop}
      headlineAccent={clinicProHeroData.headlineAccent}
      accentGradient="linear-gradient(90deg,#0F766E,#1D4ED8)"
      ctaGradient="linear-gradient(90deg,#0F766E 0%,#059669 100%)"
      backdrop="clinicpro-soft"
      glowTopClass="bg-[#2DD4BF]/16"
      subtitle={clinicProHeroData.subtitle}
      primaryAction={{
        label: clinicProHeroData.primaryCta,
        href: "/contact",
        navigatePage: "contact",
      }}
      secondaryAction={{
        label: clinicProHeroData.secondaryCta,
        href: "#clinicpro-types",
        scrollToId: "clinicpro-types",
      }}
      standards={clinicProHeroData.standards}
      visual={<ClinicProHeroVisual compact />}
      onNavigate={onNavigate}
    />
  );
}
