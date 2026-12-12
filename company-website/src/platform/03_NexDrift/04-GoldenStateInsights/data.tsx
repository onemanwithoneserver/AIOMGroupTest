import type { NexDriftIconKey } from "../shared";

export interface FeatureHighlight {
  title: string;
  desc: string;
  icon: NexDriftIconKey;
  accent: string;
}

export interface DiffLine {
  key: string;
  golden: string;
  actual: string;
  status: "unauthorized" | "authorized";
}

export interface AssetRow {
  host: string;
  type: string;
  env: string;
  health: "Online" | "Offline";
  tier: string;
  freshness: string;
}

export const goldenStateData = {
  eyebrow: "GOLDEN STATE, INVENTORY & PREDICTIVE AI",
  titleStart: "See exactly what changed, ",
  titleAccent: "and whether it was allowed",
  subtitle:
    "Inspect live Golden State diffs, track every managed and discovered asset, and forecast unauthorized drift 14 days ahead with explainable statistical AI.",
  diffLines: [
    {
      key: "PermitRootLogin",
      golden: "no",
      actual: "yes",
      status: "unauthorized",
    },
    {
      key: "ssh port 22 from",
      golden: "10.0.0.0/8",
      actual: "0.0.0.0/0",
      status: "unauthorized",
    },
    {
      key: "admin users",
      golden: "ops, secops",
      actual: "ops, secops, tmpadm",
      status: "unauthorized",
    },
    {
      key: "openssl",
      golden: "3.0.13",
      actual: "3.0.15",
      status: "authorized",
    },
  ] as DiffLine[],
  decisions: [
    {
      title: "openssl update: authorized",
      detail: "Matches CHG-1042, in window",
      tone: "teal" as const,
      icon: "check" as NexDriftIconKey,
    },
    {
      title: "3 unauthorized deviations",
      detail: "Root login, open SSH, new admin",
      tone: "red" as const,
      icon: "warning" as NexDriftIconKey,
    },
    {
      title: "Fix proposed",
      detail: "Awaiting approval, with rollback",
      tone: "blue" as const,
      icon: "rollback" as NexDriftIconKey,
    },
  ],
  diffFeatures: [
    {
      title: "File integrity",
      desc: "Know when critical files change",
      icon: "document",
      accent: "#1D4ED8",
    },
    {
      title: "Historical state",
      desc: "Look back at any point in time",
      icon: "history",
      accent: "#0F766E",
    },
    {
      title: "Change authorization",
      desc: "Tickets and maintenance windows",
      icon: "audit",
      accent: "#1D4ED8",
    },
    {
      title: "Compliance scoring",
      desc: "Controls scored against baselines",
      icon: "trending",
      accent: "#0F766E",
    },
  ] as FeatureHighlight[],
  inventoryStats: [
    { label: "Total assets", value: "65", tone: "slate" },
    { label: "Online", value: "55", tone: "teal" },
    { label: "Warning / offline", value: "10", tone: "amber" },
    { label: "Blocked devices", value: "0", tone: "blue" },
  ],
  inventoryRows: [
    {
      host: "10.10.1.25",
      type: "Discovered host",
      env: "Production",
      health: "Offline",
      tier: "Tier 1",
      freshness: "8d ago",
    },
    {
      host: "192.168.1.1",
      type: "Discovered host",
      env: "Development",
      health: "Online",
      tier: "Tier 3",
      freshness: "2m ago",
    },
    {
      host: "192.168.1.10",
      type: "Discovered host",
      env: "Development",
      health: "Online",
      tier: "Tier 3",
      freshness: "2m ago",
    },
    {
      host: "alb-payments-public",
      type: "Cloud resource",
      env: "Production",
      health: "Online",
      tier: "Tier 1",
      freshness: "Just now",
    },
  ] as AssetRow[],
  inventoryFeatures: [
    {
      title: "Unified inventory",
      desc: "Servers, databases, appliances, cloud accounts, clusters and network hosts in one list",
      icon: "layers",
      accent: "#1D4ED8",
    },
    {
      title: "Discovery & shadow IPs",
      desc: "Network scanning finds unmanaged devices and unknown IPs",
      icon: "radar",
      accent: "#0F766E",
    },
    {
      title: "Freshness you can trust",
      desc: "Every asset shows its coverage and when it was last observed",
      icon: "schedule",
      accent: "#1D4ED8",
    },
    {
      title: "Business context",
      desc: "Environment, owner, tier and tags drive priority",
      icon: "target",
      accent: "#0F766E",
    },
  ] as FeatureHighlight[],
  anomalyStats: [
    { label: "Open", value: "211", accent: "#60A5FA" },
    { label: "Critical", value: "4", accent: "#F87171" },
    { label: "High", value: "132", accent: "#FBBF24" },
    { label: "Total (30d)", value: "200", accent: "#2DD4BF" },
  ],
  predictionTiles: [
    { label: "Predictions", value: "12", sub: "1 critical · 8 high" },
    { label: "Certificates expiring", value: "1", sub: "Linked to business services" },
    { label: "Capacity & recurring", value: "0 / 9", sub: "Trend & change patterns" },
  ],
  predictiveFeatures: [
    {
      title: "Anomaly detection",
      desc: "Bursts, unusual actors and off-hours changes flagged against learned baselines",
      icon: "pulse",
      accent: "#1D4ED8",
    },
    {
      title: "Deviation forecasting",
      desc: "A 14-day forecast of unauthorized configuration deviations",
      icon: "trending",
      accent: "#0F766E",
    },
    {
      title: "Predictions",
      desc: "Certificate expiry impact, capacity and recurring incidents",
      icon: "schedule",
      accent: "#1D4ED8",
    },
    {
      title: "Explainable AI",
      desc: "The AI explains findings in plain language and never acts on its own",
      icon: "ai",
      accent: "#0F766E",
    },
  ] as FeatureHighlight[],
};
