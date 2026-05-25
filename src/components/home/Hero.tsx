import React from 'react';
import { motion } from 'motion/react';
import { EditorialImage } from '../layout/EditorialImage';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full pt-20 pb-20 md:pt-32 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto grid-structure overflow-hidden border-x border-brand-oxide/5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10 items-center">
        <div className="lg:col-span-6 xl:col-span-7">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center space-x-4 mb-10"
          >
            <span className="w-12 h-[1px] bg-brand-accent"></span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-sans font-bold text-brand-iron/40">
              Direção e Estratégia
            </span>
          </motion.div>
          
          {/* Manchete Principal (H1) - Hierarquia ajustada */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col text-brand-iron"
          >
            {/* Bloco 1: Forte e Massivo */}
            <span className="text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] font-sans font-bold tracking-[-0.05em] leading-[0.9]">
              Sintetizando
            </span>
            <span className="text-6xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] font-sans font-bold tracking-[-0.05em] leading-[0.9]">
              ideias.
            </span>
            
            {/* Bloco 2: Elegante e Clássico (Levemente menor e recuado) */}
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-[6rem] font-serif italic font-normal text-brand-ash tracking-tight leading-[0.9] mt-2 md:mt-4">
              Orquestrando
            </span>
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-[6rem] font-serif italic font-normal text-brand-ash tracking-tight leading-[0.9]">
              negócios.
            </span>
          </motion.h1>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="md:col-span-8 lg:col-span-12 xl:col-span-8 text-xl font-sans font-normal text-brand-iron/60 leading-relaxed"
            >
               Simplifico sistemas complexos para 
              construir negócios, tecnologia e frentes de impacto social que 
              sustentam valor real e permanecem no tempo.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="md:col-span-12 flex flex-wrap gap-4 mt-4"
            >
              <a 
                href="/sobre"
                className="group relative inline-flex items-center bg-brand-obsidian text-brand-paper px-10 py-6 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-iron transition-all"
              >
                Conhecer minha trajetória
                <svg className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <a 
                href="/projetos-atuacao"
                className="inline-flex items-center border border-brand-oxide/20 text-brand-iron px-10 py-6 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-iron hover:text-brand-paper hover:border-brand-iron transition-all"
              >
                Ver frentes de atuação
              </a>
            </motion.div>
          </div>
        </div>

        {/* PORTFÓLIO EDITORIAL - RETRATO DE PRESENÇA REAL */}
        <div className="lg:col-span-6 xl:col-span-5 relative pl-0 lg:pl-8 xl:pl-12">
          {/* Linha estrutural externa decorativa */}
          <div className="absolute -top-6 -left-2 text-[8px] tracking-[0.3em] uppercase font-mono text-brand-iron/20 font-bold hidden xl:block">
          Img 
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="shadow-2xl"
          >
            <EditorialImage 
              src="/images/hero/hero-le-freire-portrait.png"
              alt="Leandro Vasconcelos Freire - Retrato de Presença"
              sectionLabel="Retrato de Presença"
              technicalId="LF-HERO-PORTRAIT-01"
              requiredDimensions="1200 x 1600 px"
              aspectRatioClassName="aspect-[3/4]"
              className="border border-brand-oxide/15"
            />
          </motion.div>

          {/* Guia estrutural técnica no canto inferior direito */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r border-b border-brand-accent/25 pointer-events-none"></div>
          {/* Linha estrutural técnica no canto superior esquerdo */}
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t border-l border-brand-oxide/20 pointer-events-none hidden lg:block"></div>
        </div>
      </div>
    </section>
  );
};