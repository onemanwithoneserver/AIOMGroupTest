import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { CampusXSectionProps } from "./data";
import CampusXHeroDesktop from "./desktop";
import CampusXHeroTablet from "./tablet";
import CampusXHeroMobile from "./mobile";

export default function CampusXHeroSection(props: CampusXSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CampusXHeroMobile {...props} />;
  if (bp === "tablet") return <CampusXHeroTablet {...props} />;
  return <CampusXHeroDesktop {...props} />;
}
