"use client";

import { HeroStage } from "@/components/editorial/HeroStage";
import { IdentityDossier } from "@/components/editorial/IdentityDossier";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { SisyphusDesktopSlope } from "@/components/motion/SisyphusDesktopSlope";
import { SisyphusMobileTrack } from "@/components/motion/SisyphusMobileTrack";
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from "@/components/motion/SmoothScrollProvider";
import type { AscentCheckpointId } from "@/components/motion/scrollMath";

function AscentViewport() {
  const { scrollToCheckpoint } = useSmoothScroll();

  const handleJump = (id: string) => {
    scrollToCheckpoint(id as AscentCheckpointId);
  };

  return (
    <div className="min-h-[100svh] bg-obsidian text-parchment">
      <SisyphusMobileTrack />

      <div className="lg:grid lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[390px_minmax(0,1fr)]">
        <SisyphusDesktopSlope />

        <main id="main-content" className="min-w-0">
          <HeroStage onJumpToSection={handleJump} />
          <IdentityDossier />
          <SiteFooter onReturnToBase={() => scrollToCheckpoint("ascent-hero")} />
        </main>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <AscentViewport />
    </SmoothScrollProvider>
  );
}
