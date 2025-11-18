import React, { useState, useEffect } from 'react';
import { SynthesisResponse } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { ImageIcon, LayersIcon, ArrowRightIcon } from './Icons';
import { generateGeometricInspirationImage } from '../services/geminiService';

interface BenyusLevelCardProps {
  level: string;
  description: string;
}

const BenyusLevelCard: React.FC<BenyusLevelCardProps> = ({ level, description }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchImage = async () => {
      if (!description) {
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      try {
        const url = await generateGeometricInspirationImage(description);
        if (isMounted) {
          setImageUrl(url);
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchImage();

    return () => {
      isMounted = false;
    };
  }, [description]);

  return (
    <div className="bg-brand-gray/30 p-4 rounded-lg shadow-md h-full flex flex-col">
      <div className="w-full aspect-square bg-black/20 rounded-md flex items-center justify-center overflow-hidden mb-4 border border-brand-gray/50">
        {isLoading ? (
          <div className="text-center text-gray-400">
            <LoadingSpinner />
            <p className="text-xs mt-2">Generando inspiración...</p>
          </div>
        ) : imageUrl ? (
          <img src={imageUrl} alt={`Inspiración geométrica para ${level}`} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-gray-500 p-4">
            <ImageIcon className="w-8 h-8 mx-auto mb-2" />
            <p className="text-xs">No se pudo cargar la imagen.</p>
          </div>
        )}
      </div>
      <div>
        <h4 className="text-lg font-bold text-brand-secondary mb-2">Nivel: {level}</h4>
        <p className="text-gray-300 text-sm">{description}</p>
      </div>
    </div>
  );
};


interface VisualizationStepProps {
  synthesis: SynthesisResponse;
  imageUrl: string | null;
  onGenerateImage: () => void;
  onNext: () => void;
  isLoading: boolean;
}

const VisualizationStep: React.FC<VisualizationStepProps> = ({ synthesis, imageUrl, onGenerateImage, onNext, isLoading }) => {
  return (
    <div className="animate-fade-in-up space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-center text-white mb-6">3. Visualización Conceptual y Análisis</h2>
        <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Image Section */}
            <div className="lg:col-span-3 flex flex-col items-center space-y-4">
                <div className="w-full aspect-video bg-black/20 rounded-lg flex items-center justify-center overflow-hidden border-2 border-brand-gray/50">
                    {isLoading && !imageUrl ? (
                        <div className="text-center text-gray-300">
                            <LoadingSpinner/>
                            <p className="mt-2">Generando imagen... Esto puede tardar un momento.</p>
                        </div>
                    ) : imageUrl ? (
                        <img src={imageUrl} alt="Visualización del concepto arquitectónico" className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-center text-gray-400 p-8">
                           <ImageIcon className="w-16 h-16 mx-auto mb-4"/>
                           <p>La visualización de tu concepto aparecerá aquí.</p>
                        </div>
                    )}
                </div>
                <button
                    onClick={onGenerateImage}
                    disabled={isLoading}
                    className="flex items-center justify-center w-full max-w-xs px-6 py-3 bg-brand-secondary text-brand-dark font-bold rounded-lg shadow-lg hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
                >
                    {isLoading ? (
                        <>
                            <LoadingSpinner/>
                            <span>Creando...</span>
                        </>
                    ) : (
                         <>
                            <ImageIcon className="w-5 h-5 mr-2" />
                            <span>{imageUrl ? 'Crear Otra Imagen' : 'Crear Imagen'}</span>
                         </>
                    )}
                </button>
            </div>

            {/* Benyus Levels Section */}
            <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center mb-1">
                   <LayersIcon className="w-7 h-7 text-brand-secondary mr-3"/>
                   <h3 className="text-2xl font-semibold text-white">Inspiración Geométrica</h3>
                </div>
                <p className="text-sm text-gray-400 -mt-1 mb-3">Abstracciones geométricas de los niveles de biomimética para inspirar el diseño.</p>
                <div className="grid grid-cols-1 gap-4">
                    <BenyusLevelCard level="Forma" description={synthesis.benyusLevels.form} />
                    <BenyusLevelCard level="Proceso" description={synthesis.benyusLevels.process} />
                    <BenyusLevelCard level="Ecosistema" description={synthesis.benyusLevels.ecosystem} />
                </div>
            </div>
        </div>
      </div>
      
      <div className="text-center pt-8">
        <button
          onClick={onNext}
          disabled={!imageUrl || isLoading}
          className="flex items-center justify-center px-8 py-3 mx-auto bg-brand-primary text-white font-bold rounded-lg shadow-lg hover:bg-green-700 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
        >
          <ArrowRightIcon className="w-5 h-5 mr-2" />
          <span>Ver Reporte Final</span>
        </button>
        {!imageUrl && <p className="text-xs text-gray-500 mt-2">
            Primero debes generar una imagen para poder continuar.
        </p>}
      </div>
    </div>
  );
};

export default VisualizationStep;
