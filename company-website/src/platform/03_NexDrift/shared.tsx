import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DnsOutlinedIcon from "@mui/icons-material/DnsOutlined";
import DomainOutlinedIcon from "@mui/icons-material/DomainOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import FingerprintOutlinedIcon from "@mui/icons-material/FingerprintOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import LanOutlinedIcon from "@mui/icons-material/LanOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import PolicyOutlinedIcon from "@mui/icons-material/PolicyOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import RadarOutlinedIcon from "@mui/icons-material/RadarOutlined";
import RestoreOutlinedIcon from "@mui/icons-material/RestoreOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";

export type NexDriftIconKey =
  | "fingerprint"
  | "radar"
  | "audit"
  | "wrench"
  | "verified"
  | "eye"
  | "policy"
  | "server"
  | "database"
  | "globe"
  | "network"
  | "cloud"
  | "layers"
  | "containers"
  | "shield"
  | "dashboard"
  | "pulse"
  | "workflow"
  | "resilience"
  | "key"
  | "settings"
  | "search"
  | "history"
  | "trending"
  | "schedule"
  | "ai"
  | "rollback"
  | "link"
  | "document"
  | "lock"
  | "domain"
  | "admin"
  | "speed"
  | "target"
  | "rocket"
  | "terminal"
  | "warning"
  | "check"
  | "hub"
  | "timeline"
  | "receipt"
  | "security";

export function NexDriftIcon({
  name,
  size = 18,
  className = "",
}: {
  name: NexDriftIconKey;
  size?: number;
  className?: string;
}) {
  const props = {
    sx: { fontSize: size },
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "fingerprint":
      return <FingerprintOutlinedIcon {...props} />;
    case "radar":
      return <RadarOutlinedIcon {...props} />;
    case "audit":
      return <FactCheckOutlinedIcon {...props} />;
    case "wrench":
      return <BuildOutlinedIcon {...props} />;
    case "verified":
      return <VerifiedUserOutlinedIcon {...props} />;
    case "eye":
      return <VisibilityOutlinedIcon {...props} />;
    case "policy":
      return <PolicyOutlinedIcon {...props} />;
    case "server":
      return <DnsOutlinedIcon {...props} />;
    case "database":
      return <StorageOutlinedIcon {...props} />;
    case "globe":
      return <PublicOutlinedIcon {...props} />;
    case "network":
      return <LanOutlinedIcon {...props} />;
    case "cloud":
      return <CloudOutlinedIcon {...props} />;
    case "layers":
      return <LayersOutlinedIcon {...props} />;
    case "containers":
      return <Inventory2OutlinedIcon {...props} />;
    case "shield":
      return <ShieldOutlinedIcon {...props} />;
    case "dashboard":
      return <DashboardOutlinedIcon {...props} />;
    case "pulse":
      return <MonitorHeartOutlinedIcon {...props} />;
    case "workflow":
      return <AccountTreeOutlinedIcon {...props} />;
    case "resilience":
      return <AssessmentOutlinedIcon {...props} />;
    case "key":
      return <KeyOutlinedIcon {...props} />;
    case "settings":
      return <SettingsOutlinedIcon {...props} />;
    case "search":
      return <SearchOutlinedIcon {...props} />;
    case "history":
      return <HistoryOutlinedIcon {...props} />;
    case "trending":
      return <TrendingUpOutlinedIcon {...props} />;
    case "schedule":
      return <ScheduleOutlinedIcon {...props} />;
    case "ai":
      return <AutoAwesomeOutlinedIcon {...props} />;
    case "rollback":
      return <RestoreOutlinedIcon {...props} />;
    case "link":
      return <LinkOutlinedIcon {...props} />;
    case "document":
      return <DescriptionOutlinedIcon {...props} />;
    case "lock":
      return <LockOutlinedIcon {...props} />;
    case "domain":
      return <DomainOutlinedIcon {...props} />;
    case "admin":
      return <AdminPanelSettingsOutlinedIcon {...props} />;
    case "speed":
      return <SpeedOutlinedIcon {...props} />;
    case "target":
      return <TrackChangesOutlinedIcon {...props} />;
    case "rocket":
      return <RocketLaunchOutlinedIcon {...props} />;
    case "terminal":
      return <TerminalOutlinedIcon {...props} />;
    case "warning":
      return <WarningAmberOutlinedIcon {...props} />;
    case "check":
      return <CheckCircleOutlineOutlinedIcon {...props} />;
    case "hub":
      return <HubOutlinedIcon {...props} />;
    case "timeline":
      return <TimelineOutlinedIcon {...props} />;
    case "receipt":
      return <AssignmentTurnedInOutlinedIcon {...props} />;
    case "security":
      return <SecurityOutlinedIcon {...props} />;
  }
}
