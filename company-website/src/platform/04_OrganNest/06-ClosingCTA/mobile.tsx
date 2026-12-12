import { PlatformClosingSuite } from "../../_shared/PlatformPrimitives";
import { organNestClosingData, type OrganNestClosingProps } from "./data";

export default function OrganNestClosingMobile({
  onNavigate,
}: OrganNestClosingProps) {
  return (
    <PlatformClosingSuite
      currentPage="organnest"
      eyebrow={organNestClosingData.eyebrow}
      title={organNestClosingData.title}
      primaryCta={organNestClosingData.primaryCta}
      secondaryCta={organNestClosingData.secondaryCta}
      onNavigate={onNavigate}
    />
  );
}
