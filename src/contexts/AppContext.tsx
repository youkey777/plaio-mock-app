import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FamilyMember, familyMembers } from '../data/mockData';

interface AppContextType {
  currentUser: FamilyMember;
  setCurrentUser: (user: FamilyMember) => void;
  isAdmin: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FamilyMember>(familyMembers[0]); // デフォルトは父
  
  const isAdmin = currentUser.role === 'admin';

  const value = {
    currentUser,
    setCurrentUser,
    isAdmin
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};