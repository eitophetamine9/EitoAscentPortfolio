export type PortfolioCheckpointId =
  | "ascent-hero"
  | "identity-epilogue"
  | "dossier-isourceko"
  | "shipped-works"
  | "wip-forge"
  | "certificates-hall";

export interface PortfolioCheckpoint {
  readonly id: PortfolioCheckpointId;
  readonly roman: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly elevationMeters: number;
  readonly summary: string;
}

export interface PortfolioIdentity {
  readonly name: string;
  readonly handle: string;
  readonly affiliation: string;
  readonly focusAreas: readonly string[];
  readonly githubUrl: string;
}

export interface ContactLink {
  readonly id: string;
  readonly label: string;
  readonly handle: string;
  readonly href: string;
  readonly external: boolean;
}

export interface SkillGroup {
  readonly id: string;
  readonly category: "Languages" | "Frontend" | "Backend" | "AI" | "Tools";
  readonly items: readonly string[];
}

export const PORTFOLIO_IDENTITY: PortfolioIdentity = {
  name: "John Erick I. Santizo",
  handle: "@eitophetamine9",
  affiliation:
    "3rd-Year BS Computer Science · Cebu Institute of Technology - University (CIT-U), Cebu City, Philippines",
  focusAreas: [
    "Cybersecurity",
    "Full-Stack Web Engineering",
    "Indie Game Creation",
  ],
  githubUrl: "https://github.com/eitophetamine9",
} as const;

export const CONTACT_LINKS: readonly ContactLink[] = [
  {
    id: "gmail",
    label: "Gmail",
    handle: "santizoje0@gmail.com",
    href: "mailto:santizoje0@gmail.com",
    external: false,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@eitophetamine_",
    href: "https://www.instagram.com/eitophetamine_/",
    external: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "eitophetamine",
    href: "https://www.facebook.com/eitophetamine/",
    external: true,
  },
  {
    id: "discord",
    label: "Discord",
    handle: "Discord",
    href: "https://discord.com/users/295098808398905346",
    external: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@e1to.",
    href: "https://www.youtube.com/@e1to.",
    external: true,
  },
  {
    id: "itch",
    label: "itch.io",
    handle: "eitophetamine",
    href: "https://eitophetamine.itch.io/",
    external: true,
  },
] as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: [
      "C",
      "C++",
      "C#",
      "Java",
      "Python",
      "TypeScript",
      "Rust",
      "JavaScript",
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    items: [
      "Next.js",
      "React 19",
      "Tailwind CSS",
      "Three.js",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "backend",
    category: "Backend",
    items: [
      ".NET 10",
      "Django",
      "Fastify",
      "Node.js",
      "Neon PostgreSQL",
      "Cloudflare Workers",
    ],
  },
  {
    id: "ai",
    category: "AI",
    items: [
      "Google Antigravity",
      "Claude",
      "Jupyter",
    ],
  },
  {
    id: "tools",
    category: "Tools",
    items: [
      "Render",
      "Docker",
      "Android Studio",
      "Raylib",
    ],
  },
] as const;

export const MAIN_TOOLS_AND_LANGUAGES: readonly string[] = [
  "C",
  "C++",
  "C#",
  "TypeScript",
  "Next.js",
  "React 19",
  "Tailwind CSS",
  "Three.js",
  ".NET 10",
  "Neon PostgreSQL",
  "SQLite",
  "Raylib",
] as const;

export const PORTFOLIO_CHECKPOINTS: readonly PortfolioCheckpoint[] = [
  {
    id: "ascent-hero",
    roman: "I",
    label: "Ascent",
    shortLabel: "Ascent",
    elevationMeters: 0,
    summary: "Opening engraving and engineer ascent",
  },
  {
    id: "identity-epilogue",
    roman: "II",
    label: "Overview",
    shortLabel: "Overview",
    elevationMeters: 180,
    summary: "Education, engineering stack, milestones, and contacts",
  },
  {
    id: "dossier-isourceko",
    roman: "III",
    label: "ISourceKo",
    shortLabel: "ISourceKo",
    elevationMeters: 420,
    summary: "Magnum Opus unified collegiate research engine dossier",
  },
  {
    id: "shipped-works",
    roman: "IV",
    label: "Shipped",
    shortLabel: "Shipped",
    elevationMeters: 640,
    summary: "Live shipped web and 3D applications",
  },
  {
    id: "wip-forge",
    roman: "V",
    label: "W.I.P",
    shortLabel: "W.I.P",
    elevationMeters: 820,
    summary: "Active engineering works in development",
  },
  {
    id: "certificates-hall",
    roman: "VI",
    label: "Certificates",
    shortLabel: "Certs",
    elevationMeters: 1000,
    summary: "Verified participation and certification archive",
  },
] as const;
