import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Permission, canAccess, getUserRole } from '../utils/permissions';
import permissionService from '../services/permissionService';

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  first_name: string;
  last_name: string;
  full_name: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  hasPermission: (permission: Permission) => boolean;
  hasModuleAccess: (module: string) => Promise<boolean>;
  hasModulePermission: (module: string, permissionType: 'read' | 'write' | 'delete' | 'admin') => Promise<boolean>;
  getUserPermissions: () => Promise<string[]>;
  getUserRole: () => string;
  isAdmin: () => boolean;
  isManager: () => boolean;
  isUser: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const savedUser = localStorage.getItem('mcms_user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Error checking authentication:', error);
        localStorage.removeItem('mcms_user');
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);
      
      // Mock authentication - replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data based on credentials
      let mockUser: User;
      
      if (username === 'admin' && password === 'admin123') {
        mockUser = {
          id: 1,
          username: 'admin',
          email: 'admin@company.com',
          role: 'admin',
          first_name: 'System',
          last_name: 'Administrator',
          full_name: 'System Administrator'
        };
      } else if (username === 'manager' && password === 'manager123') {
        mockUser = {
          id: 2,
          username: 'manager',
          email: 'manager@company.com',
          role: 'manager',
          first_name: 'Production',
          last_name: 'Manager',
          full_name: 'Production Manager'
        };
      } else if (username === 'employee' && password === 'employee123') {
        mockUser = {
          id: 3,
          username: 'employee',
          email: 'employee@company.com',
          role: 'employee',
          first_name: 'Shop',
          last_name: 'Employee',
          full_name: 'Shop Employee'
        };
      } else {
        throw new Error('Invalid credentials');
      }

      setUser(mockUser);
      localStorage.setItem('mcms_user', JSON.stringify(mockUser));
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mcms_user');
  };

  const contextValue: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading,
    hasPermission: (permission: Permission) => canAccess(user, permission),
    hasModuleAccess: async (module: string) => {
      if (!user?.role) return false;
      return await permissionService.canAccessModule(user.role, module);
    },
    hasModulePermission: async (module: string, permissionType: 'read' | 'write' | 'delete' | 'admin') => {
      if (!user?.role) return false;
      return await permissionService.hasPermission(user.role, module, permissionType);
    },
    getUserPermissions: async () => {
      if (!user?.role) return [];
      return await permissionService.mapToFrontendPermissions(user.role);
    },
    getUserRole: () => getUserRole(user),
    isAdmin: () => user?.role === 'admin',
    isManager: () => ['admin', 'manager'].includes(user?.role || ''),
    isUser: () => ['admin', 'manager'].includes(user?.role || ''),
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
