
import React from 'react';
import { LeafIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-gray/30 backdrop-blur-sm shadow-lg w-full sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <LeafIcon className="w-8 h-8 text-brand-secondary mr-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          Sintetizador de Arquitectura <span className="text-brand-secondary">Biomimética</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
