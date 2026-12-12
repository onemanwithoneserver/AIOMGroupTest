import { PlatformClosingSuite } from "../../_shared/PlatformPrimitives";
import { nexDriftClosingData, type NexDriftClosingProps } from "./data";

export default function NexDriftClosingDesktop({
  onNavigate,
}: NexDriftClosingProps) {
  return (
    <PlatformClosingSuite
      currentPage="nexdrift"
      eyebrow={nexDriftClosingData.eyebrow}
      title={nexDriftClosingData.title}
      primaryCta={nexDriftClosingData.primaryCta}
      secondaryCta={nexDriftClosingData.secondaryCta}
      onNavigate={onNavigate}
    />
  );
}
