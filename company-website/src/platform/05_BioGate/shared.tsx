import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import FlightTakeoffOutlinedIcon from "@mui/icons-material/FlightTakeoffOutlined";
import GraphicEqOutlinedIcon from "@mui/icons-material/GraphicEqOutlined";
import HealthAndSafetyOutlinedIcon from "@mui/icons-material/HealthAndSafetyOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import PolicyOutlinedIcon from "@mui/icons-material/PolicyOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import RadarOutlinedIcon from "@mui/icons-material/RadarOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";

export type BioGateIconKey =
  | "sensors"
  | "radar"
  | "thermal"
  | "camera"
  | "acoustic"
  | "ai"
  | "copilot"
  | "dashboard"
  | "flight"
  | "globe"
  | "health"
  | "hospital"
  | "insights"
  | "layers"
  | "lock"
  | "pulse"
  | "shield"
  | "security"
  | "verified"
  | "hub"
  | "policy"
  | "admin"
  | "workflow"
  | "check";

export function BioGateIcon({
  name,
  size = 18,
  className = "",
}: {
  name: BioGateIconKey;
  size?: number;
  className?: string;
}) {
  const props = {
    sx: { fontSize: size },
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "sensors":
      return <SensorsOutlinedIcon {...props} />;
    case "radar":
      return <RadarOutlinedIcon {...props} />;
    case "thermal":
      return <ThermostatOutlinedIcon {...props} />;
    case "camera":
      return <VideocamOutlinedIcon {...props} />;
    case "acoustic":
      return <GraphicEqOutlinedIcon {...props} />;
    case "ai":
      return <AutoAwesomeOutlinedIcon {...props} />;
    case "copilot":
      return <SmartToyOutlinedIcon {...props} />;
    case "dashboard":
      return <DashboardOutlinedIcon {...props} />;
    case "flight":
      return <FlightTakeoffOutlinedIcon {...props} />;
    case "globe":
      return <PublicOutlinedIcon {...props} />;
    case "health":
      return <HealthAndSafetyOutlinedIcon {...props} />;
    case "hospital":
      return <LocalHospitalOutlinedIcon {...props} />;
    case "insights":
      return <InsightsOutlinedIcon {...props} />;
    case "layers":
      return <LayersOutlinedIcon {...props} />;
    case "lock":
      return <LockOutlinedIcon {...props} />;
    case "pulse":
      return <MonitorHeartOutlinedIcon {...props} />;
    case "shield":
      return <ShieldOutlinedIcon {...props} />;
    case "security":
      return <SecurityOutlinedIcon {...props} />;
    case "verified":
      return <VerifiedUserOutlinedIcon {...props} />;
    case "hub":
      return <HubOutlinedIcon {...props} />;
    case "policy":
      return <PolicyOutlinedIcon {...props} />;
    case "admin":
      return <AdminPanelSettingsOutlinedIcon {...props} />;
    case "workflow":
      return <AccountTreeOutlinedIcon {...props} />;
    case "check":
      return <CheckCircleOutlineOutlinedIcon {...props} />;
  }
}
