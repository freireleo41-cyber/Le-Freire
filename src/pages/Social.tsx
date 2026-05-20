import React from 'react';
import { motion } from 'motion/react';
import { EditorialImage } from '../components/layout/EditorialImage';

export const Social: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <span className="text-[10px] font-bold text-brand-ash/40 uppercase tracking-[0.4em] block mb-8">
          Campo e Impacto
        </span>
        <h1 className="text-5xl md:text-8xl font-sans font-bold tracking-[-0.05em] text-brand-iron leading-[0.85] mb-16">
          Missão e <br />
          <span className="italic font-serif font-normal text-brand-ash">Responsabilidade.</span>
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-7 text-xl md:text-2xl font-sans text-brand-iron/60 leading-relaxed space-y-8">
            <p>
              O impacto social não é uma pauta periférica, mas um compromisso 
              central. A atuação em campo voltada à reconstrução da dignidade 
              humana é o que dá sentido último à força do trabalho.
            </p>
            <p>
              Projetos missionários e frentes de liderança social onde a 
              responsabilidade prática encontra a fé vivida em serviço real.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <EditorialImage 
              src="/images/social/social-impact-01.jpg"
              alt="Atuação Social e Liderança de Campo"
              sectionLabel="Registro de Campo"
              technicalId="LF-SOCIAL-FIELD-01"
              requiredDimensions="1600 x 1200 px"
              aspectRatioClassName="aspect-[4/3]"
              className="border border-brand-oxide/15 shadow-xl"
            />
          </div>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-brand-oxide/10 pt-20">
          <div>
            <h3 className="text-[10px] uppercase tracking-widest text-brand-ash/60 font-bold mb-6">Valores de Campo</h3>
            <p className="text-sm font-sans text-brand-iron/50 leading-relaxed">Presença real onde a necessidade é maior.</p>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-widest text-brand-ash/60 font-bold mb-6">Dignidade</h3>
            <p className="text-sm font-sans text-brand-iron/50 leading-relaxed">Ações que visam a autonomia e o respeito à pessoa.</p>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-widest text-brand-ash/60 font-bold mb-6">Missão</h3>
            <p className="text-sm font-sans text-brand-iron/50 leading-relaxed">A fé manifestada em resultados sociais concretos.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
