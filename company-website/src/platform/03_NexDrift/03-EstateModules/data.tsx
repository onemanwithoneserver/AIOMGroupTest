import type { NexDriftIconKey } from "../shared";

export interface EstateStat {
  value: string;
  label: string;
  accent: string;
}

export interface CoverageDomain {
  title: string;
  items: string[];
  icon: NexDriftIconKey;
  accent: string;
}

export interface WorkspaceModule {
  title: string;
  bullets: string[];
  icon: NexDriftIconKey;
  accent: string;
}

export const estateModulesData = {
  eyebrow: "COVERAGE & WORKSPACES",
  titleStart: "One platform across ",
  titleAccent: "your entire estate",
  subtitle:
    "Read-only collectors inspect every OS, database, firewall, cloud, and container cluster, unified across eight operational workspaces.",
  stats: [
    {
      value: "39",
      label: "Collector plugins, read-only by design",
      accent: "#0F766E",
    },
    {
      value: "3",
      label: "Native OS families: Linux, Windows Server, IBM i",
      accent: "#1D4ED8",
    },
    {
      value: "28",
      label: "Built-in enterprise integration adapters",
      accent: "#0F766E",
    },
  ] as EstateStat[],
  domains: [
    {
      title: "Operating systems",
      items: ["Linux", "Windows Server", "IBM i (AS/400)"],
      icon: "server",
      accent: "#1D4ED8",
    },
    {
      title: "Databases",
      items: ["PostgreSQL", "MySQL", "SQL Server", "Oracle", "MongoDB"],
      icon: "database",
      accent: "#0F766E",
    },
    {
      title: "Web & app servers",
      items: ["Nginx", "Apache", "IIS", "Tomcat", "HAProxy"],
      icon: "globe",
      accent: "#1D4ED8",
    },
    {
      title: "Network",
      items: ["Cisco", "Fortinet", "Palo Alto", "Juniper", "Arista", "Check Point"],
      icon: "network",
      accent: "#0F766E",
    },
    {
      title: "Cloud",
      items: ["AWS", "Microsoft Azure", "Google Cloud", "Alibaba Cloud"],
      icon: "cloud",
      accent: "#1D4ED8",
    },
    {
      title: "Virtualization",
      items: ["VMware", "Nutanix", "Hyper-V", "Proxmox", "Red Hat OVE", "Oracle OVM"],
      icon: "layers",
      accent: "#0F766E",
    },
    {
      title: "Containers",
      items: ["Kubernetes", "Docker", "Podman"],
      icon: "containers",
      accent: "#1D4ED8",
    },
    {
      title: "Security checks",
      items: ["TLS certificates", "Secrets exposure", "File integrity", "DNS zones"],
      icon: "shield",
      accent: "#0F766E",
    },
  ] as CoverageDomain[],
  workspaces: [
    {
      title: "Overview",
      bullets: ["Live health dashboard", "Executive & analytics", "Personal work queue"],
      icon: "dashboard",
      accent: "#1D4ED8",
    },
    {
      title: "Infrastructure",
      bullets: ["Unified asset inventory", "Discovery & shadow IPs", "Data centers & IoT"],
      icon: "server",
      accent: "#0F766E",
    },
    {
      title: "Security & compliance",
      bullets: ["Golden States & deviations", "Findings & risk score", "CIS & patch compliance"],
      icon: "shield",
      accent: "#1D4ED8",
    },
    {
      title: "Operations",
      bullets: ["Alerts & incidents", "Approvals & remediation", "Schedules & terminal"],
      icon: "pulse",
      accent: "#0F766E",
    },
    {
      title: "Automation",
      bullets: ["Visual workflow canvas", "Action catalog & runs", "AI assistant"],
      icon: "workflow",
      accent: "#1D4ED8",
    },
    {
      title: "Resilience",
      bullets: ["Backup assurance", "DR plans & drills", "Failover & failback"],
      icon: "resilience",
      accent: "#0F766E",
    },
    {
      title: "Vault",
      bullets: ["Encrypted credentials", "MFA-protected reveal", "Rotation & recovery"],
      icon: "key",
      accent: "#1D4ED8",
    },
    {
      title: "Administration",
      bullets: ["Capabilities & readiness", "Integrations & API", "Users, roles & SSO"],
      icon: "settings",
      accent: "#0F766E",
    },
  ] as WorkspaceModule[],
};
