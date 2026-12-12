import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CloudDoneOutlinedIcon from "@mui/icons-material/CloudDoneOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import HealthAndSafetyOutlinedIcon from "@mui/icons-material/HealthAndSafetyOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import LocalPharmacyOutlinedIcon from "@mui/icons-material/LocalPharmacyOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import MemoryOutlinedIcon from "@mui/icons-material/MemoryOutlined";
import MicNoneOutlinedIcon from "@mui/icons-material/MicNoneOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import SyncOutlinedIcon from "@mui/icons-material/SyncOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";

export type ClinicProIconKey =
  | "hospital"
  | "doctor"
  | "dental"
  | "wellness"
  | "ai"
  | "mic"
  | "brain"
  | "branch"
  | "building"
  | "groups"
  | "calendar"
  | "dashboard"
  | "inventory"
  | "pharmacy"
  | "billing"
  | "document"
  | "bell"
  | "reports"
  | "shield"
  | "verified"
  | "search"
  | "rocket"
  | "tune"
  | "school"
  | "support"
  | "layers"
  | "globe"
  | "hub"
  | "sync"
  | "warning"
  | "check"
  | "settings"
  | "audit"
  | "cloud"
  | "admin"
  | "receipt";

export function ClinicProIcon({
  name,
  size = 18,
  className = "",
}: {
  name: ClinicProIconKey;
  size?: number;
  className?: string;
}) {
  const props = {
    sx: { fontSize: size },
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "hospital":
      return <LocalHospitalOutlinedIcon {...props} />;
    case "doctor":
      return <MedicalServicesOutlinedIcon {...props} />;
    case "dental":
      return <HealthAndSafetyOutlinedIcon {...props} />;
    case "wellness":
      return <SpaOutlinedIcon {...props} />;
    case "ai":
      return <AutoAwesomeOutlinedIcon {...props} />;
    case "mic":
      return <MicNoneOutlinedIcon {...props} />;
    case "brain":
      return <MemoryOutlinedIcon {...props} />;
    case "branch":
      return <AccountTreeOutlinedIcon {...props} />;
    case "building":
      return <BusinessOutlinedIcon {...props} />;
    case "groups":
      return <GroupsOutlinedIcon {...props} />;
    case "calendar":
      return <CalendarMonthOutlinedIcon {...props} />;
    case "dashboard":
      return <DashboardOutlinedIcon {...props} />;
    case "inventory":
      return <Inventory2OutlinedIcon {...props} />;
    case "pharmacy":
      return <LocalPharmacyOutlinedIcon {...props} />;
    case "billing":
      return <ReceiptLongOutlinedIcon {...props} />;
    case "document":
      return <DescriptionOutlinedIcon {...props} />;
    case "bell":
      return <NotificationsActiveOutlinedIcon {...props} />;
    case "reports":
      return <AssessmentOutlinedIcon {...props} />;
    case "shield":
      return <SecurityOutlinedIcon {...props} />;
    case "verified":
      return <VerifiedUserOutlinedIcon {...props} />;
    case "search":
      return <SearchOutlinedIcon {...props} />;
    case "rocket":
      return <RocketLaunchOutlinedIcon {...props} />;
    case "tune":
      return <TuneOutlinedIcon {...props} />;
    case "school":
      return <SchoolOutlinedIcon {...props} />;
    case "support":
      return <SupportAgentOutlinedIcon {...props} />;
    case "layers":
      return <LayersOutlinedIcon {...props} />;
    case "globe":
      return <PublicOutlinedIcon {...props} />;
    case "hub":
      return <HubOutlinedIcon {...props} />;
    case "sync":
      return <SyncOutlinedIcon {...props} />;
    case "warning":
      return <WarningAmberOutlinedIcon {...props} />;
    case "check":
      return <CheckCircleOutlineOutlinedIcon {...props} />;
    case "settings":
      return <SettingsOutlinedIcon {...props} />;
    case "audit":
      return <FactCheckOutlinedIcon {...props} />;
    case "cloud":
      return <CloudDoneOutlinedIcon {...props} />;
    case "admin":
      return <AdminPanelSettingsOutlinedIcon {...props} />;
    case "receipt":
      return <AssignmentTurnedInOutlinedIcon {...props} />;
  }
}
