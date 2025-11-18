import React, { useState, useEffect } from 'react';
import { generateRealImage } from '../services/geminiService';
import { LoadingSpinner } from './LoadingSpinner';
import { BuildingIcon, ModelIcon, BiologyIcon } from './Icons';

interface InfoCardWithImageProps {
  title: string;
  name: string;
  description: string;
  imageQuery: string;
  imageType: 'photo' | 'architectural';
  isCompact?: boolean;
}

const InfoCardWithImage: React.FC<InfoCardWithImageProps> = ({ title, name, description, imageQuery, imageType, isCompact = false }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchImage = async () => {
      if (!imageQuery) {
        setIsLoading(false);
        setError("No image query provided.");
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const url = await generateRealImage(imageQuery, imageType);
        if (isMounted) {
          setImageUrl(url);
        }
      } catch (e) {
        if (isMounted) {
          setError("No se pudo cargar la imagen.");
        }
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
  }, [imageQuery, imageType]);

  const Icon = title.includes('Sistema') ? BiologyIcon : title.includes('Modelo') ? ModelIcon : BuildingIcon;

  return (
    <div className={`bg-brand-gray/30 rounded-lg shadow-lg overflow-hidden flex flex-col h-full ${isCompact ? 'backdrop-blur-sm' : ''}`}>
      <div className="aspect-video w-full bg-black/20 flex items-center justify-center">
        {isLoading && (
            <div className="text-center">
                <LoadingSpinner />
                <p className="text-xs text-gray-400 mt-2">Cargando imagen...</p>
            </div>
        )}
        {error && <p className="text-xs text-red-400 px-4 text-center">{error}</p>}
        {imageUrl && <img src={imageUrl} alt={name} className="w-full h-full object-cover" />}
      </div>
      <div className="p-4 md:p-5 flex-grow flex flex-col">
        <h4 className="text-sm font-semibold text-brand-secondary uppercase tracking-wider mb-2 flex items-center">
          <Icon className="w-4 h-4 mr-2" />
          {title}
        </h4>
        <p className={`font-bold text-white ${isCompact ? 'text-base' : 'text-lg'} mb-2`}>{name}</p>
        <p className={`text-gray-300 leading-relaxed ${isCompact ? 'text-sm' : 'text-base'}`}>{description}</p>
      </div>
    </div>
  );
};

export default InfoCardWithImage;
