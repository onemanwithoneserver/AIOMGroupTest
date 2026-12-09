import { contactChannels } from "../../components/data/siteData";

export interface ContactOfficeLocation {
  id: string;
  code: string;
  country: string;
  city: string;
  role: string;
  status: string;
  isExpanding?: boolean;
  address: string;
  phone?: string;
  email: string;
  hours: string;
  focus: string;
  accent: string;
  mapEmbedUrl: string;
  directionsUrl: string;
}

export const locationsMapHeader = {
  badge: "OUR GLOBAL PRESENCE",
  headlineLead: "Local Understanding,",
  headlineAccent: "Global Delivery",
  subtitle:
    "Operating across key Asia-Pacific technology corridors and expanding into the Middle East to support enterprises, hospitals, and governments with regional expertise.",
};

export const contactOffices: ContactOfficeLocation[] = [
  {
    id: "malaysia",
    code: "MY",
    country: "Malaysia",
    city: "Kuala Lumpur",
    role: "Global Headquarters",
    status: "Headquarters",
    address:
      "B1 - 07-08, Menara Eco World, Bukit Bintang, City Centre, 55100 Kuala Lumpur, Malaysia.",
    phone: contactChannels.malaysiaPhone,
    email: contactChannels.email,
    hours: "Mon – Fri · 9:00 AM – 6:00 PM (MYT, GMT+8)",
    focus: "Executive Leadership, Enterprise Consulting & APAC Operations",
    accent: "#1D4ED8",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Menara+EcoWorld+Bukit+Bintang+City+Centre+55100+Kuala+Lumpur+Malaysia&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Menara+EcoWorld+Bukit+Bintang+City+Centre+55100+Kuala+Lumpur+Malaysia",
  },
  {
    id: "india",
    code: "IN",
    country: "India",
    city: "Hyderabad",
    role: "Engineering & AI Delivery Hub",
    status: "Active Hub",
    address:
      "No-13, Hirise Meadows, Street No. 3, Mallampet, Medchal Dist, Hyderabad, Telangana - 500090.",
    phone: contactChannels.indiaPhone,
    email: contactChannels.email,
    hours: "Mon – Fri · 9:30 AM – 6:30 PM (IST, GMT+5:30)",
    focus: "AI/ML Engineering, PulseNeX Platform, Cloud & CoE Delivery",
    accent: "#EA580C",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Mallampet+Hyderabad+Telangana+500090+India&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hirise+Meadows+Mallampet+Hyderabad+Telangana+500090",
  },
  {
    id: "sri-lanka",
    code: "LK",
    country: "Sri Lanka",
    city: "Kandy",
    role: "Regional Operations Office",
    status: "Active Office",
    address:
      "No. 408/31, Mount Pleasant Garden-II, Heeraassagala, Kandy, 200000 - Sri Lanka.",
    email: contactChannels.email,
    hours: "Mon – Fri · 9:00 AM – 6:00 PM (IST, GMT+5:30)",
    focus: "Regional Delivery, Quality Assurance & Healthcare Integrations",
    accent: "#7C3AED",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Heerassagala+Kandy+200000+Sri+Lanka&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Heerassagala+Kandy+200000+Sri+Lanka",
  },
  {
    id: "uae",
    code: "AE",
    country: "United Arab Emirates",
    city: "Dubai / UAE",
    role: "Middle East Expansion",
    status: "Expansion in Progress",
    isExpanding: true,
    address:
      "Expanding AIOM's healthcare AI, cloud infrastructure, and enterprise transformation footprint across the UAE & GCC.",
    email: contactChannels.email,
    hours: "By Appointment · GST (GMT+4)",
    focus: "GCC Healthcare Ecosystems & Sovereign Cloud Partnerships",
    accent: "#0D9488",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Dubai+United+Arab+Emirates&t=&z=11&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Dubai+United+Arab+Emirates",
  },
];
