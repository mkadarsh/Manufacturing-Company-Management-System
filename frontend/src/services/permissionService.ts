/**
 * Permission Service
 * Handles fetching and managing user permissions from the database
 */

import mockPermissionAPI from './mockPermissionAPI';

interface UserPermission {
  id: number;
  role: string;
  module: string;
  permission_type: 'read' | 'write' | 'delete' | 'admin';
  created_at: string;
}

interface PermissionResponse {
  success: boolean;
  data: UserPermission[];
  message?: string;
}

class PermissionService {
  private baseUrl: string;
  private permissionsCache: Map<string, UserPermission[]> = new Map();
  private cacheExpiry: Map<string, number> = new Map();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  constructor() {
    this.baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
  }

  /**
   * Fetch permissions for a specific role from the database
   */
  async getRolePermissions(role: string): Promise<UserPermission[]> {
    const cacheKey = `role_${role}`;
    
    // Check cache first
    if (this.isCacheValid(cacheKey)) {
      return this.permissionsCache.get(cacheKey) || [];
    }

    try {
      // Use mock API for now - replace with actual API call when backend is ready
      const permissions = await mockPermissionAPI.getRolePermissions(role);
      
      // Cache the results
      this.permissionsCache.set(cacheKey, permissions);
      this.cacheExpiry.set(cacheKey, Date.now() + this.CACHE_DURATION);
      return permissions;

      /* 
      // Uncomment this when actual backend API is ready:
      
      const response = await fetch(`${this.baseUrl}/permissions/role/${role}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token') || ''}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: PermissionResponse = await response.json();
      
      if (result.success && result.data) {
        // Cache the results
        this.permissionsCache.set(cacheKey, result.data);
        this.cacheExpiry.set(cacheKey, Date.now() + this.CACHE_DURATION);
        return result.data;
      }

      return [];
      */
    } catch (error) {
      console.error('Error fetching role permissions:', error);
      // Return fallback permissions based on role
      return this.getFallbackPermissions(role);
    }
  }

  /**
   * Check if user has permission for a specific module and action
   */
  async hasPermission(role: string, module: string, permissionType: 'read' | 'write' | 'delete' | 'admin'): Promise<boolean> {
    try {
      // Admin has all permissions
      if (role.toLowerCase() === 'admin') {
        return true;
      }
      
      // Use mock API for now
      return await mockPermissionAPI.hasPermission(role, module, permissionType);
    } catch (error) {
      console.error('Error checking permission:', error);
      // Fallback to local permission check
      const permissions = await this.getRolePermissions(role);
      return permissions.some(perm => 
        perm.module.toLowerCase() === module.toLowerCase() && 
        (perm.permission_type === 'admin' || perm.permission_type === permissionType)
      );
    }
  }

  /**
   * Check if user can access a specific page/module
   */
  async canAccessModule(role: string, module: string): Promise<boolean> {
    try {
      // Admin has access to all modules
      if (role.toLowerCase() === 'admin') {
        return true;
      }
      
      // Use mock API for now
      return await mockPermissionAPI.canAccessModule(role, module);
    } catch (error) {
      console.error('Error checking module access:', error);
      // Fallback to local permission check
      const permissions = await this.getRolePermissions(role);
      return permissions.some(perm => 
        perm.module.toLowerCase() === module.toLowerCase()
      );
    }
  }

  /**
   * Get all modules a role has access to
   */
  async getAccessibleModules(role: string): Promise<string[]> {
    const permissions = await this.getRolePermissions(role);
    
    return Array.from(new Set(permissions.map(perm => perm.module)));
  }

  /**
   * Map database permissions to frontend permission system
   */
  async mapToFrontendPermissions(role: string): Promise<string[]> {
    const permissions = await this.getRolePermissions(role);
    const frontendPermissions: string[] = [];

    permissions.forEach(perm => {
      const module = perm.module.toLowerCase();
      const type = perm.permission_type;

      // Map database permissions to frontend permission names
      switch (module) {
        case 'users':
          if (type === 'read') frontendPermissions.push('view_users');
          if (type === 'write') frontendPermissions.push('create_users', 'edit_users');
          if (type === 'delete') frontendPermissions.push('delete_users');
          if (type === 'admin') frontendPermissions.push('manage_users', 'view_users', 'create_users', 'edit_users', 'delete_users');
          break;
        
        case 'production':
          if (type === 'read') frontendPermissions.push('view_production', 'view_production_reports');
          if (type === 'write') frontendPermissions.push('create_production', 'edit_production');
          if (type === 'delete') frontendPermissions.push('delete_production');
          if (type === 'admin') frontendPermissions.push('manage_production', 'view_production', 'create_production', 'edit_production', 'delete_production', 'view_production_reports');
          break;
        
        case 'inventory':
          if (type === 'read') frontendPermissions.push('view_inventory', 'view_stocks');
          if (type === 'write') frontendPermissions.push('create_inventory', 'edit_inventory', 'stock_operations');
          if (type === 'delete') frontendPermissions.push('delete_inventory');
          if (type === 'admin') frontendPermissions.push('manage_inventory', 'view_inventory', 'create_inventory', 'edit_inventory', 'delete_inventory', 'stock_operations', 'view_stocks');
          break;
        
        case 'purchase':
          if (type === 'read') frontendPermissions.push('view_purchase');
          if (type === 'write') frontendPermissions.push('create_purchase', 'edit_purchase', 'approve_purchase');
          if (type === 'delete') frontendPermissions.push('delete_purchase');
          if (type === 'admin') frontendPermissions.push('manage_purchase', 'view_purchase', 'create_purchase', 'edit_purchase', 'delete_purchase', 'approve_purchase');
          break;
        
        case 'sales':
          if (type === 'read') frontendPermissions.push('view_invoices', 'view_credits', 'view_debits', 'view_orders');
          if (type === 'write') frontendPermissions.push('create_invoices', 'edit_invoices', 'create_orders', 'edit_orders');
          if (type === 'delete') frontendPermissions.push('delete_invoices', 'delete_orders');
          if (type === 'admin') frontendPermissions.push('manage_invoices', 'view_invoices', 'create_invoices', 'edit_invoices', 'delete_invoices', 'manage_credits', 'view_credits', 'view_debits', 'manage_orders', 'view_orders', 'create_orders', 'edit_orders', 'delete_orders', 'process_orders');
          break;
        
        case 'accounts':
          if (type === 'read') frontendPermissions.push('view_accounts', 'view_financial_reports');
          if (type === 'write') frontendPermissions.push('edit_accounts');
          if (type === 'admin') frontendPermissions.push('manage_accounts', 'view_accounts', 'view_financial_reports');
          break;
        
        case 'employees':
          if (type === 'read') frontendPermissions.push('view_employees');
          if (type === 'write') frontendPermissions.push('create_employees', 'edit_employees');
          if (type === 'delete') frontendPermissions.push('delete_employees');
          if (type === 'admin') frontendPermissions.push('manage_employees', 'view_employees', 'create_employees', 'edit_employees', 'delete_employees');
          break;
        
        case 'salary':
          if (type === 'read') frontendPermissions.push('view_salary');
          if (type === 'write') frontendPermissions.push('manage_salary');
          if (type === 'admin') frontendPermissions.push('manage_salary', 'view_salary');
          break;
        
        case 'delivery':
          if (type === 'read') frontendPermissions.push('view_delivery');
          if (type === 'write') frontendPermissions.push('create_delivery', 'edit_delivery');
          if (type === 'admin') frontendPermissions.push('manage_delivery', 'view_delivery', 'create_delivery', 'edit_delivery');
          break;
        
        case 'reports':
          if (type === 'read') frontendPermissions.push('view_reports');
          if (type === 'write') frontendPermissions.push('generate_reports', 'export_data');
          if (type === 'admin') frontendPermissions.push('view_reports', 'generate_reports', 'export_data');
          break;

        default:
          // Handle dashboard access
          if (module === 'dashboard' || type !== 'delete') {
            frontendPermissions.push('view_dashboard');
          }
          break;
      }
    });

    // Always add dashboard permission for authenticated users
    if (!frontendPermissions.includes('view_dashboard')) {
      frontendPermissions.push('view_dashboard');
    }

    return Array.from(new Set(frontendPermissions)); // Remove duplicates
  }

  /**
   * Check cache validity
   */
  private isCacheValid(cacheKey: string): boolean {
    const expiry = this.cacheExpiry.get(cacheKey);
    return expiry ? Date.now() < expiry : false;
  }

  /**
   * Fallback permissions when database is unavailable
   */
  private getFallbackPermissions(role: string): UserPermission[] {
    const fallbackPermissions: UserPermission[] = [];
    const timestamp = new Date().toISOString();

    switch (role.toLowerCase()) {
      case 'admin':
        [
          'users', 'production', 'inventory', 'purchase', 'sales', 
          'accounts', 'employees', 'salary', 'delivery', 'reports'
        ].forEach((module, index) => {
          fallbackPermissions.push({
            id: index + 1,
            role: 'admin',
            module,
            permission_type: 'admin',
            created_at: timestamp
          });
        });
        break;

      case 'manager':
        [
          'production', 'inventory', 'purchase', 'sales', 
          'accounts', 'delivery', 'reports'
        ].forEach((module, index) => {
          fallbackPermissions.push({
            id: index + 1,
            role: 'manager',
            module,
            permission_type: 'write',
            created_at: timestamp
          });
        });
        break;

      case 'employee':
        ['production', 'inventory', 'reports'].forEach((module, index) => {
          fallbackPermissions.push({
            id: index + 1,
            role: 'employee',
            module,
            permission_type: index === 0 ? 'write' : 'read', // production: write, others: read
            created_at: timestamp
          });
        });
        break;

      default:
        // Guest or unknown role gets minimal permissions
        fallbackPermissions.push({
          id: 1,
          role: role,
          module: 'dashboard',
          permission_type: 'read',
          created_at: timestamp
        });
        break;
    }

    return fallbackPermissions;
  }

  /**
   * Clear permissions cache
   */
  clearCache(): void {
    this.permissionsCache.clear();
    this.cacheExpiry.clear();
  }

  /**
   * Clear cache for specific role
   */
  clearRoleCache(role: string): void {
    const cacheKey = `role_${role}`;
    this.permissionsCache.delete(cacheKey);
    this.cacheExpiry.delete(cacheKey);
  }
}

export const permissionService = new PermissionService();
export default permissionService;
