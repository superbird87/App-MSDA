

import React from 'react';
import { AppStep } from '../types';
import { LeafIcon, WriteIcon, BiologyIcon, ImageIcon, DocumentTextIcon, CheckIcon, UserIcon, ArchiveBoxIcon, ChartIcon } from './Icons';

interface NavigationBarProps {
  currentStep: AppStep;
  navigateToStep: (step: AppStep) => void;
  onOpenBio: () => void;
  onOpenDb: () => void;
  onOpenRadar: () => void;
}

const stepsConfig = [
  { id: AppStep.PROBLEM_DEFINITION, name: 'Problema', icon: WriteIcon },
  { id: AppStep.SYNTHESIS_DISPLAY, name: 'Síntesis', icon: BiologyIcon },
  { id: AppStep.VISUALIZATION, name: 'Visualización', icon: ImageIcon },
  { id: AppStep.REPORT, name: 'Reporte', icon: DocumentTextIcon },
];

const NavigationBar: React.FC<NavigationBarProps> = ({ currentStep, navigateToStep, onOpenBio, onOpenDb, onOpenRadar }) => {
  return (
    <header className="bg-brand-dark/80 backdrop-blur-sm shadow-lg w-full sticky top-0 z-50 border-b border-brand-gray/30">
      <div className="container mx-auto px-4 py-3 flex flex-col lg:flex-row items-center justify-between">
        {/* Title */}
        <div className="flex items-center mb-3 lg:mb-0">
          <LeafIcon className="w-8 h-8 text-brand-secondary mr-3" />
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight text-center sm:text-left">
            Metodología Simbiótica de Diseño Arquitectónico (MSDA)
          </h1>
        </div>

        <div className="flex items-center space-x-2">
            {/* Step Navigator */}
            <nav aria-label="Progress">
              <ol role="list" className="flex items-center space-x-1 md:space-x-2">
                {stepsConfig.map((stepInfo) => {
                  const isCompleted = currentStep > stepInfo.id;
                  const isCurrent = currentStep === stepInfo.id;
                  const IconComponent = stepInfo.icon;
                  const isClickable = isCompleted;

                  return (
                    <li key={stepInfo.name}>
                      <button
                        onClick={() => isClickable && navigateToStep(stepInfo.id)}
                        disabled={!isClickable}
                        className={`flex items-center px-3 py-2 rounded-full transition-all duration-300 group ${isClickable ? 'cursor-pointer hover:bg-brand-gray/50' : 'cursor-default'}`}
                        title={stepInfo.name}
                      >
                        <span
                          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                            isCurrent ? 'bg-brand-secondary text-white' : isCompleted ? 'bg-brand-primary text-white' : 'bg-brand-gray text-gray-300'
                          }`}
                        >
                          {isCompleted ? <CheckIcon className="w-5 h-5" /> : <IconComponent className="w-5 h-5" />}
                        </span>
                        <span className={`ml-2.5 hidden md:inline-block text-sm font-medium ${
                          isCurrent ? 'text-brand-secondary' : 'text-white group-hover:text-brand-light'
                        }`}>
                          {stepInfo.name}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center border-l border-brand-gray/50 pl-2 ml-2 space-x-1">
                <button onClick={onOpenBio} className="p-2 rounded-full hover:bg-brand-gray/50 transition-colors" title="Biografía del Autor">
                    <UserIcon className="w-6 h-6 text-brand-light"/>
                </button>
                <button onClick={onOpenDb} className="p-2 rounded-full hover:bg-brand-gray/50 transition-colors" title="Consultar Casos">
                    <ArchiveBoxIcon className="w-6 h-6 text-brand-light"/>
                </button>
                <button onClick={onOpenRadar} className="p-2 rounded-full hover:bg-brand-gray/50 transition-colors" title="Analizador MSDA">
                    <ChartIcon className="w-6 h-6 text-brand-light"/>
                </button>
            </div>
        </div>
      </div>
    </header>
  );
};

export default NavigationBar;