import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, Youtube, Sparkles, ChevronDown, Radio, Mic2 } from 'lucide-react';
import { PODBEST_LINKS } from '../data/podcastData';

export const Hero: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const { scrollY } = useScroll();
  
  // Cinematic slow zoom effect on scroll
  const scale = useTransform(scrollY, [0, 800], [1, 1.12]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0.35]);
  const yText = useTransform(scrollY, [0, 600], [0, 80]);

  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] sm:min-h-screen w-full flex items-center justify-center overflow-hidden pt-20 sm:pt-28 pb-10 sm:pb-16"
    >
      {/* Background Image with Cinematic Zoom on Scroll */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 z-0 w-full h-full will-change-transform origin-center"
      >
        <img
          src={imageError ? '/podbest-estudio.png' : '/images/podbest-estudio.png'}
          onError={() => {
            if (!imageError) {
              setImageError(true);
            }
          }}
          alt="Cenário do Estúdio PodBest - Set simétrico com poltronas pretas, estantes iluminadas e letreiro ON AIR"
          className="w-full h-full object-cover object-[center_35%] sm:object-center filter brightness-95 contrast-105"
          referrerPolicy="no-referrer"
        />

        {/* Targeted Dark Navy Overlays preserving the blue & amber studio glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-[#030712]/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/85 via-transparent to-[#030712]/85 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(3,7,18,0.82)_0%,_rgba(3,7,18,0.4)_50%,_rgba(3,7,18,0.88)_100%)] pointer-events-none" />

        {/* Ambient Cyan and Violet Glow Flares */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-500/12 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[250px] bg-indigo-600/12 rounded-full blur-[120px] pointer-events-none" />
      </motion.div>

      {/* Grid texture overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Hero Foreground Content */}
      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center"
      >
        {/* Top Studio Signal Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md mb-6 shadow-lg shadow-cyan-500/10"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="text-[11px] font-black tracking-widest uppercase text-red-400">
              ESTÚDIO PODBEST
            </span>
          </div>
          <span className="text-slate-600">•</span>
          <span className="text-xs font-semibold text-cyan-300">
            Saúde, Inovação &amp; Tecnologia Médica
          </span>
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        </motion.div>

        {/* Brand Name Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white mb-4"
        >
          Pod<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">Best</span>
        </motion.h1>

        {/* Presentation Phrase / Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-semibold text-xl sm:text-2xl md:text-3xl text-slate-100 max-w-3xl mb-3 sm:mb-4 leading-snug tracking-tight"
        >
          O podcast sobre saúde, medicina, inovação e tecnologia que conecta quem transforma o setor.
        </motion.p>

        {/* Sub-description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-slate-300/90 max-w-2xl mb-8 sm:mb-10 leading-relaxed font-normal"
        >
          Debates aprofundados com médicos, pesquisadores, engenheiros clínicos e gestores hospitalares na vanguarda da ciência e tecnologia em saúde.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          {/* Main Requested CTA */}
          <a
            href="#episodios"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-heading font-bold text-sm sm:text-base transition-all duration-300 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:-translate-y-0.5 group"
          >
            <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-slate-950 group-hover:scale-110 transition-transform" />
            <span>Assistir aos episódios</span>
          </a>

          {/* Quero Participar Conversion CTA */}
          <a
            href="#parcerias"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-cyan-950/70 hover:bg-cyan-900/80 text-cyan-300 hover:text-white font-heading font-semibold text-sm sm:text-base border border-cyan-500/40 hover:border-cyan-400 transition-all duration-300 shadow-lg shadow-cyan-950/30 hover:-translate-y-0.5"
            title="Quero participar do PodBest"
          >
            <span>Quero participar do PodBest</span>
          </a>

          {/* YouTube Button */}
          <a
            href={PODBEST_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white font-heading font-semibold text-sm sm:text-base border border-slate-700/80 hover:border-red-500/40 transition-all duration-300 shadow-lg shadow-black/40 hover:-translate-y-0.5 group"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-red-600 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Youtube className="w-3.5 h-3.5 text-white" />
            </div>
            <span>Canal no YouTube</span>
          </a>
        </motion.div>

        {/* Clear invitation for healthcare innovators & professionals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-4 sm:mt-5 text-center"
        >
          <p className="text-xs sm:text-sm text-slate-400">
            É <strong>médico, pesquisador, engenheiro clínico ou gestor hospitalar</strong>?{' '}
            <a
              href="#parcerias"
              className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4 font-semibold transition-colors"
            >
              Proponha sua participação no estúdio →
            </a>
          </p>
        </motion.div>

        {/* Studio Highlights Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-14 pt-8 border-t border-slate-800/80 w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-4 text-left"
        >
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
            <div className="p-2 rounded-lg bg-cyan-950/60 text-cyan-400 border border-cyan-800/40">
              <Mic2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Diálogos Aprofundados</p>
              <p className="text-[11px] text-slate-400">Conteúdo sem viés comercial</p>
            </div>
          </div>

          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
            <div className="p-2 rounded-lg bg-blue-950/60 text-blue-400 border border-blue-800/40">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Estúdio Especializado</p>
              <p className="text-[11px] text-slate-400">Acústica &amp; Captação 4K</p>
            </div>
          </div>

          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm">
            <div className="p-2 rounded-lg bg-indigo-950/60 text-indigo-400 border border-indigo-800/40">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Liderança em Saúde</p>
              <p className="text-[11px] text-slate-400">Inovadores e especialistas</p>
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#proposta"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mt-12 text-slate-400 hover:text-cyan-400 transition-colors p-2"
          aria-label="Rolar para a apresentação"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.a>
      </motion.div>
    </section>
  );
};
