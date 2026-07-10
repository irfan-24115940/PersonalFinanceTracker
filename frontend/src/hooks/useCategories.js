import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const useCategories = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useCategories must be used within an AppProvider');
  }
  return context;
};
