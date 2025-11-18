import React from 'react';
import { AppStep } from '../types';
import { WriteIcon, BiologyIcon, ImageIcon, DocumentTextIcon } from './Icons';

interface StepIndicatorProps {
  currentStep: AppStep;
}

const steps = [
  { id: AppStep.PROBLEM_DEFINITION, name: 'Problema', icon: <WriteIcon className="w-6 h-6" /> },
  { id: AppStep.SYNTHESIS_DISPLAY, name: 'Síntesis', icon: <BiologyIcon className="w-6 h-6" /> },
  { id: AppStep.VISUALIZATION, name: 'Visualización', icon: <ImageIcon className="w-6 h-6" /> },
  { id: AppStep.REPORT, name: 'Reporte', icon: <DocumentTextIcon className="w-6 h-6" /> },
];

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center space-x-2 md:space-x-5 bg-brand-gray p-2 rounded-full">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;

          return (
            <li key={step.name} className="relative flex-1">
              <div className="flex items-center text-sm font-medium">
                <span
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    isCurrent ? 'bg-brand-secondary text-white' : isCompleted ? 'bg-brand-primary text-white' : 'bg-gray-700 text-gray-300'
                  }`}
                >
                  {step.icon}
                </span>
                <span className={`ml-3 hidden md:inline-block ${
                  isCurrent ? 'text-brand-secondary font-semibold' : isCompleted ? 'text-white' : 'text-gray-400'
                }`}>
                  {step.name}
                </span>
              </div>
              {index !== steps.length - 1 && (
                <div className="absolute inset-0 top-5 left-12 -z-10 h-0.5 w-[calc(100%-3rem)] bg-gray-700" aria-hidden="true">
                   <div className={`h-0.5 bg-brand-primary transition-all duration-500 ${isCompleted ? 'w-full' : 'w-0'}`} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default StepIndicator;