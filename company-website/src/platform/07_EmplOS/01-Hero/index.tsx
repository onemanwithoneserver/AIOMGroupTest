import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { EmplOSSectionProps } from "./data";
import EmplOSHeroDesktop from "./desktop";
import EmplOSHeroTablet from "./tablet";
import EmplOSHeroMobile from "./mobile";

export default function EmplOSHeroSection(props: EmplOSSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <EmplOSHeroMobile {...props} />;
  if (bp === "tablet") return <EmplOSHeroTablet {...props} />;
  return <EmplOSHeroDesktop {...props} />;
}
