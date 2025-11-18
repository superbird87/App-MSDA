import { StoredEntry, SynthesisResponse } from '../types';

const DB_KEY = 'msda_entries';

export const getEntries = (): StoredEntry[] => {
  try {
    const entriesJson = localStorage.getItem(DB_KEY);
    return entriesJson ? JSON.parse(entriesJson) : [];
  } catch (error) {
    console.error("Error reading from local storage", error);
    return [];
  }
};

interface NewEntry {
  problem: string;
  synthesis: SynthesisResponse;
  imageUrl: string;
}

export const saveEntry = (newEntry: NewEntry): void => {
  try {
    const entries = getEntries();
    const entryToStore: StoredEntry = {
      id: new Date().toISOString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleString('es-ES'),
      ...newEntry,
    };
    entries.unshift(entryToStore); // Add to the beginning
    localStorage.setItem(DB_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error("Error saving to local storage", error);
  }
};
