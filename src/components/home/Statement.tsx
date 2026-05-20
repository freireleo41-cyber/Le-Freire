import React from 'react';
import { motion } from 'motion/react';
import { atuationAxes } from '../../data/atuation';

export const Statement: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-brand-oxide/10 relative overflow-hidden">
      <div className="max-w-4xl">
        {/* TESE CENTRAL */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-brand-iron leading-[1.1] mb-10">
            Unidade e <br />Propósito.
          </h2>
          <div className="w-12 h-1 bg-brand-accent mb-10"></div>
          <p className="text-xl md:text-3xl font-serif text-brand-iron/40 leading-normal italic border-l-2 border-brand-oxide/10 pl-8 md:pl-12">
            "O que construo em tecnologia e negócios tem a mesma raiz do meu 
            compromisso social: a responsabilidade de agir com clareza, 
            rigor e verdade."
          </p>
        </motion.div>
      </div>
    </section>
  );
};
