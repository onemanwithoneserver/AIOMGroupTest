import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { CampusXClosingProps } from "./data";
import CampusXClosingDesktop from "./desktop";
import CampusXClosingTablet from "./tablet";
import CampusXClosingMobile from "./mobile";

export default function CampusXClosingSection(props: CampusXClosingProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CampusXClosingMobile {...props} />;
  if (bp === "tablet") return <CampusXClosingTablet {...props} />;
  return <CampusXClosingDesktop {...props} />;
}
