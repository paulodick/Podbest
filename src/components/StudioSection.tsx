import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Camera, 
  Mic, 
  Lightbulb, 
  Volume2, 
  Maximize2, 
  Sliders, 
  Sparkles, 
  Eye,
  CheckCircle,
  X,
  Radio
} from 'lucide-react';
import { STUDIO_PHOTOS, StudioPhoto } from '../data/podcastData';

export const StudioSection: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<StudioPhoto | null>(null);

  const studioSpecs = [
    {
      title: 'Iluminação Cinematográfica',
      desc: 'Softboxes de grande porte e luzes de preenchimento calibradas para captação 4K com contraste natural e textura suave.',
      icon: <Lightbulb className="w-5 h-5 text-amber-400" />,
    },
    {
      title: 'Acústica & Isolamento Navy Blue',
      desc: 'Tratamento sonoro com painéis de absorção acústica no tom azul-marinho, garantindo áudio límpido e sem reverberação.',
      icon: <Volume2 className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'Captação Multicâmera em Tripés',
      desc: 'Câmeras profissionais dedicadas para planos fechados dos debatedores e visão ampla do set com monitoramento em tempo real.',
      icon: <Camera className="w-5 h-5 text-blue-400" />,
    },
    {
      title: 'Atmosfera Aconchegante & "ON AIR"',
      desc: 'Luminária de mesa com temperatura quente, vegetação natural e o clássico letreiro luminoso sinalizando gravações ativas.',
      icon: <Sliders className="w-5 h-5 text-indigo-400" />,
    },
  ];

  return (
    <section id="estudio" className="relative py-14 sm:py-20 md:py-24 bg-[#030712] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[400px] bg-blue-900/15 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-cyan-900/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Camera className="w-3.5 h-3.5" />
            <span>Estrutura &amp; Bastidores Reais</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight mb-3 sm:mb-4">
            O Estúdio Onde as Conversas Acontecem
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
            Conheça o espaço físico projetado para produzir encontros de alto nível, unindo conforto aos participantes e rigor na qualidade técnica de áudio e vídeo.
          </p>
        </div>

        {/* Real Photos Grid Showcase - Balanced 2x2 Progression: Cenário -> Gravação -> Monitoramento -> Operação Técnica */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {STUDIO_PHOTOS.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedPhoto(photo)}
              className="rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900/85 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 relative group cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-cyan-950/20"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  onError={(e) => {
                    e.currentTarget.src = photo.fallbackSrc;
                  }}
                  className={`w-full h-full object-cover ${
                    photo.id === 'sp-2' ? 'object-[center_32%]' : photo.id === 'sp-4' ? 'object-[center_35%]' : 'object-center'
                  } group-hover:scale-105 transition-transform duration-700 filter brightness-95`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/45 to-transparent pointer-events-none" />

                {/* Step / Stage Tag */}
                <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-xs font-bold text-cyan-300 shadow">
                    {photo.tag}
                  </span>
                </div>

                {/* Touch-Friendly Expand Icon */}
                <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 w-10 h-10 rounded-full bg-slate-950/85 backdrop-blur-md border border-white/10 text-white flex items-center justify-center group-hover:scale-110 group-hover:border-cyan-400 transition-all shadow">
                  <Maximize2 className="w-4 h-4 text-cyan-300" />
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 z-10 pointer-events-none">
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white mb-1 group-hover:text-cyan-300 transition-colors leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
                    {photo.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Real Production Capability Banner: Studio + Events & Trade Fairs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-cyan-950/40 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-xl shadow-cyan-950/20"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-400">
              <Radio className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">
                <span>Produção Multicâmera</span>
              </div>
              <h3 className="font-heading font-bold text-base sm:text-lg md:text-xl text-white mb-1.5">
                Gravação em Estúdio e Cobertura em Feiras &amp; Eventos pelo Brasil
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                Além do cenário fixo em estúdio com acústica e iluminação cinematográfica, o PodBest dispõe de estrutura ágil de captação multicâmera para gravar episódios, entrevistas e coberturas especiais diretamente em feiras, congressos e eventos da área médica e de saúde pelo Brasil.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Studio Technical Specs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {studioSpecs.map((spec, index) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center mb-4">
                {spec.icon}
              </div>
              <h3 className="font-heading font-bold text-base text-white mb-2">
                {spec.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {spec.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Photo Inspection */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col bg-[#070e22] rounded-2xl sm:rounded-3xl overflow-hidden border border-cyan-500/30 shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Touch-friendly Close Button (Min 44x44px hit area) */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-11 h-11 rounded-full bg-slate-950/90 text-white hover:bg-slate-800 border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              aria-label="Fechar visualização da imagem"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-video w-full bg-black shrink-0">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                onError={(e) => {
                  e.currentTarget.src = selectedPhoto.fallbackSrc;
                }}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Modal Info */}
            <div className="p-4 sm:p-6 md:p-8 bg-slate-950">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/40 text-xs font-bold text-cyan-300">
                  {selectedPhoto.tag}
                </span>
                <span className="text-xs text-slate-400">• Fotografia Real do Estúdio PodBest</span>
              </div>
              <h3 className="font-heading font-bold text-lg sm:text-2xl text-white mb-2">
                {selectedPhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
