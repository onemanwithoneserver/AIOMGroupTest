import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { EmplOSClosingProps } from "./data";
import EmplOSClosingDesktop from "./desktop";
import EmplOSClosingTablet from "./tablet";
import EmplOSClosingMobile from "./mobile";

export default function EmplOSClosingSection(props: EmplOSClosingProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <EmplOSClosingMobile {...props} />;
  if (bp === "tablet") return <EmplOSClosingTablet {...props} />;
  return <EmplOSClosingDesktop {...props} />;
}
