import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Play, 
  Youtube, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpRight, 
  Sparkles,
  X,
  ExternalLink
} from 'lucide-react';
import { EPISODES, Episode, PODBEST_LINKS } from '../data/podcastData';

export const EpisodesSection: React.FC = () => {
  const [activeModalEpisode, setActiveModalEpisode] = useState<Episode | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="episodios" className="relative py-14 sm:py-20 md:py-24 bg-[#030712] overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-cyan-950/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-3 sm:mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Episódios Reais no YouTube</span>
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight">
              Episódios do{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300">
                PodBest
              </span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-slate-300 mt-2 max-w-xl leading-relaxed">
              Temporada completa em ordem cronológica (do mais antigo ao mais recente), com episódios inéditos e grandes líderes da saúde. Assista diretamente no YouTube ou confira a prévia aqui.
            </p>
          </div>

          {/* Carousel Navigation Controls - Touch Friendly & Close to Content */}
          <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 md:pt-0">
            <span className="text-[11px] font-semibold text-slate-400 md:hidden flex items-center gap-1">
              Deslize para ver mais →
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800 active:scale-95 transition-all shadow-md flex items-center justify-center cursor-pointer"
                aria-label="Voltar no carrossel de episódios"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800 active:scale-95 transition-all shadow-md flex items-center justify-center cursor-pointer"
                aria-label="Avançar no carrossel de episódios"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel with touch support */}
        <div
          ref={carouselRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-1 scroll-smooth snap-x snap-mandatory scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {EPISODES.map((episode) => (
            <motion.div
              key={episode.id}
              className={`w-[84vw] max-w-[340px] sm:w-[350px] md:w-[380px] shrink-0 snap-start rounded-2xl sm:rounded-3xl bg-slate-900/85 border ${
                episode.isLatest ? 'border-cyan-500/50 shadow-cyan-950/40 ring-1 ring-cyan-500/20' : 'border-slate-800'
              } hover:border-cyan-400/60 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-950/30 flex flex-col overflow-hidden group`}
            >
              {/* Thumbnail Container 16:9 with object-cover */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <img
                  src={episode.thumbnail}
                  alt={`Miniatura do ${episode.number} - ${episode.title}`}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                  onError={(e) => {
                    e.currentTarget.src = episode.fallbackThumbnail;
                  }}
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Top badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950/90 backdrop-blur-md border border-cyan-500/40 font-mono text-xs font-black text-cyan-300 shadow">
                      {episode.number}
                    </span>
                    {episode.isLatest && (
                      <span className="px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-bold text-[10px] tracking-wide uppercase shadow">
                        Novo
                      </span>
                    )}
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-950/90 backdrop-blur-md border border-white/10 text-[10px] font-bold text-slate-300 truncate max-w-[150px] shadow">
                    {episode.category}
                  </span>
                </div>

                {/* Centered Proportional Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <button
                    type="button"
                    onClick={() => setActiveModalEpisode(episode)}
                    className="pointer-events-auto flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-600/95 hover:bg-red-600 text-white shadow-xl shadow-red-600/60 transform group-hover:scale-110 active:scale-95 transition-all border border-white/50 cursor-pointer"
                    aria-label={`Reproduzir ${episode.title}`}
                  >
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white ml-0.5" />
                  </button>
                </div>
              </div>

              {/* Episode Content - Uncompromised Text Readability */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  {/* Confirmed Guest Tag if exists */}
                  {episode.confirmedGuest ? (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-950/70 border border-cyan-500/30 text-xs text-cyan-300 font-semibold mb-2.5">
                      <span>Convidado: <strong>{episode.confirmedGuest}</strong></span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-xs text-slate-300 font-medium mb-2.5">
                      <span>Tema: {episode.category}</span>
                    </div>
                  )}

                  {/* Title without harsh truncation: gives full understanding of topic */}
                  <h3 className="font-heading font-bold text-sm sm:text-base text-white line-clamp-3 min-h-[3.8rem] group-hover:text-cyan-300 transition-colors leading-snug">
                    {episode.title}
                  </h3>
                </div>

                {/* Actions Bar - Prominent YouTube CTA */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2">
                  {/* Primary YouTube Button - Bold, highlighted */}
                  <a
                    href={episode.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all shadow-md shadow-red-600/25 active:scale-95 cursor-pointer"
                    title={`Assistir ${episode.title} no YouTube`}
                  >
                    <Youtube className="w-4 h-4 shrink-0 fill-white" />
                    <span className="whitespace-nowrap">Ver no YouTube</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-80" />
                  </a>

                  {/* Secondary Modal Preview Button */}
                  <button
                    type="button"
                    onClick={() => setActiveModalEpisode(episode)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold transition-all border border-slate-700/80 active:scale-95 cursor-pointer"
                    title="Assistir prévia no site"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-400 shrink-0 fill-cyan-400" />
                    <span className="whitespace-nowrap">No site</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All on YouTube Banner */}
        <div className="mt-6 text-center">
          <a
            href={PODBEST_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 hover:border-red-500/40 text-xs font-bold transition-all shadow-lg"
          >
            <Youtube className="w-4 h-4 text-red-500" />
            <span>Ver todos os episódios no canal oficial @Podbest_oficiall</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Embedded Video Modal on demand */}
      {activeModalEpisode && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalEpisode(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#070e22] rounded-2xl sm:rounded-3xl overflow-hidden border border-cyan-500/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header / Close button */}
            <div className="p-4 sm:p-5 bg-slate-950 flex items-center justify-between border-b border-slate-800 gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-md border border-cyan-500/30 shrink-0">
                  {activeModalEpisode.number}
                </span>
                <span className="text-xs sm:text-sm text-slate-200 font-semibold truncate">
                  {activeModalEpisode.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalEpisode(null)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center p-2 rounded-xl bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer border border-slate-800"
                aria-label="Fechar player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Responsive Iframe 16:9 without autoplay */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`${activeModalEpisode.embedUrl}?rel=0&modestbranding=1`}
                title={activeModalEpisode.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Footer with direct YouTube button */}
            <div className="p-4 sm:p-5 bg-slate-950 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-800">
              <span className="text-xs text-slate-400">
                {activeModalEpisode.confirmedGuest ? `Convidado: ${activeModalEpisode.confirmedGuest}` : activeModalEpisode.category}
              </span>

              <a
                href={activeModalEpisode.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all shadow-md"
              >
                <Youtube className="w-4 h-4" />
                <span className="whitespace-nowrap">Assistir no YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
