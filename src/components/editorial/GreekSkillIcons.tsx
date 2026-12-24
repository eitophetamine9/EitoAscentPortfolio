import type { SVGProps } from "react";
import type { SkillGroup } from "@/data/portfolio";

type IconProps = SVGProps<SVGSVGElement>;

const BASE: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

/** Classical Greek laurel crown emblem for the Main Tools & Languages highlight */
export function GreekLaurelIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg {...BASE} className={className}>
      <path d="M7.5 19.5c-2.8-2.2-4-5.4-3.5-9.2.3-2.3 1.3-4.3 2.8-5.8" />
      <path d="M16.5 19.5c2.8-2.2 4-5.4 3.5-9.2-.3-2.3-1.3-4.3-2.8-5.8" />
      <path d="M4.2 12.5 7 11.2M4.8 8.8 7.6 8.3M5.8 16 8.5 14.4" />
      <path d="M19.8 12.5 17 11.2M19.2 8.8 16.4 8.3M18.2 16 15.5 14.4" />
      <path d="M12 6.5 13.5 10l3.5.4-2.6 2.3.8 3.5L12 14.4 8.8 16.2l.8-3.5L7 10.4l3.5-.4L12 6.5Z" />
      <path d="M9 20.5h6" />
    </svg>
  );
}

/** Classical Greek discipline medallions for the 5 Skills & Arsenal headers */
export function GreekCategoryIcon({
  category,
  className = "h-4 w-4",
}: {
  category: SkillGroup["category"];
  className?: string;
}) {
  switch (category) {
    case "Languages":
      // Inscribed stone stele with classical stylus & alpha-omega strokes
      return (
        <svg {...BASE} className={className}>
          <path d="M5 4.5C5 3.7 5.7 3 6.5 3h11c.8 0 1.5.7 1.5 1.5V21H5V4.5Z" />
          <path d="M3.5 21h17" />
          <path d="M8.5 15 12 7.5 15.5 15" />
          <path d="M9.8 12.5h4.4" />
          <path d="M8.5 18h7" />
        </svg>
      );
    case "Frontend":
      // Doric temple pediment & three fluted columns
      return (
        <svg {...BASE} className={className}>
          <path d="M3 9.5 12 4l9 5.5H3Z" />
          <path d="M5 10v8" />
          <path d="M12 10v8" />
          <path d="M19 10v8" />
          <path d="M3 18h18" />
          <path d="M2 20.5h20" />
        </svg>
      );
    case "Backend":
      // Subterranean temple vault & load-bearing masonry keystone
      return (
        <svg {...BASE} className={className}>
          <path d="M4 19V11a8 8 0 0 1 16 0v8" />
          <path d="M2.5 19h19" />
          <path d="M8.5 19v-5.5a3.5 3.5 0 0 1 7 0V19" />
          <path d="M12 3v3" />
          <path d="M6.2 6.5 8 8.3" />
          <path d="M17.8 6.5 16 8.3" />
        </svg>
      );
    case "AI":
      // Oracle of Delphi sunburst eye
      return (
        <svg {...BASE} className={className}>
          <path d="M2.5 12s3.8-5.5 9.5-5.5S21.5 12 21.5 12s-3.8 5.5-9.5 5.5S2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.6" />
          <path d="M12 2.5v2" />
          <path d="M12 19.5v2" />
          <path d="m5.5 4.8 1.2 1.4" />
          <path d="m18.5 4.8-1.2 1.4" />
        </svg>
      );
    case "Tools":
      // Hephaestus forge hammer & classical anvil
      return (
        <svg {...BASE} className={className}>
          <path d="M4 13h16l-2 3.5H7.5L4 13Z" />
          <path d="M9 16.5v3.5h6v-3.5" />
          <path d="M6 20h12" />
          <path d="M11 4h6l1 2.5-1 1.5h-6V4Z" />
          <path d="M11 6 5.5 10.5" />
        </svg>
      );
  }
}

/** Greek-engraved monochrome bronze SVG glyph for every individual skill pill */
export function GreekSkillGlyph({
  skill,
  className = "h-3.5 w-3.5 shrink-0",
}: {
  skill: string;
  className?: string;
}) {
  switch (skill) {
    // --- Languages ---
    case "C":
      // Classical bronze shield arc
      return (
        <svg {...BASE} className={className}>
          <path d="M16.5 7.5a6.5 6.5 0 1 0 0 9" />
          <circle cx="12" cy="12" r="9.5" strokeDasharray="2 2.5" strokeWidth="1.2" />
        </svg>
      );
    case "C++":
      return (
        <svg {...BASE} className={className}>
          <path d="M11 7.5a5.2 5.2 0 1 0 0 9" />
          <path d="M14.5 10v4M12.5 12h4" />
          <path d="M19.5 10v4M17.5 12h4" />
        </svg>
      );
    case "C#":
      return (
        <svg {...BASE} className={className}>
          <path d="M11.5 7.5a5.2 5.2 0 1 0 0 9" />
          <path d="M15.5 8.5 14.5 15.5M19 8.5 18 15.5M13.5 10.7h6.5M13 13.5h6.5" />
        </svg>
      );
    case "Java":
      // Classical Greek kylix chalice with rising steam
      return (
        <svg {...BASE} className={className}>
          <path d="M5 10h14a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6Z" />
          <path d="M12 16v4M8.5 20h7" />
          <path d="M9.5 7c0-1.2 1.2-1.8 1.2-3M14 7c0-1.2 1.2-1.8 1.2-3" />
        </svg>
      );
    case "Python":
      // Twin classical ouroboros serpents
      return (
        <svg {...BASE} className={className}>
          <path d="M8 7a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v3a2 2 0 0 1-2 2H9a2 2 0 0 0-2 2v3a3 3 0 0 0 3 3h3a3 3 0 0 0 3-3" />
          <circle cx="10.5" cy="6.8" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="13.5" cy="17.2" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case "TypeScript":
      // Carved stone tablet with T-pillar
      return (
        <svg {...BASE} className={className}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
          <path d="M7 9h6M10 9v7.5" />
          <path d="M17.5 10.5c-.5-.8-1.4-1.2-2.2-.9-.9.3-1.2 1.3-.5 2l1.8 1.2c.8.6.6 2-.5 2.4-.9.3-1.9 0-2.3-.8" />
        </svg>
      );
    case "JavaScript":
      // Carved seal tablet with J-scroll
      return (
        <svg {...BASE} className={className}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
          <path d="M10.5 9v5.5a2 2 0 0 1-3.5 1.3" />
          <path d="M17.5 10.5c-.5-.8-1.4-1.2-2.2-.9-.9.3-1.2 1.3-.5 2l1.8 1.2c.8.6.6 2-.5 2.4-.9.3-1.9 0-2.3-.8" />
        </svg>
      );
    case "Rust":
      // Hephaestus toothed bronze cog
      return (
        <svg {...BASE} className={className}>
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" />
        </svg>
      );
    case "SQL":
      // Stacked archival stone cylinders
      return (
        <svg {...BASE} className={className}>
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
          <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
        </svg>
      );
    case "HTML5":
      // Hoplite shield with chevron
      return (
        <svg {...BASE} className={className}>
          <path d="M4.5 4h15l-1.5 13.5L12 20l-6-2.5L4.5 4Z" />
          <path d="m8.5 9.5 3.5-2 3.5 2M8.5 13.5l3.5 2 3.5-2" />
        </svg>
      );
    case "CSS3":
      // Hoplite shield with classical meander wave
      return (
        <svg {...BASE} className={className}>
          <path d="M4.5 4h15l-1.5 13.5L12 20l-6-2.5L4.5 4Z" />
          <path d="M8.5 8.5h7l-1 4h-5l.6 2.5 1.9.8 2-.8" />
        </svg>
      );

    // --- Frontend ---
    case "Next.js":
      // Olympus delta peak inside medallion
      return (
        <svg {...BASE} className={className}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.5 16V8.5l8 9.2" />
          <path d="M15.5 8.5v4.5" />
        </svg>
      );
    case "React 19":
      // Celestial armillary spheres
      return (
        <svg {...BASE} className={className}>
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Tailwind CSS":
      // Aegean sea wind gusts
      return (
        <svg {...BASE} className={className}>
          <path d="M3.5 10c1.5-2.8 4-3.5 6.5-2 1.8 1.1 3.3 2.8 5.8 2.4 1.8-.3 3.2-1.3 4.2-2.9" />
          <path d="M4 16c1.5-2.8 4-3.5 6.5-2 1.8 1.1 3.3 2.8 5.8 2.4 1.8-.3 3.2-1.3 4.2-2.9" />
        </svg>
      );
    case "Blazor":
      // Olympic torch flame
      return (
        <svg {...BASE} className={className}>
          <path d="M12.5 3.5c2.8 2.8 5 5.6 5 9a5.5 5.5 0 1 1-11 0c0-2.4 1.2-4.6 3-6.2-.2 1.6.5 2.7 1.7 3 .2-2.3.7-4.2 1.3-5.8Z" />
          <path d="M9 20.5h6" />
        </svg>
      );
    case "Three.js":
      // Platonic solid prism
      return (
        <svg {...BASE} className={className}>
          <path d="M12 3.5 20 8v8l-8 4.5L4 16V8l8-4.5Z" />
          <path d="M12 3.5v17M4 8l8 4.5 8-4.5" />
        </svg>
      );
    case "Vite":
      // Zeus thunderbolt
      return (
        <svg {...BASE} className={className}>
          <path d="M13.5 3 5.5 13.5h5.5L10.5 21l8-10.5H13L13.5 3Z" />
        </svg>
      );
    case "GSAP":
      // Winged Hermes motion arc
      return (
        <svg {...BASE} className={className}>
          <path d="M4 17c2.5-6.5 7-10 15.5-10" />
          <path d="m15.5 4 4 3-3.5 3.5" />
          <path d="M7 19c2-2.5 5-4 10-4" />
        </svg>
      );

    // --- Backend ---
    case ".NET 10":
      // Classical tri-arch aqueduct
      return (
        <svg {...BASE} className={className}>
          <path d="M3 6h18" />
          <path d="M4 19V10a3 3 0 0 1 6 0v9" />
          <path d="M14 19V10a3 3 0 0 1 6 0v9" />
          <path d="M2.5 19h19" />
        </svg>
      );
    case "Django":
      // Wax-sealed manuscript scroll
      return (
        <svg {...BASE} className={className}>
          <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
          <path d="M9 9h6M9 13h6M9 17h3.5" />
        </svg>
      );
    case "Node.js":
      // Bronze hexagonal plinth
      return (
        <svg {...BASE} className={className}>
          <path d="M12 3 19.5 7.5v9L12 21l-7.5-4.5v-9L12 3Z" />
          <path d="M9.5 15V9.5l5 5.5V9.5" />
        </svg>
      );
    case "Fastify":
      // Winged bronze arrow
      return (
        <svg {...BASE} className={className}>
          <path d="M4 12h15" />
          <path d="m13.5 6.5 6 5.5-6 5.5" />
          <path d="M4 8.5h5M4 15.5h5" />
        </svg>
      );
    case "EF Core":
      // Interlocked bronze rings
      return (
        <svg {...BASE} className={className}>
          <circle cx="9.2" cy="12" r="4.8" />
          <circle cx="14.8" cy="12" r="4.8" />
        </svg>
      );
    case "PostgreSQL (Neon)":
    case "Neon PostgreSQL":
      // Monumental Ionic column vault
      return (
        <svg {...BASE} className={className}>
          <path d="M5 5.5a2 2 0 1 1 2 2h10a2 2 0 1 1 2-2" />
          <path d="M8 7.5v11M12 7.5v11M16 7.5v11" />
          <path d="M5.5 18.5h13" />
          <path d="M4 21h16" />
        </svg>
      );
    case "SQLite":
      // Classical scribe quill feather
      return (
        <svg {...BASE} className={className}>
          <path d="M19.5 4.5c-5 0-9.5 3.5-11.5 9.5l-3.5 5.5 5.5-3.5c6-2 9.5-6.5 9.5-11.5Z" />
          <path d="M8 14 14 8" />
        </svg>
      );

    // --- AI ---
    case "Claude":
      // Delphic 8-ray golden starburst
      return (
        <svg {...BASE} className={className}>
          <path d="M12 3v18M3 12h18M5.8 5.8l12.4 12.4M18.2 5.8 5.8 18.2" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Google Antigravity":
      // Ascending delta apex with orbital ring
      return (
        <svg {...BASE} className={className}>
          <path d="M12 4 5.5 18.5h3.5l3-6.5 3 6.5h3.5L12 4Z" />
          <ellipse cx="12" cy="14" rx="8.5" ry="2.6" strokeDasharray="3 2" />
        </svg>
      );
    case "Jupyter":
      // Classical ringed celestial sphere
      return (
        <svg {...BASE} className={className}>
          <circle cx="12" cy="12" r="4.2" />
          <ellipse cx="12" cy="12" rx="9.2" ry="3.2" transform="rotate(-24 12 12)" />
        </svg>
      );
    case "Gemini API":
      // Four-point Hellenic star
      return (
        <svg {...BASE} className={className}>
          <path d="M12 3c1.2 4.8 4.2 7.8 9 9-4.8 1.2-7.8 4.2-9 9-1.2-4.8-4.2-7.8-9-9 4.8-1.2 7.8-4.2 9-9Z" />
        </svg>
      );
    case "SarAI / RAG":
      // Athenian scholar lens over scroll
      return (
        <svg {...BASE} className={className}>
          <circle cx="10.5" cy="10.5" r="5.5" />
          <path d="m14.8 14.8 4.7 4.7" />
          <path d="M8.5 10.5h4M10.5 8.5v4" />
        </svg>
      );

    // --- Tools ---
    case "Git & GitHub":
      // Branching olive laurel
      return (
        <svg {...BASE} className={className}>
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M7 8.2v7.6M17 11.2c0 3-3 4.8-7.8 4.8" />
        </svg>
      );
    case "Android Studio":
      // Bronze automaton visor
      return (
        <svg {...BASE} className={className}>
          <path d="M6 13a6 6 0 0 1 12 0v5H6v-5Z" />
          <path d="m8.5 7.8-1.5-2.8M15.5 7.8 17 5" />
          <circle cx="9.8" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Cloudflare Workers":
      // Olympus storm cloud & lightning bolt
      return (
        <svg {...BASE} className={className}>
          <path d="M6.5 16.5H18a3.5 3.5 0 0 0 .5-6.95A5.2 5.2 0 0 0 8.2 8.2 4 4 0 0 0 6.5 16.5Z" />
          <path d="m12.5 11.5-2 4h3l-1.5 4" />
        </svg>
      );
    case "Render":
      // Stepped classical ziggurat plinth
      return (
        <svg {...BASE} className={className}>
          <path d="M4 19h16M6 15h12M8.5 11h7M11 7h2" />
          <path d="M5 19v-4h14v4M7 15v-4h10v4M9.5 11V7h5v4" />
        </svg>
      );
    case "Docker":
      // Greek trireme cargo vessel
      return (
        <svg {...BASE} className={className}>
          <path d="M3.5 14h17l-2.2 4.5H5.7L3.5 14Z" />
          <path d="M7.5 14v-3.5h3.5V14M13 14v-3.5h3.5V14M10.2 10.5V7h3.6v3.5" />
        </svg>
      );
    case "Raylib":
      // Framed classical stone relief square (echoing Raylib's iconic square mark)
      return (
        <svg {...BASE} className={className}>
          <rect x="3.5" y="3.5" width="17" height="17" />
          <rect x="6.5" y="6.5" width="11" height="11" strokeWidth="1.2" />
          <path d="M10.5 15V9.5h2.6a1.6 1.6 0 0 1 0 3.2h-2.6M12.6 12.7 14.5 15" />
        </svg>
      );
    case "Vitest":
      // Laurel-crowned bronze verification shield
      return (
        <svg {...BASE} className={className}>
          <path d="M12 3.5 19 6.5v5.2c0 4.2-2.9 7.5-7 8.8-4.1-1.3-7-4.6-7-8.8V6.5l7-3Z" />
          <path d="m9 12 2.2 2.2 4-4.2" />
        </svg>
      );
    default:
      // Classical diamond seal fallback
      return (
        <svg {...BASE} className={className}>
          <path d="M12 4.5 19.5 12 12 19.5 4.5 12 12 4.5Z" />
        </svg>
      );
  }
}
