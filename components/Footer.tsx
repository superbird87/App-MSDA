import React from 'react';
import { InstagramIcon, LinkedInIcon, MailIcon, CvLacIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 mt-16 border-t border-brand-gray/30 bg-brand-dark/50">
      <div className="container mx-auto text-center text-gray-400 text-sm">
        <div className="mb-4">
          <p className="font-bold text-base text-brand-light">LUIS FREY ZAPATA HENAO</p>
          <p className="text-gray-300">Arquitecto Magister en Estética. PhD. en Arquitectura</p>
        </div>
        <div className="flex justify-center items-center space-x-6 mb-4">
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-secondary transition-colors duration-300">
            <LinkedInIcon className="w-6 h-6" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-secondary transition-colors duration-300">
            <InstagramIcon className="w-6 h-6" />
            <span className="sr-only">Instagram</span>
          </a>
           <a href="https://scienti.minciencias.gov.co/cvlac/visualizador/generarCurriculoCv.do?cod_rh=0000030451" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-secondary transition-colors duration-300" title="CvLac">
            <CvLacIcon className="w-6 h-6" />
            <span className="sr-only">CvLac</span>
          </a>
          <a href="mailto:luisfreyzapata.arquitecto@gmail.com" className="text-gray-400 hover:text-brand-secondary transition-colors duration-300">
            <MailIcon className="w-6 h-6" />
            <span className="sr-only">Correo Electrónico</span>
          </a>
        </div>
        <p className="mt-4 text-xs text-gray-500">© Copyright 2010 - 2025. Todos Los Derechos Reservados. Teoría del Espacio Receptor Cognitivo (TERC). Medellín. Colombia.</p>
      </div>
    </footer>
  );
};

export default Footer;