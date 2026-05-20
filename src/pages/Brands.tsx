import React from 'react';
import { motion } from 'motion/react';
import { EditorialImage } from '../components/layout/EditorialImage';

const brands = [
  { 
    name: 'Life Dev', 
    description: 'Engenharia de software e soluções tecnológicas de alta performance.',
    imgSrc: '/images/brands/brand-life-dev.png',
    techId: 'BRAND-LDEV-01'
  },
  { 
    name: 'Life Store', 
    description: 'E-commerce e excelência em operações de varejo especializado.',
    imgSrc: '/images/brands/brand-life-store.png',
    techId: 'BRAND-LSTR-02'
  },
  { 
    name: 'Life Trade', 
    description: 'Inteligência de mercado e operações comerciais estratégicas.',
    imgSrc: '/images/brands/brand-life-trade.png',
    techId: 'BRAND-LTRD-03'
  },
  { 
    name: 'Grupo Life', 
    description: 'O ecossistema que unifica e sustenta as operações corporativas.',
    imgSrc: '/images/brands/brand-grupo-life.png',
    techId: 'BRAND-GLIFE-04'
  },
];

export const Brands: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <span className="text-[10px] font-bold text-brand-ash/40 uppercase tracking-[0.4em] block mb-8">
          Ecossistema
        </span>
        <h1 className="text-5xl md:text-8xl font-sans font-bold tracking-[-0.05em] text-brand-iron leading-[0.85] mb-16">
          Marcas e <br />
          <span className="italic font-serif font-normal text-brand-ash">Estruturas.</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {brands.map((brand, i) => (
            <motion.div 
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="border border-brand-oxide/10 hover:border-brand-accent/30 transition-all bg-white/5 flex flex-col h-full"
            >
              <div className="w-full">
                <EditorialImage 
                  src={brand.imgSrc}
                  alt={`Logotipo oficial de ${brand.name}`}
                  sectionLabel={`Logotipo ${brand.name}`}
                  technicalId={brand.techId}
                  requiredDimensions="800 x 500 px"
                  aspectRatioClassName="aspect-[16/10]"
                  className="border-b border-brand-oxide/10"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-sans font-bold text-brand-iron mb-4">{brand.name}</h2>
                  <p className="text-sm font-sans text-brand-iron/50 leading-relaxed">
                    {brand.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-brand-oxide/5 flex justify-between items-center text-[9px] font-mono text-brand-iron/40 font-bold uppercase tracking-wider">
                  <span>Ativo Corporativo</span>
                  <span className="text-brand-accent">0{i+1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
