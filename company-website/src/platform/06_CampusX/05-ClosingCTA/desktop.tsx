import { PlatformClosingSuite } from "../../_shared/PlatformPrimitives";
import { campusXClosingData, type CampusXClosingProps } from "./data";

export default function CampusXClosingDesktop({ onNavigate }: CampusXClosingProps) {
  return (
    <PlatformClosingSuite
      currentPage="campusx"
      eyebrow={campusXClosingData.eyebrow}
      title={campusXClosingData.title}
      primaryCta={campusXClosingData.primaryCta}
      secondaryCta={campusXClosingData.secondaryCta}
      onNavigate={onNavigate}
    />
  );
}
