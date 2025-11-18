export interface SynthesisResponse {
  biologicalSystem: {
    name: string;
    description: string;
    imageSearchQuery: string;
  };
  biologicalModel: {
    name: string;
    description: string;
    imageSearchQuery: string;
  };
  architecturalConcept: {
    name: string;
    description: string;
  };
  architecturalPrecedent: {
    name: string;
    description: string;
    imageSearchQuery: string;
  };
  benyusLevels: {
    form: string;
    process: string;
    ecosystem: string;
  };
}

export enum AppStep {
  PROBLEM_DEFINITION = 1,
  SYNTHESIS_DISPLAY = 2,
  VISUALIZATION = 3,
  REPORT = 4,
}

export interface StoredEntry {
  id: string;
  timestamp: string;
  problem: string;
  synthesis: SynthesisResponse;
  imageUrl: string;
}
