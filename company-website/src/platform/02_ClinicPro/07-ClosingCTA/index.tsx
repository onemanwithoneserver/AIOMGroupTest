import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { ClinicProClosingProps } from "./data";
import ClinicProClosingDesktop from "./desktop";
import ClinicProClosingTablet from "./tablet";
import ClinicProClosingMobile from "./mobile";

export default function ClinicProClosing({ onNavigate }: ClinicProClosingProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ClinicProClosingMobile onNavigate={onNavigate} />;
  if (bp === "tablet") return <ClinicProClosingTablet onNavigate={onNavigate} />;
  return <ClinicProClosingDesktop onNavigate={onNavigate} />;
}
