export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter?: string;
  email: string;
}

export interface ServiceTile {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProfileData {
  name: string;
  surname: string;
  role: string;
  tagline: string;
  bio: string;
  statementText: string[];
  statementAccentWord: string;
  location: string;
  status: string;
  socials: SocialLinks;
  services: ServiceTile[];
  skills: {
    category: string;
    items: string[];
  }[];
}

export const profile: ProfileData = {
  name: "Alex",
  surname: "Dev",
  role: "Creative Engineer & Full-Stack Developer",
  tagline: "Building digital products with high craftsmanship, motion, and architectural precision.",
  bio: "I design and build websites, systems, and web applications with a lot of movement and architectural rigor in them. Fast, responsive, and crafted to feel extraordinary to use.",
  statementText: [
    "I'm", "Alex.", "I", "design", "and", "engineer", "web", "applications",
    "that", "move,", "respond", "and", "feel", "extraordinary", "to", "use.",
    "Conceived", "with", "architectural", "clarity,", "built", "in", "code,",
    "shipped", "with", "precision."
  ],
  statementAccentWord: "precision.",
  location: "Remote / Worldwide",
  status: "Available for Q1 / New projects",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    email: "mailto:hello@example.com",
  },
  services: [
    {
      number: "01",
      title: "Websites & Platforms",
      description: "Editorial portfolios, marketing platforms, and web applications designed with motion and performance baked in.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      number: "02",
      title: "Full-Stack Architecture",
      description: "Robust backends, scalable REST/GraphQL APIs, relational database schemas, and microservice infrastructure.",
      tags: ["Node.js", "PostgreSQL", "Prisma / Redis"],
    },
    {
      number: "03",
      title: "Motion & Interactions",
      description: "Fluid micro-interactions, inertia scrolling, SVG kinetics, and smooth 60fps canvas animations.",
      tags: ["Lenis", "GSAP / Motion", "Canvas"],
    },
    {
      number: "04",
      title: "Systems & Audits",
      description: "Design system tokens, web performance optimization, automated CI/CD pipelines, and SEO audits.",
      tags: ["Design Tokens", "CI/CD", "Auditing"],
    },
  ],
  skills: [
    {
      category: "01 // Frontend Engineering",
      items: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Motion & Canvas", "Design Systems"],
    },
    {
      category: "02 // Systems & Architecture",
      items: ["Node.js / Bun", "PostgreSQL", "Prisma / Drizzle", "REST & GraphQL", "Microservices", "Redis Caching"],
    },
    {
      category: "03 // Craft & Infrastructure",
      items: ["Static Exports", "GitHub Actions CI/CD", "Docker", "Vercel / Cloudflare", "Performance Audit", "SEO & OpenGraph"],
    },
  ],
};
