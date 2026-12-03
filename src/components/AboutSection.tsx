import React from 'react';
import { motion } from 'motion/react';
import { Activity, Cpu, Dna, Users, ShieldCheck, HeartHandshake, Compass, Radio, CheckCircle2, ArrowRight } from 'lucide-react';
import { PODBEST_PILLARS } from '../data/podcastData';

export const AboutSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dna':
        return <Dna className="w-6 h-6 text-cyan-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-blue-400" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-indigo-400" />;
      case 'Users':
      default:
        return <Users className="w-6 h-6 text-cyan-300" />;
    }
  };

  return (
    <section id="proposta" className="relative py-14 sm:py-20 md:py-24 bg-[#030712] overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-950/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-indigo-950/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Institutional Side-by-Side Composition with Real Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
          {/* Left Column: Institutional Text */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4 self-start shadow-sm">
              <Compass className="w-3.5 h-3.5" />
              <span>O Projeto PodBest</span>
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight mb-4 sm:mb-6 leading-tight">
              Um espaço independente para quem constrói o{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                futuro da saúde
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-4 sm:mb-6">
              O <strong>PodBest</strong> é um podcast sobre <strong>saúde, medicina, inovação e tecnologia</strong>,
              criado para aproximar os avanços da ciência e dos dispositivos médicos de quem vivencia os desafios do setor.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6 sm:mb-8">
              Médicos, gestores, pesquisadores e engenheiros têm voz para debater ciência aplicada, gestão hospitalar e o impacto real de cada transformação — com gravação cinematográfica e diálogo autêntico.
            </p>

            {/* Institutional highlights */}
            <div className="space-y-3 pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Conversas profundas com especialistas e pioneiros do setor</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Abordagem técnica, ética e focada em resultados clínicos</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Captação multicâmera e produção com rigor de estúdio</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Real Photo of the Two Men in Recording with Cameras & Softboxes */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-cyan-500/30 shadow-2xl shadow-cyan-950/40 group">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
                <img
                  src="/images/podbest-gravacao-estudio.png"
                  alt="Gravação ao vivo do podcast PodBest no estúdio com os participantes e equipamentos"
                  className="w-full h-full object-cover object-[center_30%] sm:object-[center_35%] group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  onError={(e) => {
                    if (e.currentTarget.src.includes('podbest-gravacao-estudio.png')) {
                      e.currentTarget.src = '/podbest-gravacao-estudio.png';
                    } else if (e.currentTarget.src.includes('/podbest-gravacao-estudio.png')) {
                      e.currentTarget.src = '/images/podbest-gravacao.png';
                    }
                  }}
                  referrerPolicy="no-referrer"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                {/* Badge Top Left */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-[11px] font-bold text-cyan-300">
                    <Radio className="w-3 h-3 text-red-500 animate-pulse" />
                    <span>Gravação em Estúdios</span>
                  </span>
                </div>

                {/* Bottom caption bar */}
                <div className="absolute bottom-4 left-4 right-4 z-10 p-3 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10">
                  <p className="text-xs font-semibold text-white">
                    Diálogo Autêntico no Estúdio PodBest
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Estrutura com câmeras dedicadas, iluminação difusa softbox e sinalização ON AIR
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Editorial Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-950/20 group"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
            </div>
            <h3 className="font-heading font-bold text-lg sm:text-xl text-white mb-2 sm:mb-3">Conteúdo de Alto Nível</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Sem jargões vazios ou apresentações comerciais. O PodBest prioriza profundidade técnica, evidências práticas e conversas francas sobre os desafios da medicina atual.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-950/20 group"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
            </div>
            <h3 className="font-heading font-bold text-lg sm:text-xl text-white mb-2 sm:mb-3">Fronteira Tecnológica</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Manufatura aditiva 3D, engenharia clínica, inteligência artificial hospitalar e inovação em equipamentos abordadas por quem opera no setor.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-950/20 group"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />
            </div>
            <h3 className="font-heading font-bold text-lg sm:text-xl text-white mb-2 sm:mb-3">Foco no Indivíduo</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Acreditamos que a tecnologia só atinge sua plenitude quando melhora a vida dos pacientes e ampara a dedicação dos profissionais da saúde.
            </p>
          </motion.div>
        </div>

        {/* Thematic Pillars Grid */}
        <div className="mt-8">
          <div className="text-center mb-10">
            <h3 className="font-heading font-bold text-2xl text-white tracking-tight">
              Os Pilares Temáticos do PodBest
            </h3>
            <p className="text-sm text-slate-400 mt-2">
              As vertentes que guiam a curadoria de cada conversa no estúdio
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PODBEST_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 rounded-2xl bg-gradient-to-b ${pillar.gradient} bg-slate-950/70 border ${pillar.borderColor} hover:-translate-y-1 transition-transform duration-300`}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center mb-4">
                  {getIcon(pillar.icon)}
                </div>
                <h4 className="font-heading font-bold text-base text-white mb-2">
                  {pillar.title}
                </h4>
                <p className="text-xs text-slate-300/80 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Invitation Banner for Healthcare Specialists */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-10 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-slate-900/90 via-cyan-950/40 to-slate-900/90 border border-cyan-500/30 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
          >
            <div className="max-w-2xl">
              <span className="text-[11px] font-black tracking-widest uppercase text-cyan-400 block mb-1">
                Convite aos Especialistas
              </span>
              <h4 className="font-heading font-bold text-lg sm:text-xl text-white mb-1.5">
                Médicos, pesquisadores, engenheiros clínicos e gestores hospitalares
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Você atua na transformação da saúde? Traga sua visão, seus desafios práticos e sua inovação para o debate no estúdio do PodBest.
              </p>
            </div>

            <a
              href="#parcerias"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-heading font-bold text-xs sm:text-sm transition-all shadow-lg shadow-cyan-500/25 shrink-0 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Quero participar do PodBest</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
