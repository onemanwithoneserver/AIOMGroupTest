import { PlatformClosingSuite } from "../../_shared/PlatformPrimitives";
import { clinicProClosingData, type ClinicProClosingProps } from "./data";

export default function ClinicProClosingDesktop({
  onNavigate,
}: ClinicProClosingProps) {
  return (
    <PlatformClosingSuite
      currentPage="clinicpro"
      eyebrow={clinicProClosingData.eyebrow}
      title={clinicProClosingData.title}
      primaryCta={clinicProClosingData.primaryCta}
      secondaryCta={clinicProClosingData.secondaryCta}
      onNavigate={onNavigate}
    />
  );
}
