import { createContext, useContext, useState, ReactNode } from 'react';
import { AuthState, UserRole } from '@/types';
import { getSubAdminByEmail, addSubAdmin, getUserByEmail, addUser } from '@/data/mockData';

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: UserRole) => boolean;
  signup: (name: string, email: string, password: string, phone?: string) => boolean;
  signupUser: (name: string, email: string, phone: string, password: string) => boolean;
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
    
    if (role === 'subadmin') {
      const subAdmin = getSubAdminByEmail(email);
      if (subAdmin && subAdmin.password === password) {
        setAuthState({
          isAuthenticated: true,
          role: 'subadmin',
          userId: subAdmin.id,
          email,
        });
        return true;
      }
    }

    if (role === 'user') {
      const user = getUserByEmail(email);
      if (user && user.password === password) {
        setAuthState({
          isAuthenticated: true,
          role: 'user',
          userId: user.id,
          email,
        });
        return true;
      }
    }
    
    return false;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    // Check if email already exists
    const existingAdmin = getSubAdminByEmail(email);
    if (existingAdmin) {
      return false;
    }

    // Create new sub admin
    const newSubAdmin = {
      id: `sub-${Date.now()}`,
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    addSubAdmin(newSubAdmin);

    // Auto login after signup
    setAuthState({
      isAuthenticated: true,
      role: 'subadmin',
      userId: newSubAdmin.id,
      email,
    });

    return true;
  };

  const signupUser = (name: string, email: string, phone: string, password: string): boolean => {
    // Check if email already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
      return false;
    }

    // Create new user
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email,
      phone,
      password,
      createdAt: new Date().toISOString(),
      totalTicketsPurchased: 0,
      totalSpent: 0,
    };

    addUser(newUser);

    // Auto login after signup
    setAuthState({
      isAuthenticated: true,
      role: 'user',
      userId: newUser.id,
      email,
    });

    return true;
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
    <AuthContext.Provider value={{ ...authState, login, signup, signupUser, logout }}>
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
