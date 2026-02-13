import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Deployment {
  id: string;
  projectName: string;
  status: 'running' | 'building' | 'failed';
  port: number;
  liveUrl: string;
  createdAt: Date;
  logs?: string[];
}

interface User {
  id: string;
  name: string;
  email: string;
}

interface AppContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  deployments: Deployment[];
  addDeployment: (projectName: string, file: File) => Promise<void>;
  deleteDeployment: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [deployments, setDeployments] = useState<Deployment[]>([
    {
      id: '1',
      projectName: 'portfolio-website',
      status: 'running',
      port: 3001,
      liveUrl: 'https://portfolio-website.devdeploy.app',
      createdAt: new Date('2026-02-10'),
      logs: ['Starting deployment...', 'Building Docker container...', 'Deployment successful!']
    },
    {
      id: '2',
      projectName: 'react-dashboard',
      status: 'running',
      port: 3002,
      liveUrl: 'https://react-dashboard.devdeploy.app',
      createdAt: new Date('2026-02-11'),
      logs: ['Starting deployment...', 'Building Docker container...', 'Deployment successful!']
    },
    {
      id: '3',
      projectName: 'landing-page',
      status: 'building',
      port: 3003,
      liveUrl: 'https://landing-page.devdeploy.app',
      createdAt: new Date('2026-02-13'),
      logs: ['Starting deployment...', 'Building Docker container...']
    }
  ]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login
    if (email && password) {
      setUser({
        id: '1',
        name: 'John Doe',
        email: email
      });
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Mock registration
    if (name && email && password) {
      setUser({
        id: '1',
        name: name,
        email: email
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const addDeployment = async (projectName: string, file: File): Promise<void> => {
    const newDeployment: Deployment = {
      id: Date.now().toString(),
      projectName,
      status: 'building',
      port: 3000 + deployments.length + 1,
      liveUrl: `https://${projectName}.devdeploy.app`,
      createdAt: new Date(),
      logs: [
        'Starting deployment...',
        'Extracting project files...',
        'Building Docker container...',
        'Configuring NGINX reverse proxy...'
      ]
    };

    setDeployments(prev => [...prev, newDeployment]);

    // Simulate deployment process
    setTimeout(() => {
      setDeployments(prev => prev.map(d => 
        d.id === newDeployment.id 
          ? { ...d, status: 'running', logs: [...(d.logs || []), 'Deployment successful!', `Live at: ${d.liveUrl}`] }
          : d
      ));
    }, 3000);
  };

  const deleteDeployment = (id: string) => {
    setDeployments(prev => prev.filter(d => d.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        deployments,
        addDeployment,
        deleteDeployment
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
