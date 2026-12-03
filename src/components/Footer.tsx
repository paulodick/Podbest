import React, { useState } from 'react';
import { Mail, Youtube, Instagram, Copy, Check, ArrowUp, Sparkles, Heart } from 'lucide-react';
import { PODBEST_LINKS, bestMedicalUrl } from '../data/podcastData';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PODBEST_LINKS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#02050f] text-slate-300 pt-12 sm:pt-16 pb-10 sm:pb-12 border-t border-slate-800/80">
      {/* Decorative top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16">
          {/* Brand Info (2 columns on lg) */}
          <div className="lg:col-span-2">
            <a href="#inicio" className="inline-flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-indigo-700/20 border border-cyan-500/40 flex items-center justify-center">
                <span className="font-heading font-black text-xl text-white">P</span>
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                Pod<span className="text-cyan-400">Best</span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
              Um podcast dedicado à saúde, medicina, inovação clínica e tecnologia médica, conectando as personalidades que transformam o setor no Brasil.
            </p>

            <p className="text-xs text-slate-400 leading-relaxed mb-6 max-w-sm">
              O PodBest é um projeto da{' '}
              <a
                href={bestMedicalUrl('rodape')}
                target="_blank"
                rel="noopener"
                className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
              >
                Best Medical
              </a>
              .
            </p>

            <div className="flex items-center gap-3">
              <a
                href={PODBEST_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-red-500/50 hover:bg-red-600/20 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                title="Canal no YouTube"
              >
                <Youtube className="w-4 h-4 text-red-500" />
              </a>

              <a
                href={PODBEST_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-pink-500/50 hover:bg-pink-600/20 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                title="Instagram @podbeststudios"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
              </a>

              <a
                href={PODBEST_LINKS.mailto}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:bg-cyan-600/20 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                title="Enviar E-mail via mailto"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#inicio" className="hover:text-cyan-300 transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#proposta" className="hover:text-cyan-300 transition-colors">
                  Apresentação &amp; Proposta
                </a>
              </li>
              <li>
                <a href="#apresentador" className="hover:text-cyan-300 transition-colors">
                  Quem apresenta
                </a>
              </li>
              <li>
                <a href="#apresentacao" className="hover:text-cyan-300 transition-colors">
                  Vídeo Destaque
                </a>
              </li>
              <li>
                <a href="#episodios" className="hover:text-cyan-300 transition-colors">
                  Episódios
                </a>
              </li>
              <li>
                <a href="#estudio" className="hover:text-cyan-300 transition-colors">
                  Estúdio &amp; Bastidores
                </a>
              </li>
              <li>
                <a href="#parcerias" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
                  Quero Participar / Pautas
                </a>
              </li>
            </ul>
          </div>

          {/* Pillars */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Temas Centrais
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Cirurgia Robótica &amp; MedTech</li>
              <li>Inteligência Artificial Clínica</li>
              <li>Saúde Digital &amp; Telemedicina</li>
              <li>Transformação Hospitalar</li>
              <li>Biotecnologia &amp; Terapias Celulares</li>
              <li>Humanização do Cuidado</li>
            </ul>
          </div>

          {/* Contact & Mailto */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Contato Oficial
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Sugestões de pautas, contato de convidados ou propostas para o podcast:
            </p>

            {/* Confirmed Mailto Link */}
            <a
              href={PODBEST_LINKS.mailto}
              className="inline-flex items-center gap-2 p-3 rounded-xl bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 text-xs font-bold text-cyan-300 hover:text-white transition-all w-full mb-2"
              title="Abrir no seu cliente de e-mail"
            >
              <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="truncate">{PODBEST_LINKS.email}</span>
            </a>

            {/* Quick Copy Button */}
            <button
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 text-[11px] font-medium text-slate-400 hover:text-slate-200 border border-slate-800 w-full transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-semibold">Copiado para a área de transferência!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copiar endereço de e-mail</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} PodBest. Todos os direitos reservados. Foco em ciência, inovação e tecnologia em saúde.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
