import type { NexDriftIconKey } from "../shared";

export interface LifecycleStep {
  num: string;
  title: string;
  shortDesc: string;
  detail: string;
  tag: string;
  icon: NexDriftIconKey;
  accent: string;
}

export interface SolutionPillar {
  title: string;
  desc: string;
  icon: NexDriftIconKey;
  accent: string;
}

export interface ComparisonRow {
  challenge: string;
  withoutText: string;
  withText: string;
  icon: NexDriftIconKey;
}

export const howItWorksData = {
  eyebrow: "HOW IT WORKS",
  titleStart: "From deviation to decision in ",
  titleAccent: "five steps",
  subtitle:
    "NexDrift records what every system should look like as a signed Golden State, reads the real state on schedule, and turns every deviation into an authorized decision or provable fix.",
  callout:
    "Every configuration deviation becomes a decision, or a safe and provable correction.",
  pillars: [
    {
      title: "Visibility",
      desc: "Every asset, every change, in one view",
      icon: "eye",
      accent: "#1D4ED8",
    },
    {
      title: "Governance",
      desc: "Every change authorized, approved or reverted",
      icon: "policy",
      accent: "#0F766E",
    },
    {
      title: "Assurance",
      desc: "Tamper-evident evidence, ready for audit",
      icon: "verified",
      accent: "#1D4ED8",
    },
  ] as SolutionPillar[],
  steps: [
    {
      num: "01",
      title: "Baseline",
      shortDesc: "Capture and sign the approved Golden State of each system.",
      detail:
        "Lock approved OS, database, firewall, and cloud configurations as cryptographically signed Golden States with full version lineage.",
      tag: "Signed Golden State",
      icon: "fingerprint",
      accent: "#1D4ED8",
    },
    {
      num: "02",
      title: "Detect",
      shortDesc:
        "Scheduled, read-only collectors read the real state and flag every deviation.",
      detail:
        "39 read-only collector plugins inspect Linux, Windows Server, IBM i, databases, network appliances, and cloud accounts without modifying hosts.",
      tag: "Read-Only Scan",
      icon: "radar",
      accent: "#0F766E",
    },
    {
      num: "03",
      title: "Authorize",
      shortDesc: "Match each change to maintenance windows and change tickets.",
      detail:
        "Automatically correlate detected changes against ServiceNow, Jira, or BMC Helix change tickets and scheduled maintenance windows.",
      tag: "Ticket Correlation",
      icon: "audit",
      accent: "#1D4ED8",
    },
    {
      num: "04",
      title: "Remediate",
      shortDesc:
        "Approval-gated fixes with rollback; self-healing only within policy.",
      detail:
        "Propose safe corrective actions through human approval gates with automatic rollback snapshots—never unapproved scripts in production.",
      tag: "Gated + Rollback",
      icon: "wrench",
      accent: "#0F766E",
    },
    {
      num: "05",
      title: "Prove",
      shortDesc:
        "Evidence packages backed by a tamper-evident audit chain.",
      detail:
        "Export SHA-256 verifiable evidence packages and signed snapshots on demand, backed by a continuously verified hash chain.",
      tag: "Verifiable Audit",
      icon: "verified",
      accent: "#1D4ED8",
    },
  ] as LifecycleStep[],
  comparisons: [
    {
      challenge: "Silent configuration deviation",
      withoutText: "Deviations found only after an outage",
      withText: "Deviations detected on schedule against a signed Golden State",
      icon: "fingerprint",
    },
    {
      challenge: "Unauthorized changes",
      withoutText: "Changes made without a ticket",
      withText: "Every change matched to tickets and maintenance windows",
      icon: "audit",
    },
    {
      challenge: "The audit scramble",
      withoutText: "Weeks of manual audit evidence",
      withText: "Evidence packages generated on demand, verifiable",
      icon: "document",
    },
    {
      challenge: "Tool sprawl",
      withoutText: "Five tools, five versions of the truth",
      withText: "One inventory, one findings queue, one workflow",
      icon: "dashboard",
    },
    {
      challenge: "Blind spots",
      withoutText: "Unknown devices on the network",
      withText: "Network discovery and shadow-IP control",
      icon: "radar",
    },
    {
      challenge: "Risky automation",
      withoutText: "Ad-hoc scripts run in production",
      withText: "Approval-gated remediation with rollback",
      icon: "rollback",
    },
  ] as ComparisonRow[],
};
