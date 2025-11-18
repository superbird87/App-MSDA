
import React, { useState, useCallback } from 'react';
import { AppStep, SynthesisResponse } from './types';
import { getSynthesis, generateConceptImage } from './services/geminiService';
import NavigationBar from './components/NavigationBar';
import ProblemStep from './components/ProblemStep';
import SynthesisStep from './components/SynthesisStep';
import VisualizationStep from './components/VisualizationStep';
import ReportStep from './components/ReportStep';
import Footer from './components/Footer';
import BioModal from './components/BioModal';
import DatabaseModal from './components/DatabaseModal';
import { XMarkIcon, ChartIcon } from './components/Icons';

const RadarModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const radarUrl = "https://superbird87.github.io/evc-terc/app_msda_ism_v28.html";
  
  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="radar-title"
    >
      <div 
        className="bg-brand-dark border border-brand-gray/50 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Cerrar"
        >
          <XMarkIcon className="w-8 h-8" />
        </button>

        <div className="p-8 md:p-12 text-center">
            <header className="flex flex-col items-center gap-4 mb-6">
                <ChartIcon className="w-16 h-16 text-brand-secondary" />
                <h2 id="radar-title" className="text-3xl font-bold text-white">Mapa Radar Hexagonal MSDA</h2>
            </header>
            
            <main className="text-gray-300 leading-relaxed space-y-4 mb-8">
                <p>
                  Este permite hacer una evaluación gráfica de arquitectura y espacios públicos a través de la aplicación de la Metodología simbiótica de Diseño Arquitectonico basada en la Teoria del Espacio Receptor Cognitivo (TERC) creada por Luis Frey Zapata.
                </p>
            </main>

            <a
                href={radarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 bg-brand-secondary text-brand-dark font-bold rounded-lg shadow-lg hover:bg-amber-400 transform hover:scale-105 transition-all duration-300"
            >
                Abrir Herramienta de Análisis
            </a>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [step, setStep] = useState<AppStep>(AppStep.PROBLEM_DEFINITION);
  const [problem, setProblem] = useState<string>('');
  const [synthesis, setSynthesis] = useState<SynthesisResponse | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isDbModalOpen, setIsDbModalOpen] = useState(false);
  const [isRadarModalOpen, setIsRadarModalOpen] = useState(false);

  const handleSynthesize = useCallback(async () => {
    if (!problem.trim()) {
      setError('Por favor, describe tu problema arquitectónico.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await getSynthesis(problem);
      setSynthesis(result);
      setStep(AppStep.SYNTHESIS_DISPLAY);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ocurrió un error desconocido.');
    } finally {
      setIsLoading(false);
    }
  }, [problem]);

  const handleGenerateImage = useCallback(async () => {
    if (!synthesis?.architecturalConcept.description) return;
    setIsLoading(true);
    setError(null);
    setImageUrl(null);
    try {
      const result = await generateConceptImage(synthesis.architecturalConcept.description);
      setImageUrl(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ocurrió un error desconocido.');
    } finally {
      setIsLoading(false);
    }
  }, [synthesis]);

  const handleReset = () => {
    setStep(AppStep.PROBLEM_DEFINITION);
    setProblem('');
    setSynthesis(null);
    setImageUrl(null);
    setIsLoading(false);
    setError(null);
  };

  const handleNavigateToStep = (targetStep: AppStep) => {
    if (targetStep < step) {
      setStep(targetStep);
    }
  };

  const renderContent = () => {
    switch (step) {
      case AppStep.PROBLEM_DEFINITION:
        return (
          <ProblemStep
            problem={problem}
            setProblem={setProblem}
            onSynthesize={handleSynthesize}
            isLoading={isLoading}
          />
        );
      case AppStep.SYNTHESIS_DISPLAY:
        return (
          <SynthesisStep
            synthesis={synthesis!}
            onNext={() => setStep(AppStep.VISUALIZATION)}
            originalProblem={problem}
          />
        );
      case AppStep.VISUALIZATION:
        return (
          <VisualizationStep
            synthesis={synthesis!}
            imageUrl={imageUrl}
            onGenerateImage={handleGenerateImage}
            onNext={() => setStep(AppStep.REPORT)}
            isLoading={isLoading}
          />
        );
      case AppStep.REPORT:
        return (
          <ReportStep
            problem={problem}
            synthesis={synthesis!}
            imageUrl={imageUrl!}
            onReset={handleReset}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-brand-light flex flex-col font-sans">
      <NavigationBar 
        currentStep={step} 
        navigateToStep={handleNavigateToStep}
        onOpenBio={() => setIsBioModalOpen(true)}
        onOpenDb={() => setIsDbModalOpen(true)}
        onOpenRadar={() => setIsRadarModalOpen(true)}
      />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center w-full">
        <div className="w-full max-w-6xl mt-8">
          {error && (
            <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded-lg relative mb-6" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          <div key={step} className="animate-fade-in-up">
            {renderContent()}
          </div>
        </div>
      </main>
      <Footer />
      {isBioModalOpen && <BioModal onClose={() => setIsBioModalOpen(false)} />}
      {isDbModalOpen && <DatabaseModal onClose={() => setIsDbModalOpen(false)} />}
      {isRadarModalOpen && <RadarModal onClose={() => setIsRadarModalOpen(false)} />}
    </div>
  );
}

export default App;
