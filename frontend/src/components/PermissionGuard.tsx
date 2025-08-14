import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Permission, canAccess } from '../utils/permissions';
import { Alert, Box, CircularProgress } from '@mui/material';
import permissionService from '../services/permissionService';

interface PermissionGuardProps {
  permission?: Permission;
  module?: string;
  permissionType?: 'read' | 'write' | 'delete' | 'admin';
  children: React.ReactNode;
  fallback?: React.ReactNode;
  showError?: boolean;
  errorMessage?: string;
  loading?: React.ReactNode;
}

/**
 * Permission Guard Component
 * Conditionally renders children based on user permissions
 * Supports both legacy permission system and database-driven permissions
 */
export const PermissionGuard: React.FC<PermissionGuardProps> = ({
  permission,
  module,
  permissionType = 'read',
  children,
  fallback = null,
  showError = false,
  errorMessage = 'You do not have permission to access this feature.',
  loading = <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}><CircularProgress size={20} /></Box>
}) => {
  const { user } = useAuth();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkPermission = async () => {
      if (!user) {
        setHasAccess(false);
        setIsLoading(false);
        return;
      }

      try {
        let access = false;

        // Check legacy permission system first
        if (permission) {
          access = canAccess(user, permission);
        }
        
        // Check database permission system if module is specified
        if (!access && module && user.role) {
          access = await permissionService.hasPermission(user.role, module, permissionType);
        }

        setHasAccess(access);
      } catch (error) {
        console.error('Error checking permissions:', error);
        // Fallback to legacy system on error
        if (permission) {
          setHasAccess(canAccess(user, permission));
        } else {
          setHasAccess(false);
        }
      } finally {
        setIsLoading(false);
      }
    };

    checkPermission();
  }, [user, permission, module, permissionType]);

  if (isLoading) {
    return <>{loading}</>;
  }

  if (!hasAccess) {
    if (showError) {
      return (
        <Box sx={{ p: 2 }}>
          <Alert severity="warning">
            {errorMessage}
          </Alert>
        </Box>
      );
    }
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

interface MultiplePermissionsGuardProps {
  permissions: Permission[];
  mode?: 'all' | 'any'; // 'all' requires all permissions, 'any' requires at least one
  children: React.ReactNode;
  fallback?: React.ReactNode;
  showError?: boolean;
  errorMessage?: string;
}

/**
 * Multiple Permissions Guard Component
 * Conditionally renders children based on multiple user permissions
 */
export const MultiplePermissionsGuard: React.FC<MultiplePermissionsGuardProps> = ({
  permissions,
  mode = 'any',
  children,
  fallback = null,
  showError = false,
  errorMessage = 'You do not have the required permissions to access this feature.'
}) => {
  const { user } = useAuth();

  const hasAccess = mode === 'all' 
    ? permissions.every(permission => canAccess(user, permission))
    : permissions.some(permission => canAccess(user, permission));

  if (!hasAccess) {
    if (showError) {
      return (
        <Box sx={{ p: 2 }}>
          <Alert severity="warning">
            {errorMessage}
          </Alert>
        </Box>
      );
    }
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

interface RoleGuardProps {
  roles: string[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
  showError?: boolean;
  errorMessage?: string;
}

/**
 * Role Guard Component
 * Conditionally renders children based on user role
 */
export const RoleGuard: React.FC<RoleGuardProps> = ({
  roles,
  children,
  fallback = null,
  showError = false,
  errorMessage = 'You do not have the required role to access this feature.'
}) => {
  const { user } = useAuth();

  if (!roles.includes(user?.role || '')) {
    if (showError) {
      return (
        <Box sx={{ p: 2 }}>
          <Alert severity="warning">
            {errorMessage}
          </Alert>
        </Box>
      );
    }
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default PermissionGuard;
