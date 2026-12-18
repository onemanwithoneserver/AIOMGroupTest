import { PlatformClosingSuite } from "../../_shared/PlatformPrimitives";
import { emplOSClosingData, type EmplOSClosingProps } from "./data";

export default function EmplOSClosingDesktop({ onNavigate }: EmplOSClosingProps) {
  return (
    <PlatformClosingSuite
      currentPage="emplos"
      eyebrow={emplOSClosingData.eyebrow}
      title={emplOSClosingData.title}
      primaryCta={emplOSClosingData.primaryCta}
      secondaryCta={emplOSClosingData.secondaryCta}
      onNavigate={onNavigate}
    />
  );
}
