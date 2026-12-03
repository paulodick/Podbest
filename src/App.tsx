import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { HostSection } from './components/HostSection';
import { FeaturedVideo } from './components/FeaturedVideo';
import { EpisodesSection } from './components/EpisodesSection';
import { StudioSection } from './components/StudioSection';
import { PartnershipSection } from './components/PartnershipSection';
import { CommunityCta } from './components/CommunityCta';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#030712] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {/* 1. Hero em tela cheia com foto real do estúdio vazio */}
        <Hero />

        {/* 2. Seção institucional do PodBest com foto real dos dois participantes gravando */}
        <AboutSection />

        {/* 2.1 Quem apresenta o PodBest e link para a Best Medical */}
        <HostSection />

        {/* 3. Vídeo de apresentação e episódio em destaque */}
        <FeaturedVideo />

        {/* 4. Carrossel de episódios com miniaturas reais do YouTube */}
        <EpisodesSection />

        {/* 5. Bastidores e estrutura técnica do estúdio */}
        <StudioSection />

        {/* 6. Seção de parcerias com formulário e foto do celular gravando */}
        <PartnershipSection />

        {/* 7. Chamada oficial para YouTube e Instagram */}
        <CommunityCta />
      </main>

      {/* 8. Rodapé com contato e links clicáveis */}
      <Footer />
    </div>
  );
}
