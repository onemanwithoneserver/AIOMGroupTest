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
];
