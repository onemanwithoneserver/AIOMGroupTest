import { useState } from "react";
import { motion } from "motion/react";
import { Icon3D, type Icon3DName } from "../../components/ui/Icon3D";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CloudDoneOutlinedIcon from "@mui/icons-material/CloudDoneOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import EmergencyOutlinedIcon from "@mui/icons-material/EmergencyOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import HealthAndSafetyOutlinedIcon from "@mui/icons-material/HealthAndSafetyOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import LocalPharmacyOutlinedIcon from "@mui/icons-material/LocalPharmacyOutlined";
import MedicalInformationOutlinedIcon from "@mui/icons-material/MedicalInformationOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import MedicationOutlinedIcon from "@mui/icons-material/MedicationOutlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import PregnantWomanOutlinedIcon from "@mui/icons-material/PregnantWomanOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import ScienceOutlinedIcon from "@mui/icons-material/ScienceOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import SwapVertOutlinedIcon from "@mui/icons-material/SwapVertOutlined";
import SyncAltOutlinedIcon from "@mui/icons-material/SyncAltOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import AccessibilityNewOutlinedIcon from "@mui/icons-material/AccessibilityNewOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";

export type MedisysIconKey =
  | "hospital"
  | "record"
  | "workflow"
  | "trending"
  | "storage"
  | "personAdd"
  | "calendar"
  | "emergency"
  | "bed"
  | "doctor"
  | "lab"
  | "pharmacy"
  | "billing"
  | "ot"
  | "reports"
  | "shield"
  | "groups"
  | "heart"
  | "monitor"
  | "brain"
  | "maternity"
  | "ortho"
  | "cart"
  | "inventory"
  | "swap"
  | "bell"
  | "check"
  | "settings"
  | "cloud"
  | "security"
  | "badge"
  | "hub"
  | "document"
  | "receipt"
  | "video"
  | "home"
  | "family"
  | "physio"
  | "bank"
  | "user"
  | "wallet"
  | "warning"
  | "search"
  | "lightbulb"
  | "rocket"
  | "handshake"
  | "pill"
  | "layers"
  | "science"
  | "audit"
  | "dashboard"
  | "speed"
  | "verified"
  | "building"
  | "sync"
  | "event"
  | "admin";

export function MedisysIcon({
  name,
  size = 20,
  className = "",
}: {
  name: MedisysIconKey;
  size?: number;
  className?: string;
}) {
  const props = { sx: { fontSize: size }, className, "aria-hidden": true as const };

  switch (name) {
    case "hospital":
      return <LocalHospitalOutlinedIcon {...props} />;
    case "record":
      return <MedicalInformationOutlinedIcon {...props} />;
    case "workflow":
      return <HubOutlinedIcon {...props} />;
    case "trending":
      return <TrendingUpOutlinedIcon {...props} />;
    case "storage":
      return <StorageOutlinedIcon {...props} />;
    case "personAdd":
      return <PersonAddAltOutlinedIcon {...props} />;
    case "calendar":
      return <CalendarMonthOutlinedIcon {...props} />;
    case "emergency":
      return <EmergencyOutlinedIcon {...props} />;
    case "bed":
      return <HotelOutlinedIcon {...props} />;
    case "doctor":
      return <MedicalServicesOutlinedIcon {...props} />;
    case "lab":
      return <ScienceOutlinedIcon {...props} />;
    case "science":
      return <BiotechOutlinedIcon {...props} />;
    case "pharmacy":
      return <LocalPharmacyOutlinedIcon {...props} />;
    case "pill":
      return <MedicationOutlinedIcon {...props} />;
    case "billing":
      return <ReceiptLongOutlinedIcon {...props} />;
    case "ot":
      return <HealthAndSafetyOutlinedIcon {...props} />;
    case "reports":
      return <AssessmentOutlinedIcon {...props} />;
    case "shield":
      return <ShieldOutlinedIcon {...props} />;
    case "groups":
      return <GroupsOutlinedIcon {...props} />;
    case "heart":
      return <FavoriteBorderOutlinedIcon {...props} />;
    case "monitor":
      return <MonitorHeartOutlinedIcon {...props} />;
    case "brain":
      return <PsychologyOutlinedIcon {...props} />;
    case "maternity":
      return <PregnantWomanOutlinedIcon {...props} />;
    case "ortho":
      return <AccessibilityNewOutlinedIcon {...props} />;
    case "cart":
      return <ShoppingCartOutlinedIcon {...props} />;
    case "inventory":
      return <Inventory2OutlinedIcon {...props} />;
    case "swap":
      return <SwapVertOutlinedIcon {...props} />;
    case "bell":
      return <NotificationsActiveOutlinedIcon {...props} />;
    case "check":
      return <CheckCircleOutlineOutlinedIcon {...props} />;
    case "settings":
      return <SettingsOutlinedIcon {...props} />;
    case "cloud":
      return <CloudDoneOutlinedIcon {...props} />;
    case "security":
      return <SecurityOutlinedIcon {...props} />;
    case "badge":
      return <BadgeOutlinedIcon {...props} />;
    case "hub":
      return <HubOutlinedIcon {...props} />;
    case "document":
      return <DescriptionOutlinedIcon {...props} />;
    case "receipt":
      return <AssignmentTurnedInOutlinedIcon {...props} />;
    case "video":
      return <VideocamOutlinedIcon {...props} />;
    case "home":
      return <HomeOutlinedIcon {...props} />;
    case "family":
      return <Diversity3OutlinedIcon {...props} />;
    case "physio":
      return <AccessibilityNewOutlinedIcon {...props} />;
    case "bank":
      return <AccountBalanceOutlinedIcon {...props} />;
    case "user":
      return <PersonOutlineOutlinedIcon {...props} />;
    case "wallet":
      return <AccountBalanceWalletOutlinedIcon {...props} />;
    case "warning":
      return <WarningAmberOutlinedIcon {...props} />;
    case "search":
      return <SearchOutlinedIcon {...props} />;
    case "lightbulb":
      return <LightbulbOutlinedIcon {...props} />;
    case "rocket":
      return <RocketLaunchOutlinedIcon {...props} />;
    case "handshake":
      return <HandshakeOutlinedIcon {...props} />;
    case "layers":
      return <LayersOutlinedIcon {...props} />;
    case "audit":
      return <FactCheckOutlinedIcon {...props} />;
    case "dashboard":
      return <DashboardOutlinedIcon {...props} />;
    case "speed":
      return <SpeedOutlinedIcon {...props} />;
    case "verified":
      return <VerifiedUserOutlinedIcon {...props} />;
    case "building":
      return <BusinessOutlinedIcon {...props} />;
    case "sync":
      return <SyncAltOutlinedIcon {...props} />;
    case "event":
      return <EventAvailableOutlinedIcon {...props} />;
    case "admin":
      return <AdminPanelSettingsOutlinedIcon {...props} />;
  }
}

export function MedisysEyebrow({
  label,
  variant = "teal-orange",
  className = "",
}: {
  label: string;
  variant?: "teal-orange" | "navy-orange";
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#0D7A7E] dark:text-teal-300">
        {label}
      </div>
      <div className="mt-2 flex items-center gap-1" aria-hidden="true">
        <span
          className="h-[3.5px] w-11 rounded-full"
          style={{
            backgroundColor:
              variant === "navy-orange" ? "#0B1E47" : "#0D7A7E",
          }}
        />
        <span className="h-[3.5px] w-6 rounded-full bg-[#EA6B1F]" />
      </div>
    </div>
  );
}

export function MedisysInfoBanner({
  text,
  tone = "blue",
  prefix,
}: {
  text: string;
  tone?: "blue" | "amber";
  prefix?: string;
}) {
  const isAmber = tone === "amber";
  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-[12.5px] leading-[1.55] ${
        isAmber
          ? "border-[#F9D8B6] bg-[#FFF8F1] text-[#7C3A10] dark:border-amber-700/40 dark:bg-amber-950/30 dark:text-amber-200"
          : "border-[#CBE0FA] bg-[#EFF6FF] text-[#1E3A5F] dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-100"
      }`}
    >
      <span
        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${
          isAmber ? "bg-[#EA6B1F]" : "bg-[#0070D2]"
        }`}
        aria-hidden="true"
      >
        <InfoOutlinedIcon sx={{ fontSize: 15 }} />
      </span>
      <span className="border-l border-current/20 pl-3">
        {prefix && <strong className="font-bold">{prefix} </strong>}
        {text}
      </span>
    </div>
  );
}

const monitorSidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" as const },
  { id: "registration", label: "Registration", icon: "personAdd" as const },
  { id: "opd", label: "Outpatient", icon: "doctor" as const },
  { id: "ipd", label: "Inpatient", icon: "bed" as const },
  { id: "lab", label: "Laboratory", icon: "lab" as const },
  { id: "radiology", label: "Radiology", icon: "monitor" as const },
  { id: "pharmacy", label: "Pharmacy", icon: "pharmacy" as const },
  { id: "ot", label: "Operation Theatre", icon: "ot" as const },
  { id: "billing", label: "Billing", icon: "billing" as const },
  { id: "reports", label: "Reports", icon: "reports" as const },
];

const monitorKpis = [
  {
    id: "opd",
    label: "Today's OPD",
    value: "248",
    delta: "+12%",
    color: "#0070D2",
    soft: "#EEF6FF",
    icon: "groups" as const,
  },
  {
    id: "ipd",
    label: "Inpatients",
    value: "86",
    delta: "+5%",
    color: "#0D7A7E",
    soft: "#EAF8F7",
    icon: "bed" as const,
  },
  {
    id: "lab",
    label: "Laboratory Tests",
    value: "320",
    delta: "+8%",
    color: "#0284C7",
    soft: "#ECFEFF",
    icon: "lab" as const,
  },
  {
    id: "pharmacy",
    label: "Pharmacy Orders",
    value: "156",
    delta: "+10%",
    color: "#EA6B1F",
    soft: "#FFF4EA",
    icon: "pill" as const,
  },
];

const monitorPatients = [
  {
    no: 1,
    name: "Lim Wei Choon",
    cat: "OPD",
    dept: "General Medicine",
    status: "Checked In",
    badge: "bg-emerald-50 text-emerald-700",
  },
  {
    no: 2,
    name: "Aishwarya Menon",
    cat: "IPD",
    dept: "Orthopaedics",
    status: "Admitted",
    badge: "bg-sky-50 text-sky-700",
  },
  {
    no: 3,
    name: "Rahman Bin Ali",
    cat: "OPD",
    dept: "Paediatrics",
    status: "In Consultation",
    badge: "bg-amber-50 text-amber-700",
  },
  {
    no: 4,
    name: "Tan Siew Ling",
    cat: "OPD",
    dept: "Obstetrics & Gyn",
    status: "Checked In",
    badge: "bg-emerald-50 text-emerald-700",
  },
];

export function MedisysDesktopMonitor({ compact = false }: { compact?: boolean }) {
  const [activeNav, setActiveNav] = useState("dashboard");

  return (
    <div className="relative mx-auto w-full select-none">
      {/* Monitor Outer Bezel */}
      <div className="rounded-[20px] border-[6px] border-[#0B1426] bg-[#0B1426] shadow-[0_32px_70px_-22px_rgba(11,30,71,0.42)]">
        <div className="overflow-hidden rounded-[13px] bg-[#F4F8FD]">
          <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-[126px_minmax(0,1fr)]"}`}>
            {/* Left Dark Sidebar */}
            {!compact && (
              <div className="bg-[#0B1E47] p-2.5 text-white">
                <div className="mb-2.5 flex items-center gap-1.5 border-b border-white/10 px-1.5 pb-2">
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-[#0070D2] text-[10px] font-bold">
                    M
                  </span>
                  <span className="font-display text-[11px] font-bold tracking-wide text-white">
                    MEDISYS™
                  </span>
                </div>
                <div className="space-y-0.5">
                  {monitorSidebarItems.map((item) => {
                    const active = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNav(item.id)}
                        className={`flex w-full cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-left text-[10px] font-medium transition-colors ${
                          active
                            ? "bg-[#0070D2] font-semibold text-white shadow-xs"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <MedisysIcon name={item.icon} size={12} />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Right Main Screen */}
            <div className="p-3 sm:p-3.5">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-2 pb-2.5">
                <div className="font-display text-[13px] font-bold text-[#0B1E47]">
                  Hospital Command Dashboard
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                  <span className="rounded-full border border-[#DCE7F6] bg-white px-2.5 py-0.5 text-[9.5px] text-slate-400">
                    Search patient, MRN, or module...
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
              </div>

              {/* 4 KPI Tiles */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {monitorKpis.map((kpi) => {
                  const highlighted = activeNav === kpi.id;
                  return (
                    <motion.div
                      key={kpi.id}
                      animate={{ y: highlighted ? -2 : 0 }}
                      className={`rounded-lg border bg-white p-2 shadow-2xs transition-all ${
                        highlighted
                          ? "border-[#0070D2] ring-2 ring-[#0070D2]/20"
                          : "border-[#E2ECF8]"
                      }`}
                    >
                      <div className="text-[9px] font-semibold text-slate-500">
                        {kpi.label}
                      </div>
                      <div className="mt-1 flex items-center gap-1.5">
                        <span
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-md"
                          style={{ backgroundColor: kpi.soft, color: kpi.color }}
                        >
                          <MedisysIcon name={kpi.icon} size={13} />
                        </span>
                        <div>
                          <div className="font-display text-[13.5px] font-bold leading-none text-[#0B1E47]">
                            {kpi.value}
                          </div>
                          <div className="mt-0.5 text-[8.5px] font-bold text-emerald-600">
                            {kpi.delta}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Charts Row */}
              <div className="mt-2.5 grid grid-cols-12 gap-2">
                {/* Line Chart */}
                <div className="col-span-7 rounded-lg border border-[#E2ECF8] bg-white p-2.5">
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className="font-bold text-[#0B1E47]">Patient Visits</span>
                    <div className="flex items-center gap-2 text-[8.5px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0070D2]" />
                        OPD
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#EA6B1F]" />
                        IPD
                      </span>
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 210 72"
                    className="mt-1.5 h-[68px] w-full overflow-visible"
                    aria-hidden="true"
                  >
                    {[15, 35, 55].map((y) => (
                      <line
                        key={y}
                        x1="6"
                        y1={y}
                        x2="204"
                        y2={y}
                        stroke="#E8F0FA"
                        strokeWidth="1"
                      />
                    ))}
                    <path
                      d="M10,50 L42,40 L74,24 L106,33 L138,20 L170,28 L200,17 L200,64 L10,64 Z"
                      fill="rgba(0,112,210,0.09)"
                    />
                    <polyline
                      fill="none"
                      stroke="#0070D2"
                      strokeWidth="2"
                      points="10,50 42,40 74,24 106,33 138,20 170,28 200,17"
                    />
                    <polyline
                      fill="none"
                      stroke="#EA6B1F"
                      strokeWidth="1.8"
                      points="10,57 42,54 74,47 106,50 138,44 170,48 200,42"
                    />
                    {[
                      [10, 50],
                      [42, 40],
                      [74, 24],
                      [106, 33],
                      [138, 20],
                      [170, 28],
                      [200, 17],
                    ].map(([cx, cy], idx) => (
                      <circle
                        key={idx}
                        cx={cx}
                        cy={cy}
                        r="2.4"
                        fill="#ffffff"
                        stroke="#0070D2"
                        strokeWidth="1.6"
                      />
                    ))}
                  </svg>
                </div>

                {/* Donut Chart */}
                <div className="col-span-5 rounded-lg border border-[#E2ECF8] bg-white p-2.5">
                  <div className="text-[9.5px] font-bold text-[#0B1E47]">
                    Department Utilization
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="relative h-[60px] w-[60px] shrink-0">
                      <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="none"
                          stroke="#E8F0FA"
                          strokeWidth="4.2"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="none"
                          stroke="#0070D2"
                          strokeWidth="4.2"
                          strokeDasharray="34 85"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="none"
                          stroke="#0D7A7E"
                          strokeWidth="4.2"
                          strokeDasharray="20 85"
                          strokeDashoffset="-34"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="13.5"
                          fill="none"
                          stroke="#EA6B1F"
                          strokeWidth="4.2"
                          strokeDasharray="16 85"
                          strokeDashoffset="-54"
                        />
                      </svg>
                      <span className="absolute inset-0 grid place-items-center font-display text-[11px] font-bold text-[#0B1E47]">
                        78%
                      </span>
                    </div>
                    <div className="space-y-1 text-[8.5px] font-medium text-slate-600">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0070D2]" />
                        OPD / IPD
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0D7A7E]" />
                        Lab / Rad
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#EA6B1F]" />
                        Pharmacy / OT
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Patients Table */}
              {!compact && (
                <div className="mt-2.5 rounded-lg border border-[#E2ECF8] bg-white p-2.5">
                  <div className="mb-1.5 flex items-center justify-between text-[9.5px]">
                    <span className="font-bold text-[#0B1E47]">Recent Patients</span>
                    <span className="text-[8.5px] font-semibold text-[#0070D2]">
                      Unified Record Live
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100 text-[9px]">
                    {monitorPatients.map((p) => (
                      <div
                        key={p.no}
                        className="grid grid-cols-[16px_1.2fr_0.55fr_1.15fr_0.85fr] items-center gap-1 py-1 text-slate-700"
                      >
                        <span className="text-slate-400">{p.no}</span>
                        <span className="truncate font-semibold text-[#0B1E47]">
                          {p.name}
                        </span>
                        <span className="font-medium text-slate-500">{p.cat}</span>
                        <span className="truncate text-slate-600">{p.dept}</span>
                        <span
                          className={`justify-self-end rounded-full px-1.5 py-0.5 text-[8px] font-bold ${p.badge}`}
                        >
                          {p.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Monitor Stand */}
      <div className="mx-auto flex flex-col items-center" aria-hidden="true">
        <div className="h-4 w-20 bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8] shadow-inner dark:from-slate-600 dark:to-slate-700" />
        <div className="h-2 w-40 rounded-full bg-gradient-to-r from-[#CBD5E1] via-[#E2E8F0] to-[#CBD5E1] shadow-md dark:from-slate-700 dark:via-slate-600 dark:to-slate-700" />
      </div>
    </div>
  );
}

export interface MedisysCertificationCardItem {
  id: string;
  code: string;
  title: string;
  category: string;
  status: string;
  desc: string;
  icon: Icon3DName;
  accent: string;
  tags: string[];
}

export function MedisysCertificationCard({
  cert,
  compact = false,
}: {
  cert: MedisysCertificationCardItem;
  compact?: boolean;
}) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`group flex h-full flex-col rounded-[14px] border bg-[var(--surface-solid)] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13),0_2px_8px_-2px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.52)] ${
        compact ? "p-5" : "p-6"
      }`}
      style={{
        borderColor: `${cert.accent}38`,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <Icon3D name={cert.icon} size={compact ? 38 : 44} bgGradient={cert.accent} flat />
        <span
          className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em]"
          style={{
            backgroundColor: `${cert.accent}18`,
            color: cert.accent,
          }}
        >
          {cert.code}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.11em] text-[var(--text-muted)]">
          {cert.category}
        </span>
        <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0F766E] dark:text-[#5EEAD4]">
          {cert.status}
        </span>
      </div>

      <h3
        className={`mt-1.5 font-display font-bold tracking-[-0.015em] text-[#0F172A] dark:text-white ${
          compact ? "text-[17px]" : "text-[18.5px]"
        }`}
      >
        {cert.title}
      </h3>
      <p className="mt-2 text-[13.5px] leading-[1.64] text-[#334155] dark:text-slate-300">
        {cert.desc}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {cert.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

/** Tactile glossy icon tile matching MedisysHeroVisual */
export function MedisysIconBadge({
  icon,
  color,
  size = "md",
  className = "",
}: {
  icon: MedisysIconKey;
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "h-7 w-7 rounded-[8px]"
      : size === "lg"
        ? "h-10 w-10 rounded-[10px]"
        : "h-9 w-9 rounded-[9px]";
  const glyph = size === "sm" ? 15 : size === "lg" ? 20 : 18;

  return (
    <span
      className={`grid shrink-0 place-items-center text-white ${dims} ${className}`}
      style={{
        background: `linear-gradient(145deg, ${color} 0%, ${color}DC 100%)`,
        boxShadow: `0 6px 14px -4px ${color}55, inset 0 1.5px 1px rgba(255,255,255,0.42), inset 0 -2px 4px rgba(0,0,0,0.2)`,
      }}
    >
      <MedisysIcon name={icon} size={glyph} />
    </span>
  );
}

/** Shared spring-animated segmented pill tab switcher */
export function MedisysSegmentedTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  layoutId,
  ariaLabel,
  compact = false,
}: {
  tabs: readonly { id: T; label: string; accent?: string }[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId: string;
  ariaLabel: string;
  compact?: boolean;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap items-center gap-1 rounded-full bg-[var(--surface-solid)] p-1 shadow-[0_6px_22px_-8px_rgba(15,23,42,0.12),0_1px_4px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_24px_-6px_rgba(0,0,0,0.5)] ${
        compact ? "w-full justify-start" : ""
      }`}
    >
      {tabs.map((tab) => {
        const isSelected = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(tab.id)}
            className={`relative cursor-pointer rounded-full font-display font-bold transition-colors ${
              compact ? "px-3.5 py-1.5 text-[12px]" : "px-4 py-2 text-[12.5px]"
            } ${
              isSelected
                ? "text-white"
                : "text-[#475569] hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full shadow-xs"
                style={{
                  background: tab.accent
                    ? `linear-gradient(135deg, ${tab.accent} 0%, ${tab.accent}DD 100%)`
                    : "linear-gradient(90deg, #1D4ED8 0%, #0F766E 100%)",
                }}
              />
            )}
            <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
