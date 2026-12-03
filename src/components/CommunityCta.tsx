import React from 'react';
import { motion } from 'motion/react';
import { Youtube, Instagram, ArrowUpRight, Bell, Share2, Sparkles, Radio } from 'lucide-react';
import { PODBEST_LINKS } from '../data/podcastData';

export const CommunityCta: React.FC = () => {
  return (
    <section id="comunidade" className="relative py-14 sm:py-20 md:py-24 bg-[#04091a] overflow-hidden border-t border-cyan-500/10">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[350px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[550px] h-[350px] bg-pink-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Radio className="w-3.5 h-3.5" />
            <span>Canais Oficiais</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight mb-3 sm:mb-4">
            Acompanhe o{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-400 to-amber-300">
              PodBest
            </span>{' '}
            Onde Você Estiver
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
            Não perca nenhum episódio inédito, corte de destaque ou bastidores da gravação. Conecte-se aos nossos canais oficiais no YouTube e Instagram.
          </p>
        </div>

        {/* Dual Cards: YouTube & Instagram */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* YouTube Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-br from-red-950/40 via-slate-900/80 to-slate-950 border border-red-500/30 hover:border-red-400/60 transition-all duration-300 shadow-2xl shadow-red-950/30 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                  <Youtube className="w-9 h-9" />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-[11px] font-bold text-red-300">
                  <Bell className="w-3 h-3 text-red-400" />
                  <span>Inscreva-se</span>
                </div>
              </div>

              <span className="text-xs font-black tracking-widest uppercase text-red-400 block mb-1">
                Canal Oficial
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-3">
                YouTube • @Podbest_oficiall
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Assista aos episódios completos em resolução 4K, confira os debates sem cortes e acesse playlists temáticas sobre saúde e inovação médica.
              </p>

              <div className="space-y-2 mb-8">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span>Episódios completos e entrevistas na íntegra</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span>Cortes estratégicos dos principais momentos</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span>Notificações automáticas a cada novo lançamento</span>
                </div>
              </div>
            </div>

            <a
              href={PODBEST_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-heading font-bold text-sm transition-all duration-300 shadow-xl shadow-red-600/30 group-hover:-translate-y-0.5"
            >
              <Youtube className="w-5 h-5" />
              <span>Acessar Canal do YouTube</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </a>
          </motion.div>

          {/* Instagram Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 bg-gradient-to-br from-purple-950/40 via-pink-950/30 to-slate-950 border border-pink-500/30 hover:border-pink-400/60 transition-all duration-300 shadow-2xl shadow-pink-950/30 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500/20 via-pink-500/20 to-purple-500/20 border border-pink-500/40 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
                  <Instagram className="w-9 h-9" />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-950/80 border border-pink-500/40 text-[11px] font-bold text-pink-300">
                  <Share2 className="w-3 h-3 text-pink-400" />
                  <span>Siga no Instagram</span>
                </div>
              </div>

              <span className="text-xs font-black tracking-widest uppercase text-pink-400 block mb-1">
                Bastidores &amp; Novidades
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-3">
                @podbeststudios
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Acompanhe o dia a dia das gravações no estúdio, fotos inéditas dos convidados, insights rápidos e avisos em primeira mão das próximas estreias.
              </p>

              <div className="space-y-2 mb-8">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                  <span>Stories e bastidores das gravações no estúdio</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                  <span>Fotos e anúncios de novos convidados</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                  <span>Recortes verticais (Reels) com momentos marcantes</span>
                </div>
              </div>
            </div>

            <a
              href={PODBEST_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-white font-heading font-bold text-sm transition-all duration-300 shadow-xl shadow-pink-600/30 group-hover:-translate-y-0.5"
            >
              <Instagram className="w-5 h-5" />
              <span>Seguir @podbeststudios</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
