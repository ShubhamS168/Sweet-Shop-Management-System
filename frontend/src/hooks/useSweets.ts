import { useContext } from 'react';
import { SweetsContext } from '../context/SweetsContext';

export const useSweets = () => {
  const context = useContext(SweetsContext);
  if (!context) {
    throw new Error('useSweets must be used within SweetsProvider');
  }
  return context;
};
