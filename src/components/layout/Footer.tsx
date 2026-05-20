import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-brand-obsidian text-brand-paper pt-24 pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          {/* IDENTIDADE */}
          <div className="lg:col-span-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-6 h-6 bg-brand-paper text-brand-obsidian flex items-center justify-center text-[8px] font-bold">
                LF
              </div>
              <span className="text-sm font-sans font-bold tracking-[0.2em] uppercase">Le Freire</span>
            </div>
            <p className="text-base font-sans opacity-50 max-w-sm leading-relaxed">
              Atuação estratégica dedicada à construção em tecnologia, negócios e impacto social.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] opacity-30 mb-8 font-bold">Mapa</h4>
            <div className="grid grid-cols-1 gap-4">
              <Link to="/sobre" className="text-xs uppercase tracking-widest hover:opacity-100 opacity-60 transition-opacity">Sobre</Link>
              <Link to="/marcas" className="text-xs uppercase tracking-widest hover:opacity-100 opacity-60 transition-opacity">Marcas</Link>
              <Link to="/projetos-atuacao" className="text-xs uppercase tracking-widest hover:opacity-100 opacity-60 transition-opacity">Atuação</Link>
              <Link to="/estudos-e-pensamento" className="text-xs uppercase tracking-widest hover:opacity-100 opacity-60 transition-opacity">Estudos</Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] opacity-30 mb-8 font-bold">Contato</h4>
            <div className="flex flex-col space-y-4">
              <a href="mailto:contato@lifedevtech.com.br" className="text-sm font-sans hover:text-brand-paper/100 text-brand-paper/80 transition-opacity underline decoration-brand-accent underline-offset-8">
                contato@lifedevtech.com.br
              </a>
            </div>
          </div>
        </div>

        {/* RODAPÉ FINAL - INFRA */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase tracking-[0.3em] opacity-20 font-bold">
          <div className="flex items-center space-x-4">
            <span>&copy; {new Date().getFullYear()}</span>
            <span className="w-1 h-1 bg-brand-paper rounded-full"></span>
            <span>Le Freire</span>
          </div>
          <div className="flex gap-8">
            <a href="/privacidade" className="hover:opacity-100">Privacidade</a>
            <a href="/termos" className="hover:opacity-100">Termos</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
