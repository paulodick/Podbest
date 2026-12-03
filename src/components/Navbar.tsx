import React, { useState, useEffect } from 'react';
import { Youtube, Instagram, Radio, Menu, X, ArrowUpRight } from 'lucide-react';
import { PODBEST_LINKS } from '../data/podcastData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Proposta', href: '#proposta' },
    { label: 'Quem apresenta', href: '#apresentador' },
    { label: 'Apresentação', href: '#apresentacao' },
    { label: 'Episódios', href: '#episodios' },
    { label: 'Estúdio & Bastidores', href: '#estudio' },
    { label: 'Participe', href: '#parcerias' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#030712]/90 backdrop-blur-md border-b border-cyan-500/15 py-3 shadow-2xl shadow-cyan-950/20'
          : 'bg-gradient-to-b from-[#030712]/90 via-[#030712]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & ON AIR Badge */}
          <a href="#inicio" className="flex items-center gap-3.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-indigo-700/20 border border-cyan-500/40 group-hover:border-cyan-400 transition-colors shadow-lg shadow-cyan-500/10">
              <span className="font-heading font-black text-xl text-white tracking-tight">P</span>
              <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 animate-pulse border-2 border-[#030712]" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-2xl tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  Pod<span className="text-cyan-400">Best</span>
                </span>
                {/* Real ON AIR Studio Pill */}
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-950/70 border border-red-500/50 shadow-sm shadow-red-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[10px] font-black tracking-wider uppercase text-red-300">ON AIR</span>
                </div>
              </div>
              <span className="text-[10px] font-medium tracking-widest uppercase text-slate-400">
                Saúde &amp; Inovação
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  link.href === '#parcerias'
                    ? 'text-cyan-300 hover:text-white bg-cyan-950/40 border border-cyan-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social CTAs & Conversion Button */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="#parcerias"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 border border-cyan-300 transition-all duration-200 shadow-md shadow-cyan-500/20 hover:-translate-y-0.5"
              title="Quero participar do PodBest"
            >
              <span>Quero Participar</span>
            </a>

            <a
              href={PODBEST_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-white bg-red-600/90 hover:bg-red-600 border border-red-500/40 hover:shadow-lg hover:shadow-red-600/30 transition-all duration-200"
              title="Acessar Canal do PodBest no YouTube"
            >
              <Youtube className="w-4 h-4 text-white" />
              <span>YouTube</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>

            <a
              href={PODBEST_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600/80 via-pink-600/80 to-amber-600/80 hover:from-purple-600 hover:to-amber-600 border border-pink-500/40 hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-200"
              title="Siga @podbeststudios no Instagram"
            >
              <Instagram className="w-4 h-4 text-white" />
              <span>Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>

          {/* Mobile Menu Button (Min 44x44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Abrir menu de navegação"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 p-4 rounded-2xl bg-[#070e22]/95 border border-cyan-500/20 backdrop-blur-xl shadow-2xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    link.href === '#parcerias'
                      ? 'text-cyan-300 font-bold bg-cyan-950/40 border border-cyan-500/30'
                      : 'text-slate-300 hover:text-cyan-300 hover:bg-cyan-950/30'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5">
              <a
                href="#parcerias"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-md shadow-cyan-500/20"
              >
                <span>Quero participar do PodBest</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PODBEST_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700"
              >
                <Youtube className="w-4 h-4" />
                <span>Assistir no YouTube (@Podbest_oficiall)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PODBEST_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600"
              >
                <Instagram className="w-4 h-4" />
                <span>Seguir no Instagram (@podbeststudios)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
