import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { ClinicProSectionProps } from "./data";
import ClinicProHeroDesktop from "./desktop";
import ClinicProHeroTablet from "./tablet";
import ClinicProHeroMobile from "./mobile";

export default function ClinicProHero({ onNavigate }: ClinicProSectionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ClinicProHeroMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ClinicProHeroTablet onNavigate={onNavigate} />;
  return <ClinicProHeroDesktop onNavigate={onNavigate} />;
}
