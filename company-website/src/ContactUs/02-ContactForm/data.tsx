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
    "Share your goals, timelines, or platform requirements. Our solutions architects and regional delivery leads will respond within one business day.",
};

export const directContactCards: DirectContactCard[] = [
  {
    id: "email",
    label: "Official Email",
    value: contactChannels.email,
    helper: "General, sales & enterprise RFPs",
    href: `mailto:${contactChannels.email}`,
    icon: "mail",
    accentBar: "linear-gradient(90deg, #2563EB, #38BDF8, #60A5FA)",
    iconBgGradient: "linear-gradient(140deg, #93C5FD 0%, #2563EB 52%, #1E3A8A 100%)",
    iconGlowColor: "rgba(37, 99, 235, 0.45)",
  },
  {
    id: "malaysia-phone",
    label: "Malaysia HQ Direct",
    value: contactChannels.malaysiaPhone,
    helper: "Kuala Lumpur · Mon–Fri, 9:00 AM – 6:00 PM MYT",
    href: `tel:${contactChannels.malaysiaPhone.replace(/\s+/g, "")}`,
    icon: "call",
    accentBar: "linear-gradient(90deg, #0D9488, #2DD4BF, #10B981)",
    iconBgGradient: "linear-gradient(140deg, #5EEAD4 0%, #0D9488 52%, #115E59 100%)",
    iconGlowColor: "rgba(13, 148, 136, 0.45)",
  },
  {
    id: "india-phone",
    label: "India Engineering Desk",
    value: contactChannels.indiaPhone,
    helper: "Hyderabad · Mon–Fri, 9:30 AM – 6:30 PM IST",
    href: `tel:${contactChannels.indiaPhone.replace(/\s+/g, "")}`,
    icon: "phone",
    accentBar: "linear-gradient(90deg, #7C3AED, #C084FC, #8B5CF6)",
    iconBgGradient: "linear-gradient(140deg, #D8B4FE 0%, #7C3AED 52%, #4C1D95 100%)",
    iconGlowColor: "rgba(124, 58, 237, 0.45)",
  },
  {
    id: "website",
    label: "Corporate Portal",
    value: contactChannels.website,
    helper: "Artificial Intelligence Operating Models Sdn Bhd",
    href: `https://${contactChannels.website}`,
    icon: "browser",
    accentBar: "linear-gradient(90deg, #EA580C, #FBBF24, #F59E0B)",
    iconBgGradient: "linear-gradient(140deg, #FDE68A 0%, #F59E0B 52%, #B45309 100%)",
    iconGlowColor: "rgba(245, 158, 11, 0.45)",
  },
];

export const consultationChecklist = {
  title: "What Happens Next?",
  steps: [
    "Solutions architect reviews your inquiry within 24 business hours",
    "Optional NDA & architecture discovery session tailored to your sector",
    "Clear roadmap, PoC scope, or live PulseNeX / AI platform walkthrough",
  ],
};
