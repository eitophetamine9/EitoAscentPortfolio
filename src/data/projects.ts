export type ProjectTier = "flagship" | "shipped" | "wip";

export type ProjectStatus = "Live" | "Shipped" | "W.I.P";

export interface ProjectScreenshot {
  readonly id: string;
  readonly label: string;
  readonly webpSrc: string;
  readonly fallbackSrc: string;
  readonly alt: string;
  readonly caption: string;
}

export interface ProjectArchitecturePillar {
  readonly index: string;
  readonly title: string;
  readonly detail: string;
}

export interface ProjectEntry {
  readonly id: string;
  readonly name: string;
  readonly tier: ProjectTier;
  readonly status: ProjectStatus;
  readonly plateCode: string;
  readonly tagline: string;
  readonly summary: string;
  readonly liveUrl?: string;
  readonly repoUrl: string;
  readonly highlights: readonly string[];
  readonly architecture?: readonly ProjectArchitecturePillar[];
  readonly stack: readonly string[];
  readonly screenshots: readonly ProjectScreenshot[];
}

export const ISOURCEKO_PROJECT: ProjectEntry = {
  id: "isourceko",
  name: "ISourceKo",
  tier: "flagship",
  status: "Live",
  plateCode: "SCROLL III",
  tagline: "Unified Collegiate Research Engine & Source-Grounded Study Exchange",
  summary:
    "Consolidated multi-corpus academic research engine allowing university students to query 12 live academic providers (OpenAlex, arXiv, PubMed, Semantic Scholar, Crossref, ScienceDirect, DOAJ, Europe PMC, ERIC, HAL, YouTube Lectures, and Peer Notes) in one place, paired with the prompt-injection-guarded SarAI study companion and a SQLite-persisted Peer Exchange Archive.",
  liveUrl: "https://isourceko.onrender.com/",
  repoUrl: "https://github.com/eitophetamine9/ISourceKo",
  highlights: [
    "12 Live Academic & Lecture Corpora",
    "SarAI Research Desk (APA 7th, thesis structure, prompt-injection guarded)",
    "SQLite Peer Exchange Archive with zoomable inspection & device-guarded upvotes",
    "High-contrast Sepia & Dark reading modes",
  ],
  architecture: [
    {
      index: "01",
      title: "12-Corpus Federation",
      detail:
        "Unified query dispatch across OpenAlex, arXiv, PubMed, Semantic Scholar, Crossref, ScienceDirect, DOAJ, Europe PMC, ERIC, HAL, YouTube Lectures, and Peer Notes.",
    },
    {
      index: "02",
      title: "SarAI Research Desk",
      detail:
        "Source-grounded study companion engineered for APA 7th citations, thesis structuring, keyword refinement, and prompt-injection guarding.",
    },
    {
      index: "03",
      title: "SQLite Peer Exchange",
      detail:
        "Persisted collegiate notes archive powered by EF Core 10 and SQLite with zoomable capture inspection and device-guarded upvotes.",
    },
    {
      index: "04",
      title: "Editorial Reading Modes",
      detail:
        "High-contrast Sepia and Dark reading surfaces built on Blazor Web App and Tailwind CSS for long-form collegiate research sessions.",
    },
  ],
  stack: [
    ".NET 10",
    "Blazor Web App",
    "C# 13",
    "EF Core 10",
    "SQLite",
    "Tailwind CSS",
    "OpenAlex API",
  ],
  screenshots: [
    {
      id: "home",
      label: "Research Engine",
      webpSrc: "/portfolio/projects/isourceko-home.webp",
      fallbackSrc: "/portfolio/projects/isourceko-home.png",
      alt: "ISourceKo unified collegiate research engine interface in sepia mode",
      caption:
        "Multi-corpus search across 12 academic and educational providers",
    },
    {
      id: "sarai",
      label: "SarAI Companion",
      webpSrc: "/portfolio/projects/isourceko-sarai.webp",
      fallbackSrc: "/portfolio/projects/isourceko-sarai.png",
      alt: "ISourceKo SarAI study companion desk with APA 7th citation workflow",
      caption:
        "Source-grounded SarAI desk for APA 7th citations and keyword refinement",
    },
  ],
} as const;

export const SHIPPED_PROJECTS: readonly ProjectEntry[] = [
  {
    id: "eicube",
    name: "EiCube",
    tier: "shipped",
    status: "Shipped",
    plateCode: "SCROLL IV-A",
    tagline: "Zero-Login 3D Speedsolving Studio",
    summary:
      "3D twisty puzzle trainer (2x2–4x4, Pyraminx) with quaternion camera inspection, WCA timer, and solve replay theater.",
    liveUrl: "https://eicube.vercel.app",
    repoUrl: "https://github.com/eitophetamine9/EiCube",
    highlights: [
      "2x2, 3x3, 4x4, and Pyraminx 3D interactive simulators",
      "Unconstrained full-sphere quaternion camera inspection",
      "Camera-relative move resolution with WCA timer (Ao5/Ao12/Ao50)",
      "3D solve replay theater with offline PWA support",
    ],
    stack: ["TypeScript", "Three.js", "Vite", "Vitest", "Offline PWA"],
    screenshots: [
      {
        id: "home",
        label: "Studio Landing",
        webpSrc: "/portfolio/projects/eicube-home.webp",
        fallbackSrc: "/portfolio/projects/eicube-home.png",
        alt: "EiCube zero-login 3D speedsolving studio landing page",
        caption: "2x2, 3x3, 4x4, and Pyraminx studio with full-sphere camera",
      },
      {
        id: "solver",
        label: "3x3 Solver",
        webpSrc: "/portfolio/projects/eicube-solver.webp",
        fallbackSrc: "/portfolio/projects/eicube-solver.png",
        alt: "EiCube interactive 3x3 solver view with move history, keybinds, and PB timer",
        caption:
          "Interactive 3x3 stage with move history, keybinds, and WCA timing",
      },
    ],
  },
  {
    id: "eiclash",
    name: "EiClash",
    tier: "shipped",
    status: "Shipped",
    plateCode: "SCROLL IV-B",
    tagline: "Clash of Clans Upgrade Tracker & 3D Base Builder",
    summary:
      "Clash of Clans upgrade tracker (TH1–19, BH1–10) with live builder timers, 3D Base Builder, and VillagEirAI.",
    liveUrl: "https://eiclash-web.onrender.com",
    repoUrl: "https://github.com/eitophetamine9/EiClash",
    highlights: [
      "Home Village (TH1–19) and Builder Base (BH1–10) progression tracker",
      "Live builder timers with Gold Pass and Helper Hut projections",
      "3D Base Builder Studio with attack replays and QR share",
      "Army Composer copy links paired with VillagEirAI assistant",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Fastify",
      "Neon PostgreSQL",
    ],
    screenshots: [
      {
        id: "dashboard",
        label: "Upgrade Tracker",
        webpSrc: "/portfolio/projects/eiclash-dashboard.webp",
        fallbackSrc: "/portfolio/projects/eiclash-dashboard.png",
        alt: "EiClash upgrade tracker dashboard with live builder timers and Town Hall progression",
        caption:
          "Live builder timers, Home Village & Builder Base progress, and VillagEirAI",
      },
      {
        id: "builder",
        label: "3D Base Builder",
        webpSrc: "/portfolio/projects/eiclash-builder.webp",
        fallbackSrc: "/portfolio/projects/eiclash-builder.png",
        alt: "EiClash 3D Base Builder grid editor with defense placement and simulation tools",
        caption:
          "3D Base Builder grid editor with defense placement, simulation, and QR share",
      },
    ],
  },
  {
    id: "eincryptor",
    name: "Eincryptor",
    tier: "shipped",
    status: "Shipped",
    plateCode: "SCROLL IV-C",
    tagline: "Rust/WASM ARG Cipher & Signals Workbench",
    summary:
      "Offline-ready ARG puzzle workbench powered by Rust/WASM with 11 deterministic codecs, audio spectrograms, SSTV/Morse/DTMF labs, OSINT forensics, and guarded Llama 3.3 grading.",
    liveUrl: "https://eincryptor.phtmn.workers.dev",
    repoUrl: "https://github.com/eitophetamine9/Eincryptor",
    highlights: [
      "11 deterministic Rust/WASM codecs (Caesar, Elder Futhark Runic, Vigenère, Rail Fence, Base64 & more)",
      "Signal & Spectrogram Lab with additive WAV synthesizer, STFT waterfall, Morse CW, SSTV & DTMF",
      "6-Dot Braille, ASL/FSL, Logic Grids, and interactive OSINT forensic shell",
      "Two-stage puzzle grader pairing Rust solvability proofs with guarded Llama 3.3 70B scoring",
    ],
    stack: [
      "Next.js 15",
      "TypeScript",
      "Rust (WASM)",
      "Tailwind CSS",
      "Web Audio DSP",
      "Cloudflare Workers",
    ],
    screenshots: [
      {
        id: "home",
        label: "Workbench Home",
        webpSrc: "/portfolio/projects/eincryptor-home.webp",
        fallbackSrc: "/portfolio/projects/eincryptor-home.png",
        alt: "Eincryptor Rust/WASM ARG workbench home screen with deterministic codecs and Signals Lab",
        caption:
          "Rust/WASM ARG workbench with 11 deterministic codecs and live WASM engine",
      },
      {
        id: "signals",
        label: "Spectrogram Lab",
        webpSrc: "/portfolio/projects/eincryptor-signals.webp",
        fallbackSrc: "/portfolio/projects/eincryptor-signals.png",
        alt: "Eincryptor Signal and Spectrogram Lab rendering OBSIDIAN 7 on an STFT waterfall",
        caption:
          "Additive 5x7 audio spectrogram studio with phosphor emerald STFT waterfall",
      },
    ],
  },
] as const;

export const WIP_PROJECTS: readonly ProjectEntry[] = [
  {
    id: "eisync",
    name: "EiSync",
    tier: "wip",
    status: "W.I.P",
    plateCode: "SCROLL V-A",
    tagline: "Audio Playback & Mobile Background Queue Mixer",
    summary:
      "Cross-platform mood, energy, and BPM queue workstation unifying YouTube and Spotify into a single deterministic playback arc with crate management, synced lyrics, hot cues, and mobile background queue workflows.",
    repoUrl: "https://github.com/eitophetamine9/EiSync",
    highlights: [
      "Unified YouTube & Spotify mood, energy, and BPM queue workstation",
      "Deterministic playback arc with crate management and hot cues",
      "Synced lyrics and mobile background queue workflows",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Neon Postgres",
      "Better Auth",
    ],
    screenshots: [],
  },
  {
    id: "eunoia",
    name: "Eunoia",
    tier: "wip",
    status: "W.I.P",
    plateCode: "SCROLL V-B",
    tagline: "D&D-Inspired Real-Time Open-Exploration Roguelike",
    summary:
      "Slower-paced real-time open-exploration roguelike forged in Rust (WebAssembly) and Tailwind CSS—pairing deterministic stamina/combat mechanics with targeted D&D dice triggers (d20, d12, d8, d6), 5 local campaign slots, and a 4-boss pantheon.",
    repoUrl: "https://github.com/eitophetamine9/Eunoia",
    highlights: [
      "Deterministic stamina and real-time combat forged in Rust (WASM)",
      "Targeted D&D dice triggers (d20, d12, d8, d6)",
      "5 local campaign slots and a 4-boss pantheon",
    ],
    stack: ["Rust (WASM)", "TypeScript", "Tailwind CSS", "Vite"],
    screenshots: [],
  },
  {
    id: "phlegmatic",
    name: "Phlegmatic",
    tier: "wip",
    status: "W.I.P",
    plateCode: "SCROLL V-C",
    tagline: "Dark Fantasy Medieval Top-Down Action RPG",
    summary:
      "Top-down 2D action RPG forged in C++17 and Raylib 6.2 across the five fractured realms of Tydeshire, pairing timed parries and multi-stage weapon combos with Phlegmatic Trance combat.",
    repoUrl: "https://github.com/eitophetamine9/Phlegmatic",
    highlights: [
      "Five sovereign realms across Tydeshire with lore monoliths & quests",
      "Multi-stage weapon combos, timed parry reflection, and Phlegmatic Trance",
      "Custom C++17 & Raylib 6.2 engine with companion squads and loadout presets",
    ],
    stack: ["C++17", "Raylib 6.2", "CMake", "MinGW-w64"],
    screenshots: [],
  },
] as const;

export const ALL_PROJECTS: readonly ProjectEntry[] = [
  ISOURCEKO_PROJECT,
  ...SHIPPED_PROJECTS,
  ...WIP_PROJECTS,
] as const;

export function getProjectById(id: string): ProjectEntry | undefined {
  return ALL_PROJECTS.find((project) => project.id === id);
}
