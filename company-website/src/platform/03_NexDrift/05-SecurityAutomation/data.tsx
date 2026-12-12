import type { NexDriftIconKey } from "../shared";

export interface SecurityPillar {
  title: string;
  desc: string;
  icon: NexDriftIconKey;
  accent: string;
}

export interface IntegrationGroup {
  category: string;
  tools: string[];
  icon: NexDriftIconKey;
  accent: string;
}

export const securityAutomationData = {
  eyebrow: "SECURITY, AUTOMATION & EVIDENCE",
  titleStart: "One findings queue, ",
  titleAccent: "governed automation",
  subtitle:
    "Unify vulnerabilities, posture issues, and drift in a single lifecycle—then automate remediation with human approval gates, rollback, and tamper-evident evidence.",
  findingsStats: [
    { label: "Open findings", value: "220", accent: "#60A5FA" },
    { label: "Critical / high", value: "9 / 27", accent: "#F87171" },
    { label: "Vulnerabilities", value: "3", accent: "#FBBF24" },
    { label: "Threat indicators", value: "74", accent: "#2DD4BF" },
  ],
  findingsSample: [
    {
      severity: "critical",
      kind: "Cloud check",
      finding: "AWS account has no CloudTrail trail",
      host: "demo-web01",
    },
    {
      severity: "critical",
      kind: "Cloud check",
      finding: "AWS root account has no MFA device",
      host: "demo-web01",
    },
    {
      severity: "critical",
      kind: "Vulnerability",
      finding: "OpenSSH regreSSHion RCE (CVE-2024-6387)",
      host: "demo-web01",
    },
  ],
  securityPillars: [
    {
      title: "One findings queue",
      desc: "Vulnerabilities, threat indicators, posture issues and deviations in one lifecycle",
      icon: "shield",
      accent: "#1D4ED8",
    },
    {
      title: "Scanner & feed imports",
      desc: "Tenable, Qualys and offline vulnerability feeds",
      icon: "search",
      accent: "#0F766E",
    },
    {
      title: "CIS hardening & patches",
      desc: "Benchmark scoring and patch compliance per host",
      icon: "audit",
      accent: "#1D4ED8",
    },
    {
      title: "Risk & frameworks",
      desc: "Map controls to frameworks and prioritize by risk",
      icon: "speed",
      accent: "#0F766E",
    },
  ] as SecurityPillar[],
  automationStats: [
    { label: "Workflow definitions", value: "6", accent: "#60A5FA" },
    { label: "Execution runs", value: "3", accent: "#2DD4BF" },
    { label: "Active canvas nodes", value: "11", accent: "#A78BFA" },
  ],
  workflowNodes: [
    { step: "Trigger", name: "drift.detected", status: "Active", tone: "#0F766E" },
    { step: "Policy", name: "ticket.match(CHG)", status: "Checked", tone: "#1D4ED8" },
    { step: "Gate", name: "human.approval", status: "Required", tone: "#D97706" },
    { step: "Execute", name: "ansible.remediate", status: "Rollback Ready", tone: "#0F766E" },
  ],
  automationPillars: [
    {
      title: "Visual workflow canvas",
      desc: "Chain triggers, policy checks, approvals and actions with visual clarity",
      icon: "workflow",
      accent: "#1D4ED8",
    },
    {
      title: "Human approval gates",
      desc: "No change reaches production unapproved",
      icon: "admin",
      accent: "#0F766E",
    },
    {
      title: "Remediation with rollback",
      desc: "Approval-gated fixes; self-healing only inside strict policy",
      icon: "rollback",
      accent: "#1D4ED8",
    },
    {
      title: "Ansible AWX / AAP bridge",
      desc: "Trigger governed playbooks and capture run outputs in the audit trail",
      icon: "terminal",
      accent: "#0F766E",
    },
  ] as SecurityPillar[],
  evidenceEyebrow: "EVIDENCE, AUDIT & INTEGRATIONS",
  evidenceTitleStart: "Audit-ready evidence, ",
  evidenceTitleAccent: "connected to your tools",
  evidenceStats: [
    { label: "Hash chain", value: "Valid", sub: "850+ verified ledger entries" },
    { label: "Signed snapshots", value: "8 / 8", sub: "Cryptographic baseline proof" },
    { label: "Evidence bundles", value: "SHA-256", sub: "Exported on demand" },
  ],
  evidencePillars: [
    {
      title: "Tamper-evident hash chain",
      desc: "Every scan, approval, remediation and export is linked in a verifiable cryptographic ledger",
      icon: "link",
      accent: "#1D4ED8",
    },
    {
      title: "Signed snapshots",
      desc: "Golden States and point-in-time system captures signed for external auditors",
      icon: "verified",
      accent: "#0F766E",
    },
    {
      title: "Evidence packages & reports",
      desc: "Generate auditor-ready bundles in minutes instead of weeks of manual screenshots",
      icon: "document",
      accent: "#1D4ED8",
    },
  ] as SecurityPillar[],
  integrations: [
    {
      category: "ITSM",
      tools: ["ServiceNow", "Jira Service Management", "BMC Helix"],
      icon: "receipt",
      accent: "#1D4ED8",
    },
    {
      category: "SIEM",
      tools: ["Splunk", "Sentinel", "Elastic", "Wazuh", "QRadar", "Syslog"],
      icon: "radar",
      accent: "#0F766E",
    },
    {
      category: "Identity",
      tools: ["LDAP / AD", "SSO (OIDC, SAML)", "SCIM 2.0"],
      icon: "admin",
      accent: "#1D4ED8",
    },
    {
      category: "Security",
      tools: ["Tenable", "Qualys", "HashiCorp Vault", "CyberArk"],
      icon: "security",
      accent: "#0F766E",
    },
    {
      category: "Automation",
      tools: ["Ansible AWX / AAP", "Signed webhooks", "API keys"],
      icon: "workflow",
      accent: "#1D4ED8",
    },
    {
      category: "Observability & chat",
      tools: ["Prometheus", "Grafana", "Teams", "Slack", "E-mail"],
      icon: "hub",
      accent: "#0F766E",
    },
  ] as IntegrationGroup[],
};
