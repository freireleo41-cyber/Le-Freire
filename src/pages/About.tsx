import React from 'react';
import { motion } from 'motion/react';
import { Trajectory } from '../components/home/Trajectory';
import { EditorialImage } from '../components/layout/EditorialImage';

export const About: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <span className="text-[10px] font-bold text-brand-ash/40 uppercase tracking-[0.4em] block mb-8">
          Quem sou
        </span>
        <h1 className="text-5xl md:text-8xl font-sans font-bold tracking-[-0.05em] text-brand-iron leading-[0.85] mb-16">
          Identidade e <br />
          <span className="italic font-serif font-normal text-brand-ash">Trajetória.</span>
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7 xl:col-span-8 text-xl md:text-2xl font-sans text-brand-iron/60 leading-relaxed space-y-8">
            <p>
              Leandro Vasconcelos Freire. Uma vida dedicada à construção de estruturas 
              que resistem ao tempo, seja no código, no negócio ou no impacto social.
            </p>
            <p>
              Minha atuação é pautada por um eixo central: a busca pela ordem em meio 
              à complexidade. Acredito que a clareza técnica e o rigor estratégico 
              são ferramentas de serviço ao próximo e à verdade.
            </p>
          </div>
          <div className="lg:col-span-5 xl:col-span-4 relative">
            <EditorialImage 
              src="/images/about/about-le-freire-profile.jpg"
              alt="Leandro Vasconcelos Freire - Perfil de Trajetória"
              sectionLabel="Perfil Institucional"
              technicalId="LF-ABOUT-PROFILE-01"
              requiredDimensions="1200 x 1600 px"
              aspectRatioClassName="aspect-[3/4]"
              className="border border-brand-oxide/15 shadow-xl"
            />
          </div>
        </div>
      </div>
      <Trajectory />
    </motion.div>
  );
};
