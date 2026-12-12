import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { MedisysClosingProps } from "./data";
import MedisysClosingDesktop from "./desktop";
import MedisysClosingTablet from "./tablet";
import MedisysClosingMobile from "./mobile";

export default function MedisysClosing({ onNavigate }: MedisysClosingProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <MedisysClosingMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <MedisysClosingTablet onNavigate={onNavigate} />;
  return <MedisysClosingDesktop onNavigate={onNavigate} />;
}
