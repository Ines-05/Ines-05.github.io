export type Lang = "en" | "fr";

export const home = (lang: Lang) => (lang === "fr" ? "/fr/" : "/");

export const text = {
  en: {
    meta: {
      title: "Ines Tchekpo — Healthcare AI & Research",
      description: "MSc student in Engineering Artificial Intelligence at CMU-Africa. Exploring healthcare AI, AI safety, representation learning, and applied machine learning systems.",
      articles: "Articles | Ines Tchekpo",
    },
    nav: { label: "Primary", home: "Ines Tchekpo home", projects: "Projects", research: "Research & writing", contact: "Contact", resume: "Download résumé", other: "FR", otherLabel: "Voir le site en français" },
    hero: {
      splash: ["Welcome", "Mikwabo", "Ekabo"],
      bio: "What can a model learn from a heartbeat? When should a health chatbot say “I don’t know”? These questions guide my work in healthcare AI and my interest in AI safety.",
      explore: "Explore my work",
    },
    work: { label: "01 — SELECTED WORK", title: "A few things I’ve", accent: "explored.", note: "FIELD NOTE", browse: "Browse projects", show: "Show ", open: "Open ", methods: "Methods" },
    research: { label: "02 / RESEARCH", title: "Research", accent: "notebook.", text: "A space for research notes, experiments, and questions I’m exploring." },
    articles: { label: "03 / ARTICLES", title: "Thinking", accent: "out loud.", text: "Articles and reflections will appear here when they’re ready to share." },
    soon: "Coming soon",
    footer: { title: "Get in", accent: "touch.", text: "I’m looking for research internships in healthcare AI and welcome AI engineering opportunities." },
  },
  fr: {
    meta: {
      title: "Ines Tchekpo — IA en santé et recherche",
      description: "Master en ingénierie de l’intelligence artificielle à CMU-Africa. IA en santé, sûreté de l’IA, apprentissage de représentations et systèmes d’apprentissage automatique appliqués.",
      articles: "Articles | Ines Tchekpo",
    },
    nav: { label: "Navigation principale", home: "Accueil Ines Tchekpo", projects: "Projets", research: "Recherche et articles", contact: "Contact", resume: "Télécharger le CV", other: "EN", otherLabel: "View the site in English" },
    hero: {
      splash: ["Bienvenue", "Mikwabo", "Ekabo"],
      bio: "Qu’est-ce qu’un modèle peut apprendre d’un battement de cœur ? Quand un chatbot de santé devrait-il dire « je ne sais pas » ? Ces questions guident mon travail en IA pour la santé et mon intérêt pour la sûreté de l’IA.",
      explore: "Découvrir mes projets",
    },
    work: { label: "01 — PROJETS CHOISIS", title: "Quelques pistes que j’ai", accent: "explorées.", note: "CARNET", browse: "Parcourir les projets", show: "Afficher ", open: "Ouvrir ", methods: "Méthodes" },
    research: { label: "02 / RECHERCHE", title: "Carnet de", accent: "recherche.", text: "Un espace pour mes notes de recherche, mes expériences et les questions que j’explore." },
    articles: { label: "03 / ARTICLES", title: "Réfléchir à", accent: "voix haute.", text: "Mes articles et réflexions paraîtront ici dès qu’ils seront prêts à être partagés." },
    soon: "Bientôt",
    footer: { title: "Restons en", accent: "contact.", text: "Je cherche des stages de recherche en IA pour la santé et les opportunités en ingénierie de l’IA m’intéressent également." },
  },
};
