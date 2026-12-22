export type PortfolioCheckpointId =
  | "ascent-hero"
  | "dossier-isourceko"
  | "shipped-works"
  | "wip-forge"
  | "certificates-hall"
  | "identity-epilogue";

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

export const PORTFOLIO_CHECKPOINTS: readonly PortfolioCheckpoint[] = [
  {
    id: "ascent-hero",
    roman: "I",
    label: "Ascent",
    shortLabel: "Ascent",
    elevationMeters: 0,
    summary: "Opening engraving and engineer overview",
  },
  {
    id: "dossier-isourceko",
    roman: "II",
    label: "ISourceKo",
    shortLabel: "ISourceKo",
    elevationMeters: 260,
    summary: "Flagship unified collegiate research engine dossier",
  },
  {
    id: "shipped-works",
    roman: "III",
    label: "Shipped",
    shortLabel: "Shipped",
    elevationMeters: 520,
    summary: "Live shipped web and 3D applications",
  },
  {
    id: "wip-forge",
    roman: "IV",
    label: "W.I.P",
    shortLabel: "W.I.P",
    elevationMeters: 710,
    summary: "Active engineering works in development",
  },
  {
    id: "certificates-hall",
    roman: "V",
    label: "Certificates",
    shortLabel: "Certificates",
    elevationMeters: 860,
    summary: "Verified participation and certification archive",
  },
  {
    id: "identity-epilogue",
    roman: "VI",
    label: "Chronicle",
    shortLabel: "Chronicle",
    elevationMeters: 1000,
    summary: "Education, milestones, and GitHub dossier",
  },
] as const;
