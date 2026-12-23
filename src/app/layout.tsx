import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EitoAscentPortfolio | John Erick I. Santizo",
  description:
    "Sisyphus-themed developer portfolio of John Erick I. Santizo (@eitophetamine9) — 3rd-year BSCS student at CIT-U focused on cybersecurity, full-stack engineering, and indie game creation.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "EitoAscentPortfolio | John Erick I. Santizo",
    description:
      "Magnum Opus ISourceKo research engine dossier, shipped engineering works, and certificates of participation.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#14100D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-obsidian text-parchment antialiased selection:bg-bronze/30 selection:text-parchment-light">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:min-h-11 focus:inline-flex focus:items-center focus:px-4 focus:py-2 focus:bg-parchment focus:text-obsidian focus:font-mono focus:text-xs focus:tracking-widest focus:uppercase"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
