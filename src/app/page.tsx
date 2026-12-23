"use client";

import { useState } from "react";
import { ReducedMotionIndex } from "@/components/a11y/ReducedMotionIndex";
import { CertificatesCheckpoint } from "@/components/certificates/CertificatesCheckpoint";
import { HeroStage } from "@/components/editorial/HeroStage";
import { IdentityDossier } from "@/components/editorial/IdentityDossier";
import { SiteFooter } from "@/components/editorial/SiteFooter";
import { SisyphusDesktopSlope } from "@/components/motion/SisyphusDesktopSlope";
import { SisyphusMobileTrack } from "@/components/motion/SisyphusMobileTrack";
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from "@/components/motion/SmoothScrollProvider";
import { SummitCrestSentinel } from "@/components/motion/SummitCrestSentinel";
import type { AscentCheckpointId } from "@/components/motion/scrollMath";
import { ISourceKoFlagship } from "@/components/projects/ISourceKoFlagship";
import { ProjectDossierDrawer } from "@/components/projects/ProjectDossierDrawer";
import { ShippedProjectsGrid } from "@/components/projects/ShippedProjectsGrid";
import { WipForgeSection } from "@/components/projects/WipForgeSection";
import type { ProjectEntry } from "@/data/projects";

function RidgeVistaMarker({
  plate,
  elevation,
  title,
}: {
  plate: string;
  elevation: string;
  title: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:flex mx-auto max-w-7xl items-center justify-between px-12 py-24"
    >
      <div className="inline-flex items-center gap-3 border border-[var(--sepia-rule-strong)] bg-obsidian/75 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-bronze-bright backdrop-blur-[2px]">
        <span>{plate}</span>
        <span className="text-sand/50">·</span>
        <span className="text-parchment">{title}</span>
      </div>
      <span className="border border-[var(--sepia-rule)] bg-obsidian/75 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-sand backdrop-blur-[2px]">
        ELEVATION {elevation}
      </span>
    </div>
  );
}

function AscentViewport() {
  const { activeCheckpoint, scrollToCheckpoint, triggerEternalReturn } = useSmoothScroll();
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);
  const [initialScreenshotId, setInitialScreenshotId] = useState<string | undefined>(
    undefined,
  );

  const handleJump = (id: string) => {
    scrollToCheckpoint(id as AscentCheckpointId);
  };

  const handleInspectDossier = (project: ProjectEntry, screenshotId?: string) => {
    setActiveProject(project);
    setInitialScreenshotId(screenshotId);
  };

  return (
    <div className="relative min-h-[100svh] bg-obsidian text-parchment">
      <SisyphusDesktopSlope />

      <div className="relative z-10">
        <ReducedMotionIndex
          activeCheckpoint={activeCheckpoint}
          onSelectCheckpoint={(id) => scrollToCheckpoint(id)}
        />

        <SisyphusMobileTrack />

        <main id="main-content" className="min-w-0">
          <HeroStage onJumpToSection={handleJump} />

          <RidgeVistaMarker
            plate="SCROLL II"
            elevation="180M"
            title="Overview & Technical Arsenal"
          />
          <IdentityDossier />

          <RidgeVistaMarker
            plate="SCROLL III"
            elevation="420M"
            title="Magnum Opus · Research Dossier"
          />
          <ISourceKoFlagship onInspectDossier={handleInspectDossier} />

          <RidgeVistaMarker
            plate="SCROLL IV"
            elevation="640M"
            title="Shipped Engineering Systems"
          />
          <ShippedProjectsGrid onInspectDossier={handleInspectDossier} />

          <RidgeVistaMarker
            plate="SCROLL V"
            elevation="820M"
            title="Active Forge · W.I.P"
          />
          <WipForgeSection />

          <RidgeVistaMarker
            plate="SCROLL VI"
            elevation="1000M"
            title="Certificates of Participation"
          />
          <CertificatesCheckpoint />

          <SiteFooter onReturnToBase={triggerEternalReturn} />
          <SummitCrestSentinel />
        </main>
      </div>

      <ProjectDossierDrawer
        project={activeProject}
        initialScreenshotId={initialScreenshotId}
        onClose={() => setActiveProject(null)}
      />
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
