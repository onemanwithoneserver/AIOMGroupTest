import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { NexDriftSectionProps } from "./data";
import NexDriftHeroDesktop from "./desktop";
import NexDriftHeroTablet from "./tablet";
import NexDriftHeroMobile from "./mobile";

export default function NexDriftHero({ onNavigate }: NexDriftSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <NexDriftHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <NexDriftHeroTablet onNavigate={onNavigate} />;
  return <NexDriftHeroDesktop onNavigate={onNavigate} />;
}
