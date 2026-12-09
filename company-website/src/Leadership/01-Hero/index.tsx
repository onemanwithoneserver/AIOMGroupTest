import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import type { LeadershipHeroProps } from "./data";
import LeadershipHeroDesktop from "./desktop";
import LeadershipHeroTablet from "./tablet";
import LeadershipHeroMobile from "./mobile";

export default function LeadershipHero({ onNavigate }: LeadershipHeroProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <LeadershipHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <LeadershipHeroTablet onNavigate={onNavigate} />;
  return <LeadershipHeroDesktop onNavigate={onNavigate} />;
}
