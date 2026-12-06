import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { AboutSectionProps } from "./data";
import AboutDesktop from "./desktop";
import AboutTablet from "./tablet";
import AboutMobile from "./mobile";

export default function About({ onNavigate }: AboutSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <AboutMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <AboutTablet onNavigate={onNavigate} />;
  return <AboutDesktop onNavigate={onNavigate} />;
}
