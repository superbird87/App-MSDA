// Add this at the top to inform TypeScript about global variables from CDN
declare const jspdf: any;
declare const html2canvas: any;

import React, { useRef, useState, useEffect } from 'react';
import { SynthesisResponse } from '../types';
import { DownloadIcon, RestartIcon, ShareIcon } from './Icons';
import { LoadingSpinner } from './LoadingSpinner';
import { saveEntry } from '../utils/localStorage';


interface ReportStepProps {
  problem: string;
  synthesis: SynthesisResponse;
  imageUrl: string;
  onReset: () => void;
}

const ReportStep: React.FC<ReportStepProps> = ({ problem, synthesis, imageUrl, onReset }) => {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);

  useEffect(() => {
    // Save the entry to our local "database" when the report is generated
    if (problem && synthesis && imageUrl) {
      saveEntry({ problem, synthesis, imageUrl });
    }
  }, []); // Empty array ensures this runs only once when the component mounts

  const handleDownloadPdf = async () => {
    const reportElement = reportRef.current;
    if (!reportElement) return;

    setIsDownloading(true);
    try {
        const { jsPDF } = jspdf;
        // The background color for html2canvas is set to a dark gray from the theme.
        const canvas = await html2canvas(reportElement, {
            scale: 2, 
            backgroundColor: '#2A2B2A', 
            useCORS: true,
        });
        
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'p',
            unit: 'mm',
            format: 'a4',
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        const imgWidth = pdfWidth;
        const imgHeight = imgWidth / ratio;
        
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;

        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pdfHeight;
        }
        
        pdf.save('reporte-msda.pdf');
    } catch (error) {
        console.error("Error generating PDF:", error);
        alert("Hubo un error al generar el PDF. Por favor, intente de nuevo.");
    } finally {
        setIsDownloading(false);
    }
  };
  
  const handleShare = async () => {
    setShareError(null);
    if (!navigator.share) {
      const textToCopy = `Concepto Arquitectónico MSDA:\n\nProblema: ${problem}\nConcepto: ${synthesis.architecturalConcept.name}\n${synthesis.architecturalConcept.description}`;
      try {
        await navigator.clipboard.writeText(textToCopy);
        alert("¡Resumen copiado al portapapeles!");
      } catch (err) {
        setShareError("No se pudo copiar. La función de compartir no es compatible con este navegador.");
      }
      return;
    }

    setIsSharing(true);
    try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        const file = new File([blob], 'visualizacion-msda.png', { type: blob.type });

        await navigator.share({
            title: `Concepto Arquitectónico MSDA: ${synthesis.architecturalConcept.name}`,
            text: `Explora este concepto de diseño biomimético generado por MSDA para el problema: "${problem}"`,
            files: [file],
        });
    } catch (error) {
        if ((error as Error).name !== 'AbortError') {
             setShareError("No se pudo compartir el contenido.");
        }
    } finally {
        setIsSharing(false);
    }
  };


  return (
    <div className="animate-fade-in-up space-y-8">
        <h2 className="text-3xl font-bold text-center text-white mb-6">4. Reporte Final de Síntesis</h2>
        
        {/* Report Content */}
        <div ref={reportRef} className="bg-brand-gray/30 p-8 rounded-lg shadow-2xl text-white">
            <header className="border-b-2 border-brand-secondary pb-4 mb-6 text-center">
                <h1 className="text-2xl font-bold tracking-wider">Metodología Simbiótica de Diseño Arquitectónico (MSDA)</h1>
                <h2 className="text-xl font-light text-gray-300">Basada en la teoría del Espacio Receptor Cognitivo TERC.</h2>
                <div className="mt-4 text-sm text-gray-400">
                    <p className="font-semibold">LUIS FREY ZAPATA HENAO</p>
                    <p>Arquitecto Magister en Estética. PhD. en Arquitectura</p>
                    <p>luisfreyzapata.arquitecto@gmail.com</p>
                </div>
            </header>

            <main className="space-y-6">
                <section>
                    <h3 className="text-xl font-semibold text-brand-secondary mb-2">1. Problema Arquitectónico</h3>
                    <p className="bg-brand-dark/50 p-3 rounded-md italic">"{problem}"</p>
                </section>
                
                <section>
                    <h3 className="text-xl font-semibold text-brand-secondary mb-2">2. Inspiración Biológica</h3>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-bold text-lg">{synthesis.biologicalSystem.name} (Sistema)</h4>
                            <p className="text-gray-300">{synthesis.biologicalSystem.description}</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg">{synthesis.biologicalModel.name} (Modelo)</h4>
                            <p className="text-gray-300">{synthesis.biologicalModel.description}</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h3 className="text-xl font-semibold text-brand-secondary mb-2">3. Conceptualización Arquitectónica</h3>
                     <div>
                        <h4 className="font-bold text-lg">{synthesis.architecturalConcept.name}</h4>
                        <p className="text-gray-300">{synthesis.architecturalConcept.description}</p>
                    </div>
                </section>
                
                <section>
                    <h3 className="text-xl font-semibold text-brand-secondary mb-2">4. Visualización Conceptual</h3>
                    <img src={imageUrl} alt="Visualización del concepto arquitectónico" className="w-full rounded-lg shadow-lg" />
                </section>

                <section>
                    <h3 className="text-xl font-semibold text-brand-secondary mb-2">5. Análisis - Niveles de Biomimética (Janine Benyus)</h3>
                    <div className="space-y-3">
                        <p><strong className="text-gray-200">Forma:</strong> {synthesis.benyusLevels.form}</p>
                        <p><strong className="text-gray-200">Proceso:</strong> {synthesis.benyusLevels.process}</p>
                        <p><strong className="text-gray-200">Ecosistema:</strong> {synthesis.benyusLevels.ecosystem}</p>
                    </div>
                </section>
            </main>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
             <button
                onClick={handleDownloadPdf}
                disabled={isDownloading}
                className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-brand-secondary text-brand-dark font-bold rounded-lg shadow-lg hover:bg-amber-400 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
            >
                {isDownloading ? (
                    <>
                        <LoadingSpinner/>
                        <span>Descargando...</span>
                    </>
                ) : (
                    <>
                        <DownloadIcon className="w-5 h-5 mr-2" />
                        <span>Descargar Reporte (PDF)</span>
                    </>
                )}
            </button>
            <button
                onClick={handleShare}
                disabled={isSharing}
                className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
            >
                 {isSharing ? (
                    <>
                        <LoadingSpinner/>
                        <span>Compartiendo...</span>
                    </>
                ) : (
                    <>
                        <ShareIcon className="w-5 h-5 mr-2" />
                        <span>Compartir</span>
                    </>
                )}
            </button>
            <button
                onClick={onReset}
                className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:bg-gray-500 transform hover:scale-105 transition-all duration-300"
            >
                <RestartIcon className="w-5 h-5 mr-2" />
                <span>Comenzar de Nuevo</span>
            </button>
        </div>
        {shareError && <p className="text-center text-red-400 text-sm mt-2">{shareError}</p>}
    </div>
  );
};

export default ReportStep;