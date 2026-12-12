import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import EcosystemDesktop from "./desktop";
import EcosystemMobile from "./mobile";
import EcosystemTablet from "./tablet";

export default function EcosystemSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <EcosystemMobile />;
  if (bp === "tablet") return <EcosystemTablet />;
  return <EcosystemDesktop onNavigate={onNavigate} />;
}
