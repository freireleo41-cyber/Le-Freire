import React from 'react';
import { motion } from 'motion/react';
import { atuationAxes } from '../../data/atuation';

export const Repertoire: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-brand-oxide/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div className="max-w-xl">
          <span className="text-[10px] font-bold text-brand-ash/60 uppercase tracking-[0.3em] block mb-8">
            Frentes de Atuação
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-brand-iron leading-[1.1]">
            Onde aplico minha <br />visão e energia.
          </h2>
        </div>
        <p className="text-sm font-sans text-brand-iron/50 max-w-xs leading-relaxed">
          Atuação dividida em eixos que exigem clareza, rigor e um compromisso real com resultados que duram.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {atuationAxes.map((axis) => (
          <motion.div 
            key={axis.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group p-8 border border-brand-oxide/10 hover:border-brand-accent/30 transition-colors"
          >
            <span className="text-[10px] font-bold text-brand-ash/40 uppercase tracking-[0.3em] block mb-6">
              0{atuationAxes.indexOf(axis) + 1}
            </span>
            <h3 className="text-lg font-sans font-bold text-brand-iron mb-4 group-hover:text-brand-accent transition-colors">
              {axis.title}
            </h3>
            <p className="text-xs font-sans text-brand-iron/60 leading-relaxed">
              {axis.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
