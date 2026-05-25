import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectRatioClassName?: string; // e.g. "aspect-[3/4]"
  className?: string; // extra classes
  sectionLabel: string; // e.g. "RETRATO PRINCIPAL" or "LOGOTIPO"
  technicalId: string; // e.g. "LF-HERO-01"
  requiredDimensions?: string; // e.g. "1200 x 1600 px"
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  aspectRatioClassName = "aspect-[3/4]",
  className = "",
  sectionLabel,
  technicalId,
  requiredDimensions = "1200 x 1600 px"
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden group ${aspectRatioClassName} ${className}`}>
      {!error && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out saturate-50 contrast-[1.05] hover:saturate-100 hover:scale-105 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        />
      )}

      {/* Grid line overlay if loading or fallback background for missing image */}
      {(!loaded || error) && (
        <div className="absolute inset-0 bg-brand-obsidian flex flex-col justify-between p-6 md:p-8 select-none border border-brand-oxide/20">
          {/* Subtle grid background */}
          <div className="absolute inset-0 grid-structure opacity-5 pointer-events-none"></div>

          {/* Reference guidelines */}
          <div className="absolute top-0 left-12 bottom-0 w-[1px] bg-brand-oxide/10 pointer-events-none"></div>
          <div className="absolute top-12 left-0 right-0 h-[1px] bg-brand-oxide/10 pointer-events-none"></div>

          {/* Header */}
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <span className="text-[8px] font-mono tracking-[0.2em] uppercase text-brand-accent font-bold">
                {technicalId}
              </span>
              <p className="text-[10px] md:text-xs font-sans tracking-[0.15em] font-medium text-brand-paper/80 mt-1 uppercase">
                {sectionLabel}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[8px] font-mono tracking-widest uppercase text-brand-paper/30">
                ESTADO // AGUARDANDO ATIVO
              </span>
            </div>
          </div>

          {/* Center blueprint compass / icon */}
          <div className="relative z-10 flex flex-col items-center justify-center py-6">
            <div className="w-16 h-16 border border-brand-oxide/30 rounded-full flex items-center justify-center mb-4 relative">
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-brand-oxide/20"></div>
              <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-brand-oxide/20"></div>
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></div>
            </div>
            <span className="text-[8px] font-mono tracking-[0.3em] uppercase text-brand-paper/40 block mb-1">
              ESTRUTURA EDITORIAL
            </span>
            <span className="text-[10px] font-sans text-brand-paper/60 text-center uppercase tracking-wider font-light">
              MOLDE ATIVO PRONTO
            </span>
          </div>

          {/* Footer specifications */}
          <div className="relative z-10">
            <div className="h-[1px] w-full bg-brand-oxide/30 mb-3"></div>
            <div className="flex flex-col space-y-1.5 text-[8px] md:text-[9px] font-mono text-brand-paper/40">
              <div className="flex justify-between">
                <span>REQUISITO:</span>
                <span className="text-brand-accent/90 font-bold">{requiredDimensions}</span>
              </div>
              <div className="flex justify-between">
                <span>CAMINHO ESPERADO:</span>
                <span className="text-brand-paper/70 font-semibold uppercase tracking-wider">{src}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Classic architectural design guidelines */}
      <div className="absolute -bottom-1 -right-1 w-6 h-6 border-r border-b border-brand-accent/40 pointer-events-none group-hover:scale-105 transition-transform duration-300"></div>
      <div className="absolute -top-1 -left-1 w-6 h-6 border-l border-t border-brand-oxide/30 pointer-events-none group-hover:scale-105 transition-transform duration-300"></div>
    </div>
  );
};