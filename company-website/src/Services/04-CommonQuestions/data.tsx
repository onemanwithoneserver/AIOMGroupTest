export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const commonQuestionsHeader = {
  title: "Common questions",
};

export const commonQuestionsList: ServiceFaqItem[] = [
  {
    id: "cost",
    question: "How much does a project cost?",
    answer:
      "Pricing depends on scope, integrations, and compliance requirements. After a short discovery call, we provide either a fixed-scope milestone estimate or dedicated monthly CoE squad pricing with transparent deliverables.",
  },
  {
    id: "timeline",
    question: "How long does it take?",
    answer:
      "Focused prototypes, audits, and UI/UX design sprints typically take 2 to 4 weeks. Production web, mobile, AI, and cloud platform engagements generally ship initial production releases within 8 to 14 weeks.",
  },
  {
    id: "start",
    question: "What do you need from me to start?",
    answer:
      "Only a brief overview of your business goals, target users, and any existing systems we need to integrate with. Our solutions architects help map requirements, timelines, and technical architecture during discovery.",
  },
  {
    id: "support",
    question: "Do you offer support afterwards?",
    answer:
      "Yes. Every handover includes documentation, automated tests, and monitoring setup, with optional ongoing SLA-backed maintenance, 24/7 cloud operations, and iterative feature sprints.",
  },
        {
          id: "engagement",
          question: "What engagement models do you offer?",
          answer:
            "We work on fixed-scope milestone projects, time-and-material engagements, or dedicated squads that act as an extension of your team. We help you pick the model that fits your scope, budget, and how much flexibility you need.",
        },
        {
          id: "security",
          question: "How do you handle security and compliance?",
          answer:
            "Security is built in from day one with secure coding practices, role-based access, encrypted data, and regular reviews. For healthcare and enterprise clients, we design to meet requirements such as HIPAA and ISO standards and sign NDAs before any discovery work.",
        },
        {
          id: "existing-systems",
          question: "Can you work with our existing systems?",
          answer:
            "Absolutely. We regularly modernize and integrate with legacy platforms, third-party APIs, and cloud environments, extending what you already have instead of forcing a full rewrite.",
        },
        {
          id: "communication",
          question: "How will we stay updated during the project?",
          answer:
            "You get a dedicated point of contact, regular sprint demos, and clear progress reports. Milestones, risks, and decisions are shared openly so there are no surprises along the way.",
        },
        {
          id: "ownership",
          question: "Who owns the code and intellectual property?",
          answer:
            "You do. Once the agreed milestones are paid, full ownership of the source code, designs, and documentation transfers to you, along with a complete handover so your team can run and extend it independently.",
        },
];
