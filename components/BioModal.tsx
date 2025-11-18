import React from 'react';
import { authorPhotoBase64 } from '../assets/authorPhoto';
import { XMarkIcon } from './Icons';

interface BioModalProps {
  onClose: () => void;
}

const BioModal: React.FC<BioModalProps> = ({ onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bio-title"
    >
      <div 
        className="bg-brand-dark border border-brand-gray/50 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Cerrar biografía"
        >
          <XMarkIcon className="w-8 h-8" />
        </button>

        <div className="p-8 md:p-12">
            <header className="flex flex-col md:flex-row items-center gap-8 mb-8 border-b border-brand-gray/30 pb-8">
                <img src={authorPhotoBase64} alt="Luis Frey Zapata Henao" className="w-40 h-40 rounded-full object-cover shadow-lg border-4 border-brand-secondary/50"/>
                <div>
                    <h2 id="bio-title" className="text-3xl font-bold text-white">Luis Frey Zapata Henao</h2>
                    <p className="text-xl text-brand-secondary mt-1">Arquitecto, Mg. Estética, PhD(c) Arquitectura</p>
                </div>
            </header>
            
            <main className="text-gray-300 leading-relaxed space-y-4">
                <p>Arquitecto egresado de la Universidad Nacional de Colombia, Sede Medellín (2010), Magíster en Estética con énfasis en culturas de la metrópoli y alteridades contemporáneas. Es candidato a Doctor en Arquitectura de la Universidad Internacional de Cataluña (UIC), con tesis sobre estética funcional biomimética y el espacio cognitivo. Cuenta con diplomados en docencia universitaria, diseño paramétrico y fabricación digital (UPB).</p>
                <p>Su práctica profesional articula nuevas tecnologías de fabricación digital con un enfoque humanista, trabajando temas de estética, memoria e identidad. Fundador de Immersiva Group (2015), ha desarrollado proyectos de vivienda privada, hotelería y turismo, espacio público, y lideró la formulación del Plan Especial de Manejo y Protección (PEMP) para los talleres del ferrocarril de Bello. Otros proyectos incluyen el diseño de la ciudadela agroindustrial del SENA en Sucre y malecones en el Chocó.</p>
                <p>Co-fundador del FABLAB UNAL, actualmente coordina el FABLAB COLMAYOR en la Institución Universitaria Colegio Mayor de Antioquia, donde acumula 13 años como docente e investigador, impulsando metodologías DESIGN THINKING y STEAM+H, transferencia tecnológica y curaduría/museografía virtual para artes, diseño y arquitectura. Entre sus investigaciones recientes destacan “Estéticas de la arquitectura contemporánea: la obra de arquitectura en la era paramétrica” (2019), “Estética urbana contemporánea: el Spleen Medellín” (2021), “Museología y museografía virtual para arquitectura, artes y diseño” (2023) y publicaciones 2024–2025 alrededor de estética biomimética, neuroestetica, diseño basado en evidencia y la creación de la teoría TERC del Espacio Receptor Cognitivo.</p>
            </main>
        </div>
      </div>
    </div>
  );
};

export default BioModal;
