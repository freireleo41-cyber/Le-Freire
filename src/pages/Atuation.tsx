import React from 'react';
import { motion } from 'motion/react';
import { Repertoire } from '../components/home/Repertoire';

export const Atuation: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <span className="text-[10px] font-bold text-brand-ash/40 uppercase tracking-[0.4em] block mb-8">
          Frentes de Valor
        </span>
        <h1 className="text-5xl md:text-8xl font-sans font-bold tracking-[-0.05em] text-brand-iron leading-[0.85] mb-16">
          Atuação e <br />
          <span className="italic font-serif font-normal text-brand-ash">Repertório.</span>
        </h1>
        
        <div className="max-w-3xl text-xl font-sans text-brand-iron/60 leading-relaxed mb-24">
          <p>
            Minha presença em negócios e tecnologia não se resume a cargos. 
            É uma aplicação prática de visão em áreas que exigem o máximo de 
            clareza e rigor técnico.
          </p>
        </div>
      </div>
      <Repertoire />
    </motion.div>
  );
};
