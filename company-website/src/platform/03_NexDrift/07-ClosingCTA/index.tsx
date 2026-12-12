import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { NexDriftClosingProps } from "./data";
import NexDriftClosingDesktop from "./desktop";
import NexDriftClosingMobile from "./mobile";
import NexDriftClosingTablet from "./tablet";

export default function NexDriftClosingSection(props: NexDriftClosingProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <NexDriftClosingMobile {...props} />;
  if (bp === "tablet") return <NexDriftClosingTablet {...props} />;
  return <NexDriftClosingDesktop {...props} />;
}
