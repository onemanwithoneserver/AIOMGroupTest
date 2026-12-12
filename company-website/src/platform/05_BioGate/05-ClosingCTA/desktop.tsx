import { PlatformClosingSuite } from "../../_shared/PlatformPrimitives";
import { bioGateClosingData, type BioGateClosingProps } from "./data";

export default function BioGateClosingDesktop({
  onNavigate,
}: BioGateClosingProps) {
  return (
    <PlatformClosingSuite
      currentPage="biogate"
      eyebrow={bioGateClosingData.eyebrow}
      title={bioGateClosingData.title}
      primaryCta={bioGateClosingData.primaryCta}
      secondaryCta={bioGateClosingData.secondaryCta}
      onNavigate={onNavigate}
    />
  );
}
