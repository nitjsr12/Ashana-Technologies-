export type FaqItem = {
  question: string;
  answer: string;
};

export const homeFaqs: FaqItem[] = [
  {
    question: "How do we start a project?",
    answer:
      "Tap Let's Talk or any WhatsApp button. Share your goals, timeline, and budget range. We reply with clarifying questions and a proposed scope—no forms stored on our servers.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We build for businesses in India and abroad. Communication is async-friendly with clear written updates and scheduled calls when needed.",
  },
  {
    question: "What is not included?",
    answer:
      "We do not run backend lead databases, custom CRMs, or hosted admin panels in this site architecture. Enquiries go to WhatsApp; product backends are scoped per project.",
  },
  {
    question: "How is pricing determined?",
    answer:
      "Every project is quoted after discovery. Preview tiers on this site describe engagement types, not fixed packages with invented price tags.",
  },
  {
    question: "Can you redesign an existing site?",
    answer:
      "Yes. We audit structure, content, and performance, then rebuild or refactor in phases so you are never stuck on a broken interim.",
  },
];