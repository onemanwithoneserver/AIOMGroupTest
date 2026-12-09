import { contactChannels } from "../../components/data/siteData";
import type { Icon3DName } from "../../components/ui/Icon3D";

export interface DirectContactCard {
  id: string;
  label: string;
  value: string;
  helper: string;
  href?: string;
  icon: Icon3DName;
  accentBar: string;
  iconBgGradient: string;
  iconGlowColor: string;
}

export const contactFormSectionHeader = {
  badge: "START A CONVERSATION",
  titleLead: "Tell Us About",
  titleAccent: "Your Project",
  subtitle:
    "Share your goals, timelines, or platform requirements. We reply within one business day.",
};

export const directContactCards: DirectContactCard[] = [
  {
    id: "email",
    label: "Official Email",
    value: contactChannels.email,
    helper: "General, sales & enterprise RFPs",
    href: `mailto:${contactChannels.email}`,
    icon: "mail",
    accentBar: "#2563EB",
    iconBgGradient: "#2563EB",
    iconGlowColor: "rgba(37, 99, 235, 0.45)",
  },
  {
    id: "malaysia-phone",
    label: "Malaysia HQ Direct",
    value: contactChannels.malaysiaPhone,
    helper: "Kuala Lumpur · Mon–Fri, 9:00 AM – 6:00 PM MYT",
    href: `tel:${contactChannels.malaysiaPhone.replace(/\s+/g, "")}`,
    icon: "call",
    accentBar: "#0D9488",
    iconBgGradient: "#0D9488",
    iconGlowColor: "rgba(13, 148, 136, 0.45)",
  },
  {
    id: "india-phone",
    label: "India Engineering Desk",
    value: contactChannels.indiaPhone,
    helper: "Hyderabad · Mon–Fri, 9:30 AM – 6:30 PM IST",
    href: `tel:${contactChannels.indiaPhone.replace(/\s+/g, "")}`,
    icon: "phone",
    accentBar: "#7C3AED",
    iconBgGradient: "#7C3AED",
    iconGlowColor: "rgba(124, 58, 237, 0.45)",
  },
  {
    id: "website",
    label: "Corporate Portal",
    value: contactChannels.website,
    helper: "Artificial Intelligence Operating Models Sdn Bhd",
    href: `https://${contactChannels.website}`,
    icon: "browser",
    accentBar: "#EA580C",
    iconBgGradient: "#EA580C",
    iconGlowColor: "rgba(234, 88, 12, 0.45)",
  },
];

export const consultationChecklist = {
  title: "What Happens Next?",
  steps: [
    "We reply within one business day with a solutions architect review",
    "Optional NDA & architecture discovery session tailored to your sector",
    "Clear roadmap, PoC scope, or live PulseNeX / AI platform walkthrough",
  ],
};
