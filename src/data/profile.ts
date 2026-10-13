export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter?: string;
  email: string;
}

export interface ProfileData {
  name: string;
  surname?: string;
  role: string;
  tagline: string;
  bio: string;
  about: string;
  location: string;
  status: string;
  socials: SocialLinks;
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
  bio: "Specializing in Next.js, TypeScript, scalable backends, and editorial web experiences. Partnering with forward-thinking teams, startups, and studios.",
  about: "Bridging the gap between robust software engineering and editorial design. Every project is built with clean architecture, zero bloat, and obsession over details.",
  location: "Remote / Global",
  status: "Available for new projects",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
    email: "mailto:hello@example.com",
  },
  skills: [
    {
      category: "01 // Frontend Engineering",
      items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "Motion & Canvas", "Design Systems"],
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
