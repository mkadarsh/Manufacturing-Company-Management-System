/**
 * Mock API Service for Permissions
 * This file simulates the backend API for permission management
 * Replace this with actual API calls when backend is implemented
 */

interface UserPermission {
  id: number;
  role: string;
  module: string;
  permission_type: 'read' | 'write' | 'delete' | 'admin';
  created_at: string;
}

// Mock database permissions data
const mockPermissions: UserPermission[] = [
  // Admin permissions - full access to all modules
  { id: 1, role: 'admin', module: 'users', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 2, role: 'admin', module: 'production', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 3, role: 'admin', module: 'inventory', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 4, role: 'admin', module: 'purchase', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 5, role: 'admin', module: 'sales', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 6, role: 'admin', module: 'accounts', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 7, role: 'admin', module: 'employees', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 8, role: 'admin', module: 'salary', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 9, role: 'admin', module: 'delivery', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 10, role: 'admin', module: 'reports', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 11, role: 'admin', module: 'dashboard', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 12, role: 'admin', module: 'settings', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },
  { id: 13, role: 'admin', module: 'system', permission_type: 'admin', created_at: '2025-01-01T00:00:00Z' },

  // Manager permissions - write access to most modules
  { id: 14, role: 'manager', module: 'production', permission_type: 'write', created_at: '2025-01-01T00:00:00Z' },
  { id: 15, role: 'manager', module: 'inventory', permission_type: 'write', created_at: '2025-01-01T00:00:00Z' },
  { id: 16, role: 'manager', module: 'purchase', permission_type: 'write', created_at: '2025-01-01T00:00:00Z' },
  { id: 17, role: 'manager', module: 'sales', permission_type: 'write', created_at: '2025-01-01T00:00:00Z' },
  { id: 18, role: 'manager', module: 'accounts', permission_type: 'read', created_at: '2025-01-01T00:00:00Z' },
  { id: 19, role: 'manager', module: 'delivery', permission_type: 'write', created_at: '2025-01-01T00:00:00Z' },
  { id: 20, role: 'manager', module: 'dashboard', permission_type: 'read', created_at: '2025-01-01T00:00:00Z' },

  // Employee permissions - limited access
  { id: 21, role: 'employee', module: 'production', permission_type: 'write', created_at: '2025-01-01T00:00:00Z' },
  { id: 22, role: 'employee', module: 'inventory', permission_type: 'read', created_at: '2025-01-01T00:00:00Z' },
  { id: 23, role: 'employee', module: 'dashboard', permission_type: 'read', created_at: '2025-01-01T00:00:00Z' },
];

/**
 * Mock API class to simulate backend permission API
 */
class MockPermissionAPI {
  
  /**
   * Simulate API delay
   */
  private delay(ms: number = 100): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Grant all administrator privileges to admin role
   */
  async grantAllAdminPrivileges(): Promise<boolean> {
    await this.delay();
    
    const allModules = ['users', 'production', 'inventory', 'purchase', 'sales', 
                       'accounts', 'employees', 'salary', 'delivery', 'reports',
                       'dashboard', 'settings', 'system'];
    
    // Remove existing admin permissions
    for (let i = mockPermissions.length - 1; i >= 0; i--) {
      if (mockPermissions[i].role === 'admin') {
        mockPermissions.splice(i, 1);
      }
    }
    
    // Add admin permissions for all modules
    let nextId = Math.max(...mockPermissions.map(p => p.id), 0) + 1;
    
    allModules.forEach(module => {
      mockPermissions.push({
        id: nextId++,
        role: 'admin',
        module: module,
        permission_type: 'admin',
        created_at: new Date().toISOString()
      });
    });
    
    return true;
  }

  /**
   * Get permissions for a specific role
   */
  async getRolePermissions(role: string): Promise<UserPermission[]> {
    await this.delay();
    
    return mockPermissions.filter(permission => 
      permission.role.toLowerCase() === role.toLowerCase()
    );
  }

  /**
   * Get all permissions
   */
  async getAllPermissions(): Promise<UserPermission[]> {
    await this.delay();
    return [...mockPermissions];
  }

  /**
   * Add new permission
   */
  async addPermission(permission: Omit<UserPermission, 'id' | 'created_at'>): Promise<UserPermission> {
    await this.delay();
    
    const newPermission: UserPermission = {
      ...permission,
      id: Math.max(...mockPermissions.map(p => p.id)) + 1,
      created_at: new Date().toISOString()
    };
    
    mockPermissions.push(newPermission);
    return newPermission;
  }

  /**
   * Update permission
   */
  async updatePermission(id: number, updates: Partial<UserPermission>): Promise<UserPermission | null> {
    await this.delay();
    
    const index = mockPermissions.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    mockPermissions[index] = { ...mockPermissions[index], ...updates };
    return mockPermissions[index];
  }

  /**
   * Delete permission
   */
  async deletePermission(id: number): Promise<boolean> {
    await this.delay();
    
    const index = mockPermissions.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    mockPermissions.splice(index, 1);
    return true;
  }

  /**
   * Check if role has specific permission
   */
  async hasPermission(role: string, module: string, permissionType: 'read' | 'write' | 'delete' | 'admin'): Promise<boolean> {
    await this.delay(50);
    
    // Admin has all permissions
    if (role.toLowerCase() === 'admin') {
      return true;
    }
    
    const rolePermissions = await this.getRolePermissions(role);
    
    return rolePermissions.some(perm => 
      perm.module.toLowerCase() === module.toLowerCase() && 
      (perm.permission_type === 'admin' || perm.permission_type === permissionType)
    );
  }

  /**
   * Check if role can access module
   */
  async canAccessModule(role: string, module: string): Promise<boolean> {
    await this.delay(50);
    
    // Admin can access all modules
    if (role.toLowerCase() === 'admin') {
      return true;
    }
    
    const rolePermissions = await this.getRolePermissions(role);
    
    return rolePermissions.some(perm => 
      perm.module.toLowerCase() === module.toLowerCase()
    );
  }
}

export const mockPermissionAPI = new MockPermissionAPI();
export default mockPermissionAPI;
