import React, { useState, useEffect } from 'react';
import { getEntries } from '../utils/localStorage';
import { StoredEntry } from '../types';
import { XMarkIcon, ArchiveBoxIcon } from './Icons';

interface DatabaseModalProps {
  onClose: () => void;
}

const DatabaseModal: React.FC<DatabaseModalProps> = ({ onClose }) => {
  const [entries, setEntries] = useState<StoredEntry[]>([]);

  useEffect(() => {
    setEntries(getEntries());
  }, []);

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="db-title"
    >
      <div 
        className="bg-brand-dark border border-brand-gray/50 rounded-lg shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col relative animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-brand-gray/50 flex-shrink-0">
            <div className="flex items-center gap-3">
                <ArchiveBoxIcon className="w-7 h-7 text-brand-secondary"/>
                <h2 id="db-title" className="text-2xl font-bold text-white">Casos de Estudio Guardados</h2>
            </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Cerrar base de datos"
          >
            <XMarkIcon className="w-8 h-8" />
          </button>
        </header>

        <main className="p-6 overflow-y-auto flex-grow">
          {entries.length > 0 ? (
            <div className="space-y-4">
              {entries.map((entry) => (
                <details key={entry.id} className="bg-brand-gray/30 p-4 rounded-lg transition hover:bg-brand-gray/50 open:bg-brand-gray/40">
                  <summary className="font-semibold text-lg text-brand-light list-none flex justify-between items-center cursor-pointer">
                    <span className="flex-grow pr-4">{entry.problem}</span>
                    <span className="text-sm text-gray-400 flex-shrink-0">{entry.timestamp}</span>
                  </summary>
                  <div className="mt-4 pt-4 border-t border-brand-gray/50 text-gray-300 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4 items-start">
                      <img src={entry.imageUrl} alt="Visualización conceptual" className="rounded-md w-full object-cover"/>
                      <div>
                        <h4 className="font-bold text-brand-secondary">Concepto Arquitectónico</h4>
                        <p className="font-semibold">{entry.synthesis.architecturalConcept.name}</p>
                        <p className="text-sm">{entry.synthesis.architecturalConcept.description}</p>
                      </div>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-400 h-full flex flex-col items-center justify-center">
                <ArchiveBoxIcon className="w-16 h-16 text-gray-600 mb-4"/>
                <h3 className="text-xl font-semibold">No hay casos guardados.</h3>
                <p>Completa un ciclo de diseño para que aparezca aquí.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DatabaseModal;
