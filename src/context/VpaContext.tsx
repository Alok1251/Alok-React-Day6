import { createContext, useState } from 'react';
import type { VpaItem } from '../types/vpa';

interface VpaContextType {
  selectedVpa: VpaItem | null;
  setSelectedVpa: (vpa: VpaItem) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const VpaContext = createContext<VpaContextType | null>(null);

const SESSION_KEY = 'selectedVpa';

export const VpaProvider = ({ children }: { children: React.ReactNode }) => {
  const [selectedVpa, setSelectedVpaState] = useState<VpaItem | null>(() => {
    const stored = sessionStorage.getItem(SESSION_KEY);
    return stored ? (JSON.parse(stored) as VpaItem) : null;
  });

  const setSelectedVpa = (vpa: VpaItem) => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(vpa));
    setSelectedVpaState(vpa);
  };

  return (
    <VpaContext.Provider value={{ selectedVpa, setSelectedVpa }}>
      {children}
    </VpaContext.Provider>
  );
};
