import React from 'react';
import { motion } from 'motion/react';

export const Contact: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <span className="text-[10px] font-bold text-brand-ash/40 uppercase tracking-[0.4em] block mb-8">
          Conexão Profissional
        </span>
        <h1 className="text-5xl md:text-8xl font-sans font-bold tracking-[-0.05em] text-brand-iron leading-[0.85] mb-16">
          Abertura e <br />
          <span className="italic font-serif font-normal text-brand-ash">Contato.</span>
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-6">
            <p className="text-xl font-sans text-brand-iron/60 leading-relaxed mb-12">
              Para diálogos estratégicos, parcerias profissionais ou consultas sobre as frentes de atuação de Le Freire, utilize os canais oficiais abaixo.
            </p>
            
            <a 
              href="mailto:contato@lifedevtech.com.br" 
              className="text-2xl md:text-4xl font-sans font-bold text-brand-iron hover:text-brand-accent transition-colors underline decoration-brand-accent underline-offset-[12px] block mb-8"
            >
              contato@lifedevtech.com.br
            </a>
          </div>

          <div className="lg:col-span-6 lg:pl-12">
            <div className="p-10 border border-brand-oxide/10 bg-white/5">
              <h3 className="text-[10px] uppercase tracking-widest text-brand-ash/60 font-bold mb-8">Outras Frentes</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-brand-iron/40 mb-2">Engenharia de Software</p>
                  <p className="text-sm font-sans text-brand-iron">Life Dev Tech</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-brand-iron/40 mb-2">Missão e Impacto</p>
                  <p className="text-sm font-sans text-brand-iron">Liderança em Campo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
