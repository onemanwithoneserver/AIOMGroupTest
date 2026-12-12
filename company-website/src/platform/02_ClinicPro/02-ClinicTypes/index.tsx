import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import ClinicTypesDesktop from "./desktop";
import ClinicTypesTablet from "./tablet";
import ClinicTypesMobile from "./mobile";

export default function ClinicTypes({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ClinicTypesMobile />;
  if (bp === "tablet") return <ClinicTypesTablet />;
  return <ClinicTypesDesktop onNavigate={onNavigate} />;
}
