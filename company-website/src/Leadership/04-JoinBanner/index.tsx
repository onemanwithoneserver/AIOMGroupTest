import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { JoinBannerProps } from "./data";
import JoinBannerDesktop from "./desktop";
import JoinBannerTablet from "./tablet";
import JoinBannerMobile from "./mobile";

export default function JoinBanner({ onNavigate }: JoinBannerProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <JoinBannerMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <JoinBannerTablet onNavigate={onNavigate} />;
  return <JoinBannerDesktop onNavigate={onNavigate} />;
}
