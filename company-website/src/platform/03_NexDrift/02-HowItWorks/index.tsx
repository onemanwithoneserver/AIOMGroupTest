import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import HowItWorksDesktop from "./desktop";
import HowItWorksMobile from "./mobile";
import HowItWorksTablet from "./tablet";

export default function HowItWorksSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <HowItWorksMobile />;
  if (bp === "tablet") return <HowItWorksTablet />;
  return <HowItWorksDesktop onNavigate={onNavigate} />;
}
