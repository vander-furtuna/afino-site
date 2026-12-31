import type { Metadata } from "next";

import { EqualizerProvider } from "@/features/equalizer-demo/components/equalizer-provider.component";
import { Capabilities } from "@/features/landing/components/capabilities.component";
import { FaqSection } from "@/features/landing/components/faq-section.component";
import { FinalDownload } from "@/features/landing/components/final-download.component";
import { Hero } from "@/features/landing/components/hero.component";
import { InstallNotes } from "@/features/landing/components/install-notes.component";
import { ModesShowcase } from "@/features/landing/components/modes-showcase.component";
import { SiteFooter } from "@/features/landing/components/site-footer.component";
import { SiteHeader } from "@/features/landing/components/site-header.component";
import { StructuredData } from "@/features/landing/components/structured-data.component";
import { ScrollReveal } from "@/shared/components/motion/scroll-reveal.component";

// Só a página inicial declara o endereço oficial: na raiz, a página de erro herdaria o mesmo.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function LandingPage() {
  return (
    <EqualizerProvider>
      <StructuredData />
      <a href="#conteudo" className="focus-ring bg-card rounded-control sr-only fixed top-2 left-2 z-30 px-4 py-2 focus:not-sr-only focus:fixed focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <Hero />
        <ModesShowcase />
        <Capabilities />
        <InstallNotes />
        <FaqSection />
        <FinalDownload />
      </main>
      <SiteFooter />
      <ScrollReveal />
    </EqualizerProvider>
  );
}
