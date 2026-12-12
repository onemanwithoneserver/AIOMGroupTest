import { PlatformClosingSuite } from "../../_shared/PlatformPrimitives";
import { medisysClosingData, type MedisysClosingProps } from "./data";

export default function MedisysClosingDesktop({ onNavigate }: MedisysClosingProps) {
  return (
    <PlatformClosingSuite
      currentPage="medisys"
      eyebrow={medisysClosingData.eyebrow}
      title={medisysClosingData.title}
      primaryCta={medisysClosingData.primaryCta}
      secondaryCta={medisysClosingData.secondaryCta}
      onNavigate={onNavigate}
    />
  );
}
