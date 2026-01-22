import React, { createContext, useContext, useState, useEffect } from 'react';

interface GuestContextType {
  isGuest: boolean;
  setIsGuest: (isGuest: boolean) => void;
  guestRecipes: any[];
  addGuestRecipe: (recipe: any) => void;
  clearGuestData: () => void;
}

const GuestContext = createContext<GuestContextType | undefined>(undefined);

export function GuestProvider({ children }: { children: React.ReactNode }) {
  const [isGuest, setIsGuest] = useState(false);
  const [guestRecipes, setGuestRecipes] = useState<any[]>([]);

  // Load guest data from localStorage on mount
  useEffect(() => {
    const savedGuestMode = localStorage.getItem('chefiaGuestMode') === 'true';
    const savedRecipes = localStorage.getItem('chefiaGuestRecipes');
    
    setIsGuest(savedGuestMode);
    if (savedRecipes) {
      try {
        setGuestRecipes(JSON.parse(savedRecipes));
      } catch (error) {
        console.error('Failed to parse guest recipes:', error);
      }
    }
  }, []);

  // Save guest mode to localStorage
  const handleSetIsGuest = (value: boolean) => {
    setIsGuest(value);
    localStorage.setItem('chefiaGuestMode', value.toString());
  };

  // Add recipe to guest list
  const addGuestRecipe = (recipe: any) => {
    const updated = [...guestRecipes, recipe];
    setGuestRecipes(updated);
    localStorage.setItem('chefiaGuestRecipes', JSON.stringify(updated));
  };

  // Clear all guest data
  const clearGuestData = () => {
    setIsGuest(false);
    setGuestRecipes([]);
    localStorage.removeItem('chefiaGuestMode');
    localStorage.removeItem('chefiaGuestRecipes');
  };

  return (
    <GuestContext.Provider
      value={{
        isGuest,
        setIsGuest: handleSetIsGuest,
        guestRecipes,
        addGuestRecipe,
        clearGuestData,
      }}
    >
      {children}
    </GuestContext.Provider>
  );
}

export function useGuest() {
  const context = useContext(GuestContext);
  if (context === undefined) {
    throw new Error('useGuest must be used within a GuestProvider');
  }
  return context;
}
