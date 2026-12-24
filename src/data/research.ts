// Keep project claims limited to documented work; add verified results as available.
export type ResearchProject = {
  id: string; number: string; title: string; category: string; status: string;
  description: string; tags: string[]; question: string;
  contribution: string; evidence: string; next: string;
  /** A real screenshot in /public. Without one, a drawing from ProjectVisual is shown. */
  screenshot?: { src: string; alt: string };
  visualCaption: string;
  /** GitHub repository, live page, report… Add only links that work. */
  links: { label: string; url: string }[];
};

export const researchProjects: ResearchProject[] = [
  {
    id: "pcg", number: "01", title: "Learning from heart sounds", category: "Healthcare AI", status: "Exploratory experiment",
    description: "Exploring how heart-sound recordings can become useful representations for machine learning.",
    tags: ["Representation learning", "PCG", "CirCor"],
    question: "How do waveform and log-mel approaches represent the same heart-sound recording?",
    contribution: "An educational PCG-only JEPA starter and a notebook comparing waveform and log-mel tokenization on a CirCor recording.",
    evidence: "The starter checks tensor shapes and data flow with randomly initialized tokenizers. It does not establish trained model performance or reproduce CardioState-JEPA.",
    next: "Move from a working data pipeline toward carefully evaluated representation-learning experiments.",
    visualCaption: "Illustration of the two representations, not experiment output.",
    links: [],
  },
  {
    id: "neya", number: "02", title: "Neya", category: "Healthcare AI", status: "Chatbot project",
    description: "A French-language chatbot exploring access to gynecological health information.",
    tags: ["Conversational AI", "Retrieval", "Health awareness"],
    question: "How can conversational AI make health-awareness information more accessible in French?",
    contribution: "Exploring retrieval-augmented generation and prompting approaches for a gynecological health-awareness chatbot.",
    evidence: "A health-information project, with no clinical validation or diagnostic performance claimed here.",
    next: "Develop an evaluation approach for answer quality, grounding, and appropriate limits.",
    visualCaption: "",
    links: [{ label: "Visit Neya", url: "https://thesis-five-psi.vercel.app/" }],
  },
  {
    id: "talkplay", number: "03", title: "TalkPlay", category: "AI engineering", status: "Group course project",
    description: "Exploring conversational music recommendation through retrieval and user context.",
    tags: ["Recommender systems", "Retrieval", "Evaluation"],
    question: "How can retrieval account for a listener’s context in a conversational recommender?",
    contribution: "Work on user-to-user retrieval, culture-adjusted neighbors, and retrieval evaluation within a conversational recommendation pipeline.",
    evidence: "Retrieval experiments support analysis of individual components; they do not by themselves establish improvement in the full conversational system.",
    next: "Connect component evaluation with more realistic measures of recommendation usefulness.",
    visualCaption: "Simplified diagram of the pipeline.",
    links: [{ label: "Team repository", url: "https://github.com/TReV-89/RecSysChallenge2026Assignment" }],
  },
];

// French wording for what the cards show. Everything else falls back to English.
const french: Record<string, Partial<ResearchProject>> = {
  pcg: {
    title: "Apprendre des bruits du cœur", category: "IA en santé", status: "Expérience exploratoire",
    description: "Explorer comment des enregistrements de bruits cardiaques peuvent devenir des représentations utiles pour l’apprentissage automatique.",
    tags: ["Apprentissage de représentations", "PCG", "CirCor"],
    question: "Comment la forme d’onde et le spectrogramme log-mel représentent-ils un même enregistrement cardiaque ?",
    visualCaption: "Illustration des deux représentations, et non un résultat d’expérience.",
  },
  neya: {
    category: "IA en santé", status: "Projet de chatbot",
    description: "Un chatbot en français qui explore l’accès à l’information sur la santé gynécologique.",
    tags: ["IA conversationnelle", "Recherche documentaire", "Sensibilisation santé"],
    question: "Comment l’IA conversationnelle peut-elle rendre l’information de santé plus accessible en français ?",
    links: [{ label: "Visiter Neya", url: "https://thesis-five-psi.vercel.app/" }],
  },
  talkplay: {
    category: "Ingénierie de l’IA", status: "Projet de cours en groupe",
    description: "Explorer la recommandation musicale conversationnelle à partir de la recherche d’information et du contexte de l’utilisateur.",
    tags: ["Systèmes de recommandation", "Recherche d’information", "Évaluation"],
    question: "Comment la recherche peut-elle tenir compte du contexte d’un auditeur dans un système de recommandation conversationnel ?",
    visualCaption: "Schéma simplifié du pipeline.",
    links: [{ label: "Dépôt de l’équipe", url: "https://github.com/TReV-89/RecSysChallenge2026Assignment" }],
  },
};

export const projectsFor = (lang: "en" | "fr"): ResearchProject[] =>
  lang === "fr" ? researchProjects.map(project => ({ ...project, ...french[project.id] })) : researchProjects;
