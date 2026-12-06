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
  },
  {
    id: "malaysia-phone",
    label: "Malaysia HQ Direct",
    value: contactChannels.malaysiaPhone,
    helper: "Kuala Lumpur · Mon–Fri, 9:00 AM – 6:00 PM MYT",
    href: `tel:${contactChannels.malaysiaPhone.replace(/\s+/g, "")}`,
    icon: "call",
    accentBar: "linear-gradient(90deg, #0F766E, #2DD4BF, #0D9488)",
  },
  {
    id: "india-phone",
    label: "India Engineering Desk",
    value: contactChannels.indiaPhone,
    helper: "Hyderabad · Mon–Fri, 9:30 AM – 6:30 PM IST",
    href: `tel:${contactChannels.indiaPhone.replace(/\s+/g, "")}`,
    icon: "phone",
    accentBar: "linear-gradient(90deg, #7C3AED, #A78BFA, #8B5CF6)",
  },
  {
    id: "website",
    label: "Corporate Portal",
    value: contactChannels.website,
    helper: "Artificial Intelligence Operating Models Sdn Bhd",
    href: `https://${contactChannels.website}`,
    icon: "browser",
    accentBar: "linear-gradient(90deg, #047857, #34D399, #10B981)",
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
