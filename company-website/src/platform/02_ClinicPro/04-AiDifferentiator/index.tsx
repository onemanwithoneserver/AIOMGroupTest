import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import AiDifferentiatorDesktop from "./desktop";
import AiDifferentiatorTablet from "./tablet";
import AiDifferentiatorMobile from "./mobile";

export default function AiDifferentiator() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <AiDifferentiatorMobile />;
  if (bp === "tablet") return <AiDifferentiatorTablet />;
  return <AiDifferentiatorDesktop />;
}
