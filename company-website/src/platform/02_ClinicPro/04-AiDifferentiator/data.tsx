import type { ClinicProIconKey } from "../shared";

export interface AiCapabilityItem {
  id: "assistant" | "voice" | "intelligence";
  title: string;
  description: string;
  icon: ClinicProIconKey;
  accent: string;
  previewBadge: string;
  previewPrompt: string;
  previewOutput: string;
  previewFooter: string;
}

export const aiDifferentiatorData = {
  eyebrow: "AI DIFFERENTIATOR",
  titleLead: "AI-First Clinic",
  titleAccent: "Administration",
  subtitle:
    "Support for staff and management, with doctors always in control of clinical decisions.",
  capabilities: [
    {
      id: "assistant",
      title: "AI Assistant",
      description:
        "Natural-language queries on patients, appointments, reports and operations, within user permissions.",
      icon: "ai",
      accent: "#1D4ED8",
      previewBadge: "Permission-Scoped Query",
      previewPrompt:
        '"Show today\'s follow-up appointments pending confirmation across KL branches."',
      previewOutput:
        "14 appointments identified across 3 branches · 9 GP, 3 Dental, 2 Wellness. Ready for desk reminders.",
      previewFooter: "Access enforced by active user role",
    },
    {
      id: "voice",
      title: "Voice-to-Text",
      description:
        "Dictate consultations into draft notes. Doctors review and approve before anything is saved.",
      icon: "mic",
      accent: "#0F766E",
      previewBadge: "Clinician Sign-Off Required",
      previewPrompt:
        '"Patient reports mild seasonal cough for 3 days, afebrile, chest clear. Schedule 7-day review..."',
      previewOutput:
        "Structured Consultation Draft ready — awaiting attending doctor's review & one-click approval.",
      previewFooter: "Draft only · Never saved without doctor approval",
    },
    {
      id: "intelligence",
      title: "Operational Intelligence",
      description:
        "Follow-up intelligence, clinical alerts, attention lists and branch trend insights.",
      icon: "brain",
      accent: "#16A34A",
      previewBadge: "Proactive Continuity",
      previewPrompt: "Daily Attention List · Multi-Branch Summary",
      previewOutput:
        "6 overdue dental recalls · 4 wellness package sessions expiring this week · 2 low-stock SKUs.",
      previewFooter: "Live operational visibility for clinic leads",
    },
  ] satisfies AiCapabilityItem[],
  disclaimer:
    "The AI does not diagnose patients or prescribe treatment. Multilingual support depends on configured languages.",
};
