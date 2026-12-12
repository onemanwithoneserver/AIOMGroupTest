import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { OrganNestClosingProps } from "./data";
import OrganNestClosingDesktop from "./desktop";
import OrganNestClosingMobile from "./mobile";
import OrganNestClosingTablet from "./tablet";

export default function OrganNestClosingSection(props: OrganNestClosingProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <OrganNestClosingMobile {...props} />;
  if (bp === "tablet") return <OrganNestClosingTablet {...props} />;
  return <OrganNestClosingDesktop {...props} />;
}
