import { createContext, useContext, useState, ReactNode } from 'react';
import { AuthState, UserRole } from '@/types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    role: 'guest',
    userId: null,
    email: null,
  });

  const login = (email: string, password: string, role: UserRole): boolean => {
    // Mock authentication - in production, this would call an API
    if (role === 'superadmin' && email === 'admin@ticketapp.com' && password === 'admin123') {
      setAuthState({
        isAuthenticated: true,
        role: 'superadmin',
        userId: 'super-1',
        email,
      });
      return true;
    }
    
    if (role === 'subadmin' && email === 'subadmin@ticketapp.com' && password === 'sub123') {
      setAuthState({
        isAuthenticated: true,
        role: 'subadmin',
        userId: 'sub-1',
        email,
      });
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setAuthState({
      isAuthenticated: false,
      role: 'guest',
      userId: null,
      email: null,
    });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
