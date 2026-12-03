import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Youtube, Sparkles, ArrowUpRight, CheckCircle2, X, Radio } from 'lucide-react';
import { PODBEST_LINKS, EPISODES } from '../data/podcastData';

export const FeaturedVideo: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgError, setImgError] = useState(false);
  
  // O novo episódio lançado hoje em destaque principal
  const featuredEpisode = EPISODES.find((e) => e.isLatest) || EPISODES[EPISODES.length - 1];

  return (
    <section id="apresentacao" className="relative py-14 sm:py-20 md:py-24 bg-[#04091a] overflow-hidden border-y border-cyan-500/10">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[250px] bg-indigo-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Novo Episódio • Lançamento</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight mb-3 sm:mb-4">
            Assista ao{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
              PodBest
            </span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Acompanhe o novo episódio com <strong>Phillip Dmitruk</strong>: física médica, proteção radiológica e como a inteligência artificial está transformando a radiologia.
          </p>
        </div>

        {/* Responsive Video Card - 100% width, balanced, no cutoff */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900/90 border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 flex flex-col"
        >
          {/* 16:9 Video Player / Thumbnail Area */}
          <div className="relative w-full aspect-video bg-black overflow-hidden">
            {isPlaying ? (
              /* Embedded YouTube Player on demand */
              <div className="relative w-full h-full">
                <iframe
                  src={`${featuredEpisode.embedUrl}?autoplay=1&rel=0&modestbranding=1`}
                  title={featuredEpisode.title}
                  className="w-full h-full border-0 block"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                {/* Close Player button */}
                <button
                  type="button"
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 p-2.5 rounded-full bg-slate-950/90 hover:bg-slate-900 text-white border border-white/20 transition-colors shadow-lg cursor-pointer"
                  aria-label="Fechar player e voltar à capa"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="relative w-full h-full group/thumb">
                {/* 1. Backdrop Image - Positioned absolutely to fill the 16:9 box without breaking flex flow */}
                <img
                  src={imgError ? featuredEpisode.fallbackThumbnail : featuredEpisode.thumbnail}
                  onError={() => setImgError(true)}
                  alt={featuredEpisode.title}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover/thumb:scale-105 transition-transform duration-700 filter brightness-95"
                  referrerPolicy="no-referrer"
                />

                {/* 2. Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-black/40 pointer-events-none" />

                {/* 3. Badge Top Left */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 flex items-center gap-2 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-[11px] font-bold text-cyan-300">
                    <Radio className="w-3 h-3 text-red-500 animate-pulse" />
                    <span>EPISÓDIO {featuredEpisode.number}</span>
                  </span>
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold text-slate-300 border border-white/10">
                    4K Ultra HD
                  </span>
                </div>

                {/* 4. Central Play Button - Dedicated absolute centering layer, immune to clipping */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4 pointer-events-none">
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={`Reproduzir ${featuredEpisode.title}`}
                    className="pointer-events-auto flex flex-col items-center justify-center gap-2.5 cursor-pointer group/play transition-transform active:scale-95"
                  >
                    <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 text-white shadow-2xl shadow-red-600/60 group-hover/play:scale-110 group-hover/play:bg-red-500 transition-all duration-300 border-2 border-white/50">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-0.5" />
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-white/20 text-xs font-bold text-white shadow-lg">
                      Assistir no site
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Structured Content Area Below Video - Ample room, zero overlaps, zero truncation */}
          <div className="p-5 sm:p-7 md:p-8 bg-slate-950 flex flex-col gap-5">
            {/* Tags and Metadata */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-xs font-bold text-cyan-300">
                {featuredEpisode.category}
              </span>
              {featuredEpisode.confirmedGuest && (
                <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300">
                  Convidado: <strong className="text-white font-semibold">{featuredEpisode.confirmedGuest}</strong>
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="font-heading font-extrabold text-lg sm:text-xl md:text-2xl text-white leading-snug">
              {featuredEpisode.title}
            </h3>

            {/* Action Buttons Bar */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Primary YouTube Button with full visible text */}
              <a
                href={featuredEpisode.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-heading font-bold text-sm transition-all duration-200 shadow-lg shadow-red-600/25 hover:-translate-y-0.5 cursor-pointer"
                title="Assistir episódio no YouTube"
              >
                <Youtube className="w-5 h-5 shrink-0" />
                <span className="whitespace-nowrap">Assistir episódio no YouTube</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 opacity-80" />
              </a>

              {/* Secondary Embed Trigger Button */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 hover:text-white border border-cyan-500/30 text-sm font-semibold transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 shrink-0 fill-cyan-400" />
                  <span>Reproduzir no site</span>
                </button>
              )}

              {/* Channel Link */}
              <a
                href={PODBEST_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-transparent hover:bg-slate-900/60 text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors"
              >
                <span>Canal @Podbest_oficiall</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Video Key Takeaways */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
            <span className="text-xs sm:text-sm text-slate-300">Vídeos oficiais hospedados no YouTube</span>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
            <span className="text-xs sm:text-sm text-slate-300">Player embutido responsivo com proporção 16:9</span>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80">
            <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
            <span className="text-xs sm:text-sm text-slate-300">Acesso direto ao canal oficial @Podbest_oficiall</span>
          </div>
        </div>
      </div>
    </section>
  );
};
