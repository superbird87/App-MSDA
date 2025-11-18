import React from 'react';
import { SynthesisResponse } from '../types';
import { ArrowRightIcon, BiologyIcon, LightbulbIcon, ModelIcon, WriteIcon, BuildingIcon } from './Icons';
import InfoCardWithImage from './InfoCardWithImage';

interface SynthesisStepProps {
  synthesis: SynthesisResponse;
  onNext: () => void;
  originalProblem: string;
}

const SynthesisStep: React.FC<SynthesisStepProps> = ({ synthesis, onNext, originalProblem }) => {
  return (
    <div className="animate-fade-in-up space-y-12">
      <div>
        <div className="flex items-center mb-2">
            <WriteIcon className="w-6 h-6 text-brand-secondary mr-3"/>
            <h2 className="text-2xl font-bold text-white">Problema Arquitectónico Definido</h2>
        </div>
        <p className="text-lg text-gray-300 p-4 bg-black/20 rounded-lg italic">"{originalProblem}"</p>
      </div>

      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-white border-b-2 border-brand-secondary/50 pb-2 flex items-center">
            <BiologyIcon className="w-7 h-7 text-brand-secondary mr-3"/>
            Inspiración Biológica
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
            <InfoCardWithImage 
                title="Sistema Biológico" 
                name={synthesis.biologicalSystem.name} 
                description={synthesis.biologicalSystem.description}
                imageQuery={synthesis.biologicalSystem.imageSearchQuery}
                imageType="photo"
            />
            <InfoCardWithImage 
                title="Modelo Biológico" 
                name={synthesis.biologicalModel.name}
                description={synthesis.biologicalModel.description}
                imageQuery={synthesis.biologicalModel.imageSearchQuery}
                imageType="photo" // Can be changed to 'diagram' if a different generator is used
            />
        </div>
      </div>
      
      <div className="space-y-6">
        <h3 className="text-2xl font-semibold text-white border-b-2 border-brand-secondary/50 pb-2 flex items-center">
          <LightbulbIcon className="w-7 h-7 text-brand-secondary mr-3"/>
          Conceptualización y Referentes
        </h3>
        <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 bg-brand-gray/30 rounded-lg p-6 shadow-lg backdrop-blur-sm">
                <h4 className="text-xl font-semibold text-brand-secondary mb-3">Concepto Arquitectónico</h4>
                <p className="text-lg font-bold text-white mb-2">{synthesis.architecturalConcept.name}</p>
                <p className="text-gray-300 leading-relaxed">{synthesis.architecturalConcept.description}</p>
            </div>
            <div className="lg:col-span-2">
                 <InfoCardWithImage 
                    title="Referente Arquitectónico" 
                    name={synthesis.architecturalPrecedent.name}
                    description={synthesis.architecturalPrecedent.description}
                    imageQuery={synthesis.architecturalPrecedent.imageSearchQuery}
                    imageType="architectural"
                    isCompact={true}
                />
            </div>
        </div>
      </div>


      <div className="text-center pt-4">
        <button
          onClick={onNext}
          className="flex items-center justify-center px-8 py-3 mx-auto bg-brand-primary text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-300"
        >
          <span>Generar Visualización Conceptual</span>
          <ArrowRightIcon className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default SynthesisStep;