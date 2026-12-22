import { HeroStage } from "@/components/editorial/HeroStage";
import { IdentityDossier } from "@/components/editorial/IdentityDossier";
import { SiteFooter } from "@/components/editorial/SiteFooter";

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-[100svh] bg-obsidian text-parchment">
      <HeroStage />
      <IdentityDossier />
      <SiteFooter />
    </main>
  );
}
