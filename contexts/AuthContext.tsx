
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { User, UserRole, MOCK_USERS } from '../data/users';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  completePayment: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in local storage
    try {
      const storedUser = localStorage.getItem('authUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('authUser');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (role: UserRole) => {
    setLoading(true);
    setTimeout(() => { // Simulate API call
      const userToLogin = MOCK_USERS[role];
      setUser(userToLogin);
      localStorage.setItem('authUser', JSON.stringify(userToLogin));
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  const completePayment = () => {
    if (user) {
      setLoading(true);
      setTimeout(() => { // Simulate API call
        const updatedUser = { ...user, hasPaid: true };
        setUser(updatedUser);
        localStorage.setItem('authUser', JSON.stringify(updatedUser));
        setLoading(false);
      }, 1000);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, completePayment }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};