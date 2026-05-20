import React from 'react';
import { motion } from 'motion/react';

export const Trajectory: React.FC = () => {
  return (
    <section className="w-full py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-brand-oxide/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <span className="text-[10px] font-bold text-brand-ash/60 uppercase tracking-[0.3em] block mb-8">
            Trajetória
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-brand-iron leading-[1.1] mb-10">
            Lastro e <br />Experiência.
          </h2>
          <div className="text-lg md:text-xl font-sans text-brand-iron/60 leading-[1.8] space-y-6 max-w-3xl">
            <p>
              Minha caminhada foi construída na intersecção entre a técnica de alto 
              nível e a gestão estratégica. De sistemas complexos a decisões 
              corporativas, o foco sempre foi o mesmo: trazer ordem ao caos e 
              clareza para a execução.
            </p>
            <p>
              Hoje, coloco essa maturidade a serviço de projetos que exigem um 
              olhar mais profundo sobre a dignidade humana e a eficiência real. 
              Acredito que o valor de uma vida e de um negócio se mede pelo que 
              conseguem sustentar no tempo.
            </p>
          </div>
          <div className="mt-12">
            <a 
              href="/sobre" 
              className="text-xs uppercase tracking-[0.2em] font-bold text-brand-iron hover:text-brand-accent transition-colors flex items-center group"
            >
              Ler perfil completo
              <span className="ml-3 h-[1px] w-8 bg-brand-iron group-hover:w-12 group-hover:bg-brand-accent transition-all"></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
