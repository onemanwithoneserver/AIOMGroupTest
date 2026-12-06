import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { AboutHeroProps } from "./data";
import AboutHeroDesktop from "./desktop";
import AboutHeroTablet from "./tablet";
import AboutHeroMobile from "./mobile";

export default function AboutHero({ onNavigate }: AboutHeroProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <AboutHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <AboutHeroTablet onNavigate={onNavigate} />;
  return <AboutHeroDesktop onNavigate={onNavigate} />;
}
