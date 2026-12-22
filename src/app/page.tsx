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
import type { AscentCheckpointId } from "@/components/motion/scrollMath";
import { ISourceKoFlagship } from "@/components/projects/ISourceKoFlagship";
import { ProjectDossierDrawer } from "@/components/projects/ProjectDossierDrawer";
import { ShippedProjectsGrid } from "@/components/projects/ShippedProjectsGrid";
import { WipForgeSection } from "@/components/projects/WipForgeSection";
import type { ProjectEntry } from "@/data/projects";

function AscentViewport() {
  const { activeCheckpoint, scrollToCheckpoint } = useSmoothScroll();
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
    <div className="min-h-[100svh] bg-obsidian text-parchment">
      <ReducedMotionIndex
        activeCheckpoint={activeCheckpoint}
        onSelectCheckpoint={(id) => scrollToCheckpoint(id)}
      />

      <SisyphusMobileTrack />

      <div className="lg:grid lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[390px_minmax(0,1fr)]">
        <SisyphusDesktopSlope />

        <main id="main-content" className="min-w-0">
          <HeroStage onJumpToSection={handleJump} />
          <ISourceKoFlagship onInspectDossier={handleInspectDossier} />
          <ShippedProjectsGrid onInspectDossier={handleInspectDossier} />
          <WipForgeSection />
          <CertificatesCheckpoint />
          <IdentityDossier />
          <SiteFooter onReturnToBase={() => scrollToCheckpoint("ascent-hero")} />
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
