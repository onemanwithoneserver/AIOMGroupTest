import { contactChannels } from "../../components/data/siteData";
import type { Icon3DName } from "../../components/ui/Icon3D";

export const contactHeader = {
  badge: "CONTACT US",
  titleLine1: "Let's Build",
  titleHighlight: "Something Great",
  description:
    "Ready to transform your business infrastructure? Our engineering and consulting teams are ready to explore how AIOM can accelerate your goals.",
};

export interface ContactInfoCardData {
  id: string;
  label: string;
  value: string;
  href?: string;
  icon: Icon3DName;
  accentBar: string;
}

export const contactInfoCards: ContactInfoCardData[] = [
  {
    id: "email",
    label: "Email Support",
    value: contactChannels.email,
    href: `mailto:${contactChannels.email}`,
    icon: "mail",
    accentBar: "linear-gradient(90deg, #2563EB, #38BDF8, #60A5FA)",
  },
  {
    id: "phone",
    label: "Direct Phone",
    value: contactChannels.malaysiaPhone,
    href: `tel:${contactChannels.malaysiaPhone.replace(/\s+/g, "")}`,
    icon: "call",
    accentBar: "linear-gradient(90deg, #0F766E, #2DD4BF, #0D9488)",
  },
  {
    id: "hq",
    label: "Headquarters",
    value: contactChannels.headquarters,
    icon: "location",
    accentBar: "linear-gradient(90deg, #047857, #34D399, #10B981)",
  },
];

export const mapEmbed = {
  title: "AIOM Group, Kuala Lumpur",
  src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.8238797584337!2d101.6854!3d3.1390!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sAIOM!2sKuala%20Lumpur%2C%20Malaysia!5e0!3m2!1sen!2smy!4v1234567890",
};

export { contactChannels };
