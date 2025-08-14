import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import permissionService from '../services/permissionService';
import { Permission } from '../utils/permissions';

/**
 * Custom hook for permission checking
 * Provides both legacy and database-driven permission checking
 */
export const usePermissions = () => {
  const { user, hasPermission: legacyHasPermission } = useAuth();
  const [userPermissions, setUserPermissions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPermissions = async () => {
      if (!user?.role) {
        setUserPermissions([]);
        setIsLoading(false);
        return;
      }

      try {
        const permissions = await permissionService.mapToFrontendPermissions(user.role);
        setUserPermissions(permissions);
      } catch (error) {
        console.error('Error loading permissions:', error);
        setUserPermissions([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadPermissions();
  }, [user]);

  const hasPermission = (permission: Permission): boolean => {
    // Check legacy permission system first
    if (legacyHasPermission(permission)) {
      return true;
    }
    
    // Check database permissions
    return userPermissions.includes(permission);
  };

  const hasModuleAccess = async (module: string): Promise<boolean> => {
    if (!user?.role) return false;
    return await permissionService.canAccessModule(user.role, module);
  };

  const hasModulePermission = async (
    module: string, 
    permissionType: 'read' | 'write' | 'delete' | 'admin'
  ): Promise<boolean> => {
    if (!user?.role) return false;
    return await permissionService.hasPermission(user.role, module, permissionType);
  };

  const canRead = (module: string): Promise<boolean> => {
    return hasModulePermission(module, 'read');
  };

  const canWrite = (module: string): Promise<boolean> => {
    return hasModulePermission(module, 'write');
  };

  const canDelete = (module: string): Promise<boolean> => {
    return hasModulePermission(module, 'delete');
  };

  const isAdmin = (module?: string): Promise<boolean> | boolean => {
    if (!module) {
      return user?.role === 'admin';
    }
    return hasModulePermission(module, 'admin');
  };

  const getAccessibleModules = async (): Promise<string[]> => {
    if (!user?.role) return [];
    return await permissionService.getAccessibleModules(user.role);
  };

  return {
    hasPermission,
    hasModuleAccess,
    hasModulePermission,
    canRead,
    canWrite,
    canDelete,
    isAdmin,
    getAccessibleModules,
    userPermissions,
    isLoading,
    user
  };
};

export default usePermissions;
