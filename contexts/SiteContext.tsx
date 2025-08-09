import React, { createContext, useState, useContext, ReactNode } from 'react';

interface SiteContextType {
  maintenanceMode: boolean;
  setMaintenanceMode: (mode: boolean) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <SiteContext.Provider value={{ maintenanceMode, setMaintenanceMode }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (context === undefined) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
};
