// Keep project claims limited to documented work; add verified results as available.
export const researchProjects = [
  {
    id: "pcg", number: "01", title: "Learning from heart sounds", category: "Healthcare AI", status: "Exploratory experiment",
    description: "Exploring how heart-sound recordings can become useful representations for machine learning.",
    tags: ["Representation learning", "PCG", "CirCor"],
    question: "How do waveform and log-mel approaches represent the same heart-sound recording?",
    contribution: "An educational PCG-only JEPA starter and a notebook comparing waveform and log-mel tokenization on a CirCor recording.",
    evidence: "The starter checks tensor shapes and data flow with randomly initialized tokenizers. It does not establish trained model performance or reproduce CardioState-JEPA.",
    next: "Move from a working data pipeline toward carefully evaluated representation-learning experiments.",
  },
  {
    id: "neya", number: "02", title: "Neya", category: "Healthcare AI", status: "Chatbot project",
    description: "A French-language chatbot exploring access to gynecological health information.",
    tags: ["Conversational AI", "Retrieval", "Health awareness"],
    question: "How can conversational AI make health-awareness information more accessible in French?",
    contribution: "Exploring retrieval-augmented generation and prompting approaches for a gynecological health-awareness chatbot.",
    evidence: "A health-information project, with no clinical validation or diagnostic performance claimed here.",
    next: "Develop an evaluation approach for answer quality, grounding, and appropriate limits.",
  },
  {
    id: "talkplay", number: "03", title: "TalkPlay", category: "AI engineering", status: "Course project",
    description: "Exploring conversational music recommendation through retrieval and user context.",
    tags: ["Recommender systems", "Retrieval", "Evaluation"],
    question: "How can retrieval account for a listener’s context in a conversational recommender?",
    contribution: "Work on user-to-user retrieval, culture-adjusted neighbors, and retrieval evaluation within a conversational recommendation pipeline.",
    evidence: "Retrieval experiments support analysis of individual components; they do not by themselves establish improvement in the full conversational system.",
    next: "Connect component evaluation with more realistic measures of recommendation usefulness.",
  },
  {
    id: "benin", number: "04", title: "Earlier diagnosis in Benin", category: "Healthcare AI", status: "Literature review",
    description: "Examining breast-cancer diagnostic access and the potential role of AI-assisted imaging.",
    tags: ["Literature review", "Diagnostic access", "Benin"],
    question: "Where could AI-assisted imaging fit within a more accessible diagnostic pathway?",
    contribution: "A literature review and proposed pathway combining local ultrasound, clinical assessment, and referral follow-up.",
    evidence: "This is a review and a proposal. The pathway has not been deployed or clinically evaluated.",
    next: "Investigate how an assistive approach could be evaluated alongside clinicians in its intended setting.",
  },
];
