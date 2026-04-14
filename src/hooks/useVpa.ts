import { useContext } from 'react';
import { VpaContext } from '../context/VpaContext';

export const useVpa = () => {
  const ctx = useContext(VpaContext);
  if (!ctx) throw new Error('useVpa must be used within VpaProvider');
  return ctx;
};
