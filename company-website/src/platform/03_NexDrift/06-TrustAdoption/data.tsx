import type { NexDriftIconKey } from "../shared";

export interface TrustPillar {
  title: string;
  desc: string;
  icon: NexDriftIconKey;
  accent: string;
}

export interface AdoptionPhase {
  step: string;
  title: string;
  desc: string;
  accent: string;
}

export interface StartStep {
  step: string;
  title: string;
  desc: string;
  icon: NexDriftIconKey;
}

export const trustAdoptionData = {
  eyebrow: "TRUST, ADOPTION & AVAILABILITY",
  titleStart: "Built for security-conscious ",
  titleAccent: "enterprises",
  subtitle:
    "Deploy on-premises or air-gapped on RHEL 8/9, adopt incrementally in four phases, and prove value with a scoped pilot on your critical systems.",
  trustPillars: [
    {
      title: "Read-only collectors",
      desc: "Inspectors read state without altering production hosts",
      icon: "eye",
      accent: "#1D4ED8",
    },
    {
      title: "AI that explains, never acts",
      desc: "Plain-language reasoning with zero autonomous mutations",
      icon: "ai",
      accent: "#0F766E",
    },
    {
      title: "Tamper-evident audit",
      desc: "Cryptographic hash chain across scans, approvals and runs",
      icon: "verified",
      accent: "#1D4ED8",
    },
    {
      title: "Strong access control",
      desc: "RBAC, MFA, SSO (OIDC, SAML) and SCIM 2.0 provisioning",
      icon: "admin",
      accent: "#0F766E",
    },
    {
      title: "Built-in password vault",
      desc: "Encrypted credentials with MFA-protected reveal and rotation",
      icon: "key",
      accent: "#1D4ED8",
    },
    {
      title: "Tenant isolation",
      desc: "Strict boundary separation across teams, sites and estates",
      icon: "domain",
      accent: "#0F766E",
    },
    {
      title: "On-premises & air-gapped",
      desc: "Offline installation bundle built for sovereign environments",
      icon: "lock",
      accent: "#1D4ED8",
    },
    {
      title: "Modular by design",
      desc: "Adopt workspaces and collector packs at your own pace",
      icon: "layers",
      accent: "#0F766E",
    },
  ] as TrustPillar[],
  deploymentSpecs: [
    "RHEL 8/9 on-premises",
    "Web console over HTTPS",
    "PostgreSQL & Redis",
    "Offline bundle for air-gapped sites",
  ],
  valueCards: [
    {
      title: "Fewer outages",
      desc: "Catch unauthorized changes and risky drift before production breaks",
      icon: "shield",
      accent: "#1D4ED8",
    },
    {
      title: "Faster, calmer audits",
      desc: "Replace weeks of manual screenshots with verifiable evidence packages",
      icon: "document",
      accent: "#0F766E",
    },
    {
      title: "Faster response",
      desc: "Pinpoint exact configuration diffs, actors, and change tickets in seconds",
      icon: "speed",
      accent: "#1D4ED8",
    },
    {
      title: "Less tool sprawl",
      desc: "Consolidate inventory, compliance, findings, automation and vaulting",
      icon: "dashboard",
      accent: "#0F766E",
    },
  ] as TrustPillar[],
  adoptionPath: [
    {
      step: "01",
      title: "Discover",
      desc: "Connect collectors, build inventory, uncover shadow IPs",
      accent: "#1D4ED8",
    },
    {
      step: "02",
      title: "Baseline",
      desc: "Approve and sign Golden States for critical systems",
      accent: "#0F766E",
    },
    {
      step: "03",
      title: "Govern",
      desc: "Link tickets, maintenance windows and compliance controls",
      accent: "#1D4ED8",
    },
    {
      step: "04",
      title: "Automate",
      desc: "Enable approval-gated remediation and workflows",
      accent: "#0F766E",
    },
  ] as AdoptionPhase[],
  availableToday: [
    "Golden State & deviation detection",
    "Change authorization & scoring",
    "Inventory, discovery & shadow IPs",
    "Findings, CIS hardening & patches",
    "Governed workflows & remediation",
    "Evidence packages & audit chain",
    "Vault, SSO, MFA & RBAC",
    "DR planning & drills",
  ],
  pilotRoadmap: [
    "Live EDR containment",
    "Just-in-time privileged access",
    "Live network quarantine",
    "OT/IoT protocol gateways",
    "Live backup restore validation",
    "Production failover & failback",
    "Multi-node high availability",
  ],
  roadmapNote: "Roadmap items are qualified through customer pilots.",
  startSteps: [
    {
      step: "STEP 1",
      title: "Live demo",
      desc: "See NexDrift on a sample of your systems",
      icon: "dashboard",
    },
    {
      step: "STEP 2",
      title: "Scope a pilot",
      desc: "Pick critical systems and success measures",
      icon: "target",
    },
    {
      step: "STEP 3",
      title: "Prove the value",
      desc: "Measure deviations found and time saved",
      icon: "rocket",
    },
  ] as StartStep[],
};
