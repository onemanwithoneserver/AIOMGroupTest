import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { BioGateClosingProps } from "./data";
import BioGateClosingDesktop from "./desktop";
import BioGateClosingMobile from "./mobile";
import BioGateClosingTablet from "./tablet";

export default function BioGateClosingSection(props: BioGateClosingProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <BioGateClosingMobile {...props} />;
  if (bp === "tablet") return <BioGateClosingTablet {...props} />;
  return <BioGateClosingDesktop {...props} />;
}
