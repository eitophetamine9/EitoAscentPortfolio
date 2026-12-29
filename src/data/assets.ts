export interface AssetEntry {
  readonly webp: string;
  readonly fallback: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export interface PortfolioAssets {
  readonly heroBackdrop: AssetEntry;
  readonly sisyphusCutout: AssetEntry;
  readonly boulderSepia: AssetEntry;
  readonly portrait: AssetEntry;
  readonly projects: {
    readonly isourcekoHome: AssetEntry;
    readonly isourcekoSarai: AssetEntry;
    readonly eicubeHome: AssetEntry;
    readonly eicubeSolver: AssetEntry;
    readonly eiclashDashboard: AssetEntry;
    readonly eiclashBuilder: AssetEntry;
    readonly eincryptorHome: AssetEntry;
    readonly eincryptorSignals: AssetEntry;
  };
  readonly certificates: {
    readonly cert1: AssetEntry;
    readonly cert2: AssetEntry;
    readonly cert3: AssetEntry;
    readonly cert4: AssetEntry;
  };
}

export const PORTFOLIO_ASSETS: PortfolioAssets = {
  heroBackdrop: {
    webp: "/portfolio/sisyphus-hero.webp",
    fallback: "/portfolio/sisyphus-hero.png",
    width: 1344,
    height: 756,
    alt: "Dark sepia engraving of Sisyphus ascending a rugged Greek mountainside",
  },
  sisyphusCutout: {
    webp: "/portfolio/sisyphus-cutout.webp",
    fallback: "/portfolio/sisyphus-cutout.png",
    width: 900,
    height: 900,
    alt: "Sepia sculptural cutout of Sisyphus straining forward in ascent",
  },
  boulderSepia: {
    webp: "/portfolio/boulder-sepia.webp",
    fallback: "/portfolio/boulder-sepia.png",
    width: 900,
    height: 900,
    alt: "Weathered sepia boulder cutout with transparent background",
  },
  portrait: {
    webp: "/portfolio/portrait-v2.webp",
    fallback: "/portfolio/portrait-v2.png",
    width: 640,
    height: 640,
    alt: "Portrait of John Erick I. Santizo",
  },
  projects: {
    isourcekoHome: {
      webp: "/portfolio/projects/isourceko-home.webp",
      fallback: "/portfolio/projects/isourceko-home.png",
      width: 1600,
      height: 801,
      alt: "ISourceKo unified collegiate research engine interface in sepia mode",
    },
    isourcekoSarai: {
      webp: "/portfolio/projects/isourceko-sarai.webp",
      fallback: "/portfolio/projects/isourceko-sarai.png",
      width: 758,
      height: 896,
      alt: "ISourceKo SarAI study companion desk with APA 7th citation workflow",
    },
    eicubeHome: {
      webp: "/portfolio/projects/eicube-home.webp",
      fallback: "/portfolio/projects/eicube-home.png",
      width: 1023,
      height: 509,
      alt: "EiCube zero-login 3D speedsolving studio landing interface",
    },
    eicubeSolver: {
      webp: "/portfolio/projects/eicube-solver.webp",
      fallback: "/portfolio/projects/eicube-solver.png",
      width: 1024,
      height: 511,
      alt: "EiCube interactive 3D twisty puzzle solver and WCA timer",
    },
    eiclashDashboard: {
      webp: "/portfolio/projects/eiclash-dashboard.webp",
      fallback: "/portfolio/projects/eiclash-dashboard.png",
      width: 1024,
      height: 519,
      alt: "EiClash Clash Royale analytics and deck tracker dashboard",
    },
    eiclashBuilder: {
      webp: "/portfolio/projects/eiclash-builder.webp",
      fallback: "/portfolio/projects/eiclash-builder.png",
      width: 1024,
      height: 516,
      alt: "EiClash interactive deck builder and synergy analyzer",
    },
    eincryptorHome: {
      webp: "/portfolio/projects/eincryptor-home.webp",
      fallback: "/portfolio/projects/eincryptor-home.png",
      width: 1600,
      height: 1000,
      alt: "Eincryptor Rust/WASM ARG cipher workbench home interface",
    },
    eincryptorSignals: {
      webp: "/portfolio/projects/eincryptor-signals.webp",
      fallback: "/portfolio/projects/eincryptor-signals.png",
      width: 1600,
      height: 1000,
      alt: "Eincryptor Signal and Spectrogram Lab showing phosphor emerald STFT audio waterfall",
    },
  },
  certificates: {
    cert1: {
      webp: "/portfolio/certificates/cert1.webp",
      fallback: "/portfolio/certificates/cert1.png",
      width: 1400,
      height: 990,
      alt: "OWASP - Cybersecurity APEX 2026 certificate of participation",
    },
    cert2: {
      webp: "/portfolio/certificates/cert2.webp",
      fallback: "/portfolio/certificates/cert2.png",
      width: 1400,
      height: 1082,
      alt: "CodeChum Java Certification award certificate",
    },
    cert3: {
      webp: "/portfolio/certificates/cert3.webp",
      fallback: "/portfolio/certificates/cert3.png",
      width: 1400,
      height: 1082,
      alt: "CodeChum C Certification award certificate",
    },
    cert4: {
      webp: "/portfolio/certificates/cert4.webp",
      fallback: "/portfolio/certificates/cert4.png",
      width: 1400,
      height: 989,
      alt: "PSITE - Cebu ICT Student Congress 2026 certificate of participation",
    },
  },
};
