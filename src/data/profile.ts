export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter?: string;
  email: string;
}

export interface FocusArea {
  number: string;
  title: string;
  description: string;
  signal: string;
}

export interface ProfileData {
  name: string;
  surname: string;
  role: string;
  bio: string;
  /** Shown in the About/Focus section — keep distinct from `bio` to avoid repeating the hero. */
  aboutIntro: string;
  /**
   * Path to a photo in /public (e.g. "/portrait.jpg"), or undefined to show
   * the monogram placeholder in the hero. Replace with your own photo file.
   */
  photoUrl?: string;
  photoAlt: string;
  statementText: string[];
  statementAccentWord: string;
  statementItalicWords: string[];
  location: string;
  status: string;
  socials: SocialLinks;
  focusAreas: FocusArea[];
  focusKeywords: string[];
}

export const profile: ProfileData = {
  name: "Ines",
  surname: "Tchekpo",
  role: "AI Developer",
  bio: "I'm an AI developer who explores the stack end to end — data, models, evaluation, and the interfaces people actually use to decide. I care about two questions: does this help someone, and can we explain why it did what it did — healthcare is where I test that hardest.",
  aboutIntro:
    "Most of my work sits where a model's output meets a person's decision. These are the three places I spend that attention.",
  photoUrl: undefined,
  photoAlt: "Portrait of Ines Tchekpo",
  statementText: [
    "I'm", "Ines.", "I", "build", "artificial", "intelligence", "that",
    "earns", "trust", "before", "it", "earns", "adoption,", "in", "clinics,",
    "in", "data,", "in", "decisions", "that", "touch", "real", "lives.",
    "Explored", "deeply,", "engineered", "carefully,", "and", "shipped",
    "responsibly.",
  ],
  statementAccentWord: "responsibly.",
  statementItalicWords: ["trust", "lives."],
  location: "Based in Benin — open to remote",
  status: "Open to healthcare & responsible-AI collaborations",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    email: "mailto:hello@inestchekpo.dev",
  },
  focusAreas: [
    {
      number: "01",
      title: "Healthcare AI",
      description:
        "Diagnostics support, triage assistance, and clinical NLP — built to assist clinical judgment, never to replace it.",
      signal: "Patients & clinicians as end users",
    },
    {
      number: "02",
      title: "Responsible & Ethical AI",
      description:
        "Bias auditing, explainability, and guardrails designed in from the first line of code, not bolted on after launch.",
      signal: "Fairness and accountability by default",
    },
    {
      number: "03",
      title: "Applied ML Systems",
      description:
        "The unglamorous engineering — data pipelines, evaluation, serving — that decides whether an AI system is reliable in production.",
      signal: "From notebook to real-world deployment",
    },
  ],
  focusKeywords: [
    "Healthcare AI",
    "Responsible AI",
    "Clinical NLP",
    "Model Evaluation",
    "Applied ML",
    "AI Governance",
    "Human-Centered Design",
  ],
};
