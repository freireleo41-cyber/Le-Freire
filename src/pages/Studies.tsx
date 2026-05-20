import React from 'react';
import { motion } from 'motion/react';
import { EditorialImage } from '../components/layout/EditorialImage';

const essays = [
  {
    id: 'essay-01',
    title: 'A busca por ordem nos de sistemas complexos',
    category: 'Filosofia de Sistemas & Ordem',
    date: 'Maio, 2026',
    cover: '/images/essays/essay-cover-01.jpg',
    techId: 'LF-ESSAY-01',
    excerpt: 'Uma reflexão sobre como a arquitetura de software e a governança corporativa herdam princípios de ordem transcendente e dignidade humana.'
  },
  {
    id: 'essay-02',
    title: 'Ética corporativa real além da conformidade',
    category: 'Governança & Estratégia',
    date: 'Abril, 2026',
    cover: '/images/essays/essay-cover-02.jpg',
    techId: 'LF-ESSAY-02',
    excerpt: 'Propósito organizacional no tempo. Como construir lastro sustentável e real em economias hiperaceleradas.'
  }
];

export const Studies: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <span className="text-[10px] font-bold text-brand-ash/40 uppercase tracking-[0.4em] block mb-8">
          Arquivo Intelectual
        </span>
        <h1 className="text-5xl md:text-8xl font-sans font-bold tracking-[-0.05em] text-brand-iron leading-[0.85] mb-16">
          Estudos e <br />
          <span className="italic font-serif font-normal text-brand-ash">Pensamento.</span>
        </h1>
        
        <div className="max-w-3xl text-xl font-sans text-brand-iron/60 leading-relaxed mb-20">
          <p>
            Uma área dedicada à documentação de ideias, ensaios e reflexões 
            sobre a intersecção entre ética, estratégia, tecnologia e fé.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {essays.map((essay, i) => (
            <motion.div 
              key={essay.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border border-brand-oxide/10 p-8 bg-white/5 flex flex-col md:flex-row gap-8 items-start hover:border-brand-accent/30 transition-all pointer-events-auto"
            >
              <div className="w-full md:w-1/3 flex-shrink-0">
                <EditorialImage 
                  src={essay.cover}
                  alt={`Capa do ensaio ${essay.title}`}
                  sectionLabel="Capa de Ensaio"
                  technicalId={essay.techId}
                  requiredDimensions="800 x 1000 px"
                  aspectRatioClassName="aspect-[4/5]"
                  className="border border-brand-oxide/10"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between h-full min-h-[220px]">
                <div>
                  <div className="flex justify-between items-center text-[9px] font-mono font-bold text-brand-accent/70 uppercase tracking-widest mb-3">
                    <span>{essay.category}</span>
                    <span className="text-brand-iron/35">{essay.date}</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-sans font-bold text-brand-iron leading-snug mb-3 hover:text-brand-accent transition-colors">
                    {essay.title}
                  </h3>
                  <p className="text-sm font-sans text-brand-iron/50 leading-relaxed">
                    {essay.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-brand-oxide/5 mt-4 text-[9px] font-mono uppercase tracking-[0.2em] font-bold text-brand-iron/40">
                  Caderno de Estudos // Le Freire
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-brand-obsidian/5 border border-brand-oxide/10 p-12 md:p-16 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] font-mono text-brand-iron/50 font-bold mb-2">
            Repositório em Estruturação Contínua
          </p>
          <p className="text-xs font-sans text-brand-ash/60">
            Ensaios adicionais estão em fase de revisão técnica e editorial.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
