import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, Copy, Check, Sparkles, Building2, User, MessageSquare, Radio, PhoneCall } from 'lucide-react';
import { PODBEST_LINKS } from '../data/podcastData';
import { track } from '../lib/tracking';

export const PartnershipSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [proposalType, setProposalType] = useState('Pauta / Tema de Debate');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PODBEST_LINKS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyFormattedProposal = () => {
    const text = `Para: ${PODBEST_LINKS.email}\nAssunto: [PodBest Proposta] ${proposalType} - ${name || 'Contato'}\n\nNome: ${name || 'Não informado'}\nE-mail: ${email || 'Não informado'}\nOrganização / Especialidade: ${organization || 'Não informado'}\nTipo: ${proposalType}\n\nDescrição da Proposta:\n${message || 'Sem mensagem adicional'}`;
    navigator.clipboard.writeText(text);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 3000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[PodBest Proposta] ${proposalType} - ${name || 'Contato'}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\nOrganização / Especialidade: ${organization}\nTipo: ${proposalType}\n\nDetalhes da Proposta:\n${message}\n`
    );
    track('form_submit_mailto', { link_content: proposalType });
    window.location.href = `mailto:${PODBEST_LINKS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="parcerias" className="relative py-14 sm:py-20 md:py-24 bg-[#030712] overflow-hidden border-t border-cyan-500/10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[400px] bg-cyan-950/20 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[400px] bg-indigo-950/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Colaboração, Pautas &amp; Parcerias</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight mb-3 sm:mb-4">
            Quero Participar do{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
              PodBest
            </span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Canal oficial para <strong>médicos, pesquisadores, engenheiros clínicos e gestores hospitalares</strong> sugerirem pautas, proporem participação no podcast ou conversarem sobre parcerias de conteúdo em saúde e tecnologia.
          </p>
        </div>

        {/* 2-Column Responsive Layout: Form on Left, Real Photo on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Partnership & Proposal Form (100% functional, never obstructed) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-slate-900/80 rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-9 border border-slate-800 shadow-2xl relative"
          >
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-800">
              <div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                  Formulário de Contato &amp; Pautas
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Proponha sua participação ou envie sugestões de temas relevantes
                </p>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30">
                <Mail className="w-3.5 h-3.5" />
                <span>Podbest2@gmail.com</span>
              </span>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-5">
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="partner-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Nome Completo *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="partner-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Dra. Mariana Costa"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm placeholder:text-slate-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="partner-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    E-mail de Contato *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="partner-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@exemplo.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm placeholder:text-slate-600 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Organization and Proposal Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="partner-org" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Instituição / Especialidade
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="partner-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Ex: Hospital, MedTech, Clínica"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm placeholder:text-slate-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="partner-type" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Tipo de Proposta
                  </label>
                  <select
                    id="partner-type"
                    value={proposalType}
                    onChange={(e) => setProposalType(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    <option value="Sugestão de Pauta / Tema">Sugestão de Pauta / Tema</option>
                    <option value="Proposta de Participação no Podcast">Proposta de Participação no Podcast</option>
                    <option value="Parceria Institucional ou Apoio">Parceria Institucional ou Apoio</option>
                    <option value="Produção de Conteúdo e Cobertura">Produção de Conteúdo &amp; Cobertura</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="partner-message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Descrição da Proposta ou Mensagem *
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5 pointer-events-none" />
                  <textarea
                    id="partner-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Compartilhe o tema sugerido, currículo do convidado ou detalhes sobre a colaboração..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm placeholder:text-slate-600 transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Transparent Notice about Email Client Handshake */}
              <div className="p-3.5 rounded-xl bg-slate-950/80 border border-cyan-500/20 text-xs text-slate-300 flex items-start gap-2.5">
                <span className="text-cyan-400 font-bold shrink-0 text-sm">ℹ️</span>
                <p className="leading-relaxed">
                  <strong className="text-white">Como funciona o envio:</strong> Ao clicar em &ldquo;Enviar Proposta por E-mail&rdquo;, seu aplicativo de e-mail será aberto automaticamente com as informações preenchidas para <strong className="text-cyan-300">Podbest2@gmail.com</strong>. Você também pode copiar a mensagem ou o endereço de e-mail abaixo.
                </p>
              </div>

              {/* Buttons Row */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-heading font-bold text-sm transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Proposta por E-mail</span>
                </button>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={handleCopyFormattedProposal}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                    title="Copiar texto formatado da proposta para colar no webmail"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">Proposta copiada!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Copiar Proposta</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                    title="Copiar endereço Podbest2@gmail.com"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">E-mail copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        <span>Copiar E-mail</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </motion.div>

          {/* Right Column: Real Photograph (foto.png: Smartphone Filming on Tripod) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Visual Card with the Real Smartphone Camera Photograph */}
            <div className="rounded-3xl overflow-hidden bg-slate-900 border border-cyan-500/30 shadow-2xl relative group">
              <div className="relative aspect-[9/16] sm:aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/podbest-bastidores-producao-mobile.png"
                  alt="Bastidores da gravação no estúdio PodBest com operador de produção, equipamentos e convidado"
                  className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                  onError={(e) => {
                    if (e.currentTarget.src.includes('/images/')) {
                      e.currentTarget.src = '/podbest-bastidores-producao-mobile.png';
                    }
                  }}
                  referrerPolicy="no-referrer"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-[11px] font-bold text-cyan-300">
                    <Radio className="w-3 h-3 text-red-500 animate-pulse" />
                    <span>Monitor de Captação</span>
                  </span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10">
                  <h4 className="font-heading font-bold text-sm text-white mb-1">
                    Perspectiva Real de Produção
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Cada episódio é gravado com acompanhamento técnico contínuo, luzes calibradas e foco total no convidado.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick institutional trust note */}
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 text-xs text-slate-400 flex items-center justify-between gap-3">
              <span>Canal de comunicação oficial para parcerias e gravação.</span>
              <a
                href={PODBEST_LINKS.mailto}
                className="text-cyan-400 hover:text-cyan-300 font-semibold shrink-0"
              >
                Escrever e-mail →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
