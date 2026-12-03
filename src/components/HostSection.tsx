import React from 'react';
import { motion } from 'motion/react';
import { UserRound, ArrowUpRight } from 'lucide-react';
import { bestMedicalUrl } from '../data/podcastData';

export const HostSection: React.FC = () => {
  return (
    <section id="apresentador" className="relative py-12 sm:py-16 bg-[#030712] overflow-hidden border-t border-cyan-500/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch"
        >
          {/* Quem apresenta */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-900/60 border border-slate-800/80">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4">
              <UserRound className="w-3.5 h-3.5" />
              <span>Quem apresenta</span>
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight mb-4">
              Paulo Dick
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">
              Trabalha com diagnóstico por imagem desde 2009. São mais de 17 anos de experiência em manutenção de
              equipamentos de ressonância, tomografia, angiografia, raio-X e mamografia. Fundou a Best Medical e criou
              o PodBest para conversar com profissionais que fazem a saúde funcionar e registrar o que eles sabem.
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              O PodBest é um projeto da Best Medical. Os episódios não são publicidade: são conversas.
            </p>
          </div>

          {/* Link para a Best Medical */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-cyan-950/40 to-slate-900/60 border border-cyan-500/30 flex flex-col justify-center">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
              O PodBest é produzido pela Best Medical, empresa de manutenção de equipamentos de diagnóstico por imagem.
              Conheça o trabalho da empresa.
            </p>

            <a
              href={bestMedicalUrl('quem-apresenta')}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-heading font-bold text-sm transition-all shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 self-start cursor-pointer"
            >
              <span>Conheça a Best Medical</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
