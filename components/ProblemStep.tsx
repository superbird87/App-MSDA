import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { ArrowRightIcon } from './Icons';

interface ProblemStepProps {
  problem: string;
  setProblem: (problem: string) => void;
  onSynthesize: () => void;
  isLoading: boolean;
}

const ProblemStep: React.FC<ProblemStepProps> = ({ problem, setProblem, onSynthesize, isLoading }) => {
  return (
    <div className="animate-fade-in-up space-y-6 flex flex-col items-center text-center">
      <h2 className="text-3xl font-bold text-white">1. Define tu Problema Arquitectónico</h2>
      <p className="text-lg text-gray-300 max-w-2xl">
        Describe el desafío de diseño que enfrentas. Sé específico sobre el contexto, la función y los objetivos.
        Por ejemplo: "Diseñar una fachada que regule la temperatura interior en un clima desértico".
      </p>
      <div className="w-full max-w-2xl bg-black/20 rounded-lg p-1 shadow-md">
        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder="Escribe aquí tu problema..."
          className="w-full h-40 p-4 bg-brand-dark text-white rounded-md focus:ring-2 focus:ring-brand-secondary focus:outline-none transition resize-none"
          disabled={isLoading}
        />
      </div>
      <button
        onClick={onSynthesize}
        disabled={isLoading || !problem}
        className="flex items-center justify-center px-8 py-3 bg-brand-secondary text-brand-dark font-bold rounded-lg shadow-lg hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
      >
        {isLoading ? (
          <>
            <LoadingSpinner />
            <span>Sintetizando...</span>
          </>
        ) : (
          <>
            <span>Sintetizar con la Naturaleza</span>
            <ArrowRightIcon className="w-5 h-5 ml-2" />
          </>
        )}
      </button>
    </div>
  );
};

export default ProblemStep;