import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { navigationLinks } from '../../data/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full border-b border-brand-oxide/10 bg-brand-paper/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-24 flex justify-between items-center">
        {/* LOGO */}
        <Link to="/" className="group flex items-center space-x-3">
          <div className="w-8 h-8 bg-brand-obsidian flex items-center justify-center text-brand-paper text-[10px] font-bold tracking-tighter">
            LF
          </div>
          <span className="text-sm font-sans font-bold tracking-[0.15em] uppercase text-brand-iron group-hover:opacity-70 transition-opacity">
            Le Freire
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center space-x-10">
          {navigationLinks.filter(l => l.href !== '/').map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-[10px] uppercase tracking-[0.2em] font-sans font-semibold text-brand-iron/50 hover:text-brand-iron transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-iron transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* MOBILE TOGGLE */}
        <button 
          className="lg:hidden p-2 text-brand-iron"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute top-full left-0 w-full bg-brand-paper border-b border-brand-oxide/20 lg:hidden shadow-2xl"
          >
            <nav className="flex flex-col p-10 space-y-8">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-xs uppercase tracking-[0.3em] font-sans font-bold text-brand-iron"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-8 border-t border-brand-oxide/10">
                <span className="text-[9px] uppercase tracking-widest text-brand-ash/60 text-brand-iron">Contato</span>
                <p className="text-sm font-sans mt-3 text-brand-iron/70">contato@lifedevtech.com.br</p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
