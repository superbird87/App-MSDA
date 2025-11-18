import { GoogleGenAI, Type } from "@google/genai";
import { SynthesisResponse } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    biologicalSystem: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        description: { type: Type.STRING },
        imageSearchQuery: { type: Type.STRING, description: "Una consulta de búsqueda concisa para una fotografía de alta calidad del organismo o sistema." },
      },
      required: ['name', 'description', 'imageSearchQuery'],
    },
    biologicalModel: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        description: { type: Type.STRING },
        imageSearchQuery: { type: Type.STRING, description: "Una consulta de búsqueda para un diagrama o visualización abstracta del principio biológico." },
      },
      required: ['name', 'description', 'imageSearchQuery'],
    },
    architecturalConcept: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        description: { type: Type.STRING },
      },
      required: ['name', 'description'],
    },
    architecturalPrecedent: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING, description: "El nombre de un edificio o proyecto arquitectónico real que sirva como referente." },
        description: { type: Type.STRING, description: "Una breve descripción de por qué es un referente relevante para el concepto." },
        imageSearchQuery: { type: Type.STRING, description: "Una consulta de búsqueda para una fotografía del referente arquitectónico." },
      },
      required: ['name', 'description', 'imageSearchQuery'],
    },
    benyusLevels: {
      type: Type.OBJECT,
      properties: {
        form: { type: Type.STRING },
        process: { type: Type.STRING },
        ecosystem: { type: Type.STRING },
      },
      required: ['form', 'process', 'ecosystem'],
    },
  },
  required: ['biologicalSystem', 'biologicalModel', 'architecturalConcept', 'architecturalPrecedent', 'benyusLevels'],
};


export const getSynthesis = async (problem: string): Promise<SynthesisResponse> => {
  const systemInstruction = `Eres un experto mundial en arquitectura biomimética y biología, con un profundo conocimiento de los niveles de biomimética de Janine Benyus. Tu enfoque es académico y riguroso. Tu objetivo es guiar a un arquitecto en su proceso de diseño, proporcionando análisis argumentativos basados en investigación, claros, estructurados e inspiradores en español.`;

  const userPrompt = `
    Problema Arquitectónico: "${problem}"

    Basado en este problema, realiza un análisis profundo y genera una respuesta estructurada:
    1.  Búsqueda Biológica: Identifica un organismo o sistema natural que haya resuelto un problema análogo de forma excepcional.
    2.  Definición del Sistema Biológico: Describe en detalle el sistema biológico, proporcionando un comentario analítico sobre su relevancia.
    3.  Definición del Modelo Biológico: Abstrae los principios y mecanismos clave en un modelo funcional emulable, explicando su potencial.
    4.  Conceptualización Arquitectónica: Traduce el modelo biológico a un concepto arquitectónico aplicable y bien argumentado.
    5.  Referente Arquitectónico: Identifica un proyecto arquitectónico existente que emplee un principio similar. Describe su conexión con el concepto y por qué es relevante.
    6.  Análisis de Niveles de Janine Benyus: Clasifica la propuesta según los tres niveles de biomimética (Forma, Proceso, Ecosistema), con una justificación robusta para cada nivel.
    7.  Consultas de Búsqueda de Imagen: Para el sistema biológico, el modelo y el referente, proporciona una consulta de búsqueda de imagen precisa y en inglés para obtener una visualización representativa.

    Devuelve el resultado exclusivamente en el formato JSON especificado.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as SynthesisResponse;

  } catch (error) {
    console.error("Error generating synthesis:", error);
    throw new Error("No se pudo generar la síntesis. Por favor, intente de nuevo.");
  }
};

export const generateRealImage = async (query: string, type: 'photo' | 'architectural'): Promise<string> => {
  const imagePrompt = type === 'photo' 
    ? `Una fotografía de alta calidad y fotorrealista de: "${query}". La imagen debe parecer una foto de enciclopedia o de National Geographic, con iluminación natural y detalles nítidos.`
    : `Una fotografía arquitectónica de alta calidad de un edificio que representa: "${query}". Enfoque en la luz, la textura y la composición.`;

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: imagePrompt,
      config: {
        numberOfImages: 1,
        aspectRatio: '16:9',
        outputMimeType: 'image/jpeg',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
    } else {
      throw new Error("No image was generated from query.");
    }
  } catch (error) {
    console.error(`Error generating real image for query "${query}":`, error);
    throw new Error("No se pudo generar la imagen del referente.");
  }
};


export const generateConceptImage = async (concept: string): Promise<string> => {
  const imagePrompt = `Crea una imagen arquitectónica conceptual y fotorrealista que represente esta idea biomimética: "${concept}". La imagen debe ser estéticamente atractiva, innovadora y mostrar una clara integración entre el edificio y la naturaleza. Enfoque en detalles de alta calidad y una iluminación dramática.`;

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: imagePrompt,
      config: {
        numberOfImages: 1,
        aspectRatio: '16:9',
        outputMimeType: 'image/jpeg',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
    } else {
      throw new Error("No image was generated.");
    }
  } catch (error) {
    console.error("Error generating concept image:", error);
    throw new Error("No se pudo generar la imagen conceptual. Por favor, intente de nuevo.");
  }
};

export const generateGeometricInspirationImage = async (description: string): Promise<string> => {
  const imagePrompt = `Abstracción geométrica 2D, inspiración para diseño arquitectónico. Estilo de dibujo técnico, líneas limpias, blanco y negro, basado en el concepto: "${description}".`;

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: imagePrompt,
      config: {
        numberOfImages: 1,
        aspectRatio: '1:1', // Square aspect ratio for diagrams
        outputMimeType: 'image/jpeg',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
    } else {
      throw new Error("No geometric image was generated.");
    }
  } catch (error) {
    console.error(`Error generating geometric image for description "${description}":`, error);
    throw new Error("No se pudo generar la imagen de inspiración geométrica.");
  }
};
