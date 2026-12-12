import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import ClinicalWorkflowsDesktop from "./desktop";
import ClinicalWorkflowsTablet from "./tablet";
import ClinicalWorkflowsMobile from "./mobile";

export default function ClinicalWorkflows() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ClinicalWorkflowsMobile />;
  if (bp === "tablet") return <ClinicalWorkflowsTablet />;
  return <ClinicalWorkflowsDesktop />;
}
