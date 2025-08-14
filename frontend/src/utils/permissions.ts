/**
 * Role-Based Access Control (RBAC) System for Manufacturing Company Management System
 * Defines permissions for different user roles
 */

// Define all available permissions in the system
export const PERMISSIONS = {
  // Dashboard permissions
  view_dashboard: 'View Dashboard',
  view_analytics: 'View Analytics & Reports',
  
  // User Management
  manage_users: 'Manage Users',
  view_users: 'View Users',
  create_users: 'Create Users',
  edit_users: 'Edit Users',
  delete_users: 'Delete Users',
  
  // Production Management
  manage_production: 'Manage Production',
  view_production: 'View Production',
  create_production: 'Create Production Records',
  edit_production: 'Edit Production Records',
  delete_production: 'Delete Production Records',
  view_production_reports: 'View Production Reports',
  
  // Inventory Management
  manage_inventory: 'Manage Inventory',
  view_inventory: 'View Inventory',
  create_inventory: 'Create Inventory Records',
  edit_inventory: 'Edit Inventory Records',
  delete_inventory: 'Delete Inventory Records',
  stock_operations: 'Perform Stock Operations',
  view_stocks: 'View Stocks',
  
  // Purchase Management
  manage_purchase: 'Manage Purchases',
  view_purchase: 'View Purchases',
  create_purchase: 'Create Purchase Orders',
  edit_purchase: 'Edit Purchase Orders',
  delete_purchase: 'Delete Purchase Orders',
  approve_purchase: 'Approve Purchase Orders',
  
  // Invoice & Credit Management
  manage_invoices: 'Manage Invoices',
  view_invoices: 'View Invoices',
  create_invoices: 'Create Invoices',
  edit_invoices: 'Edit Invoices',
  delete_invoices: 'Delete Invoices',
  manage_credits: 'Manage Credits',
  view_credits: 'View Credits',
  view_debits: 'View Debits',
  
  // Financial Management
  manage_accounts: 'Manage Accounts',
  view_accounts: 'View Accounts',
  manage_salary: 'Manage Salary',
  view_salary: 'View Salary',
  view_financial_reports: 'View Financial Reports',
  
  // Employee Management
  manage_employees: 'Manage Employees',
  view_employees: 'View Employees',
  create_employees: 'Create Employee Records',
  edit_employees: 'Edit Employee Records',
  delete_employees: 'Delete Employee Records',
  
  // Delivery Management
  manage_delivery: 'Manage Delivery',
  view_delivery: 'View Delivery',
  create_delivery: 'Create Delivery Records',
  edit_delivery: 'Edit Delivery Records',
  
  // Order Management
  manage_orders: 'Manage Orders',
  view_orders: 'View Orders',
  create_orders: 'Create Orders',
  edit_orders: 'Edit Orders',
  delete_orders: 'Delete Orders',
  process_orders: 'Process Orders',
  
  // Reports & Analytics
  view_reports: 'View Reports',
  generate_reports: 'Generate Reports',
  export_data: 'Export Data',
  
  // System Settings
  manage_settings: 'Manage System Settings',
  view_logs: 'View System Logs',
  backup_data: 'Backup Data',
  restore_data: 'Restore Data',
} as const;

export type Permission = keyof typeof PERMISSIONS;

// Define role-based permissions
export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  admin: [
    // Full system access
    'view_dashboard', 'view_analytics',
    'manage_users', 'view_users', 'create_users', 'edit_users', 'delete_users',
    'manage_production', 'view_production', 'create_production', 'edit_production', 'delete_production', 'view_production_reports',
    'manage_inventory', 'view_inventory', 'create_inventory', 'edit_inventory', 'delete_inventory', 'stock_operations', 'view_stocks',
    'manage_purchase', 'view_purchase', 'create_purchase', 'edit_purchase', 'delete_purchase', 'approve_purchase',
    'manage_invoices', 'view_invoices', 'create_invoices', 'edit_invoices', 'delete_invoices', 'manage_credits', 'view_credits', 'view_debits',
    'manage_accounts', 'view_accounts', 'manage_salary', 'view_salary', 'view_financial_reports',
    'manage_employees', 'view_employees', 'create_employees', 'edit_employees', 'delete_employees',
    'manage_delivery', 'view_delivery', 'create_delivery', 'edit_delivery',
    'manage_orders', 'view_orders', 'create_orders', 'edit_orders', 'delete_orders', 'process_orders',
    'view_reports', 'generate_reports', 'export_data',
    'manage_settings', 'view_logs', 'backup_data', 'restore_data'
  ],
  
  manager: [
    // Management level access (purchase permissions included)
    'view_dashboard', 'view_analytics',
    'view_users',
    'manage_production', 'view_production', 'create_production', 'edit_production', 'delete_production', 'view_production_reports',
    'manage_inventory', 'view_inventory', 'create_inventory', 'edit_inventory', 'stock_operations', 'view_stocks',
    'manage_purchase', 'view_purchase', 'create_purchase', 'edit_purchase', 'approve_purchase',
    'manage_invoices', 'view_invoices', 'create_invoices', 'edit_invoices', 'manage_credits', 'view_credits', 'view_debits',
    'view_accounts', 'view_financial_reports',
    'manage_delivery', 'view_delivery', 'create_delivery', 'edit_delivery',
    'manage_orders', 'view_orders', 'create_orders', 'edit_orders', 'process_orders'
  ],
  
  employee: [
    // Employee level access
    'view_dashboard',
    'view_production', 'create_production',
    'view_inventory', 'view_stocks',
    'view_purchase',
    'view_invoices',
    'view_delivery',
    'view_orders',
  ]
};

// Get permissions for a specific role
export const getRolePermissions = (role: string): Permission[] => {
  return ROLE_PERMISSIONS[role] || [];
};

// Check if a role has a specific permission
export const hasPermission = (role: string, permission: Permission): boolean => {
  // Admin has all permissions by default
  if (role === 'admin') {
    return true;
  }
  
  const rolePermissions = getRolePermissions(role);
  return rolePermissions.includes(permission);
};

// Get all available permissions
export const getAllPermissions = () => {
  return PERMISSIONS;
};

// Get permissions by category
export const getPermissionsByCategory = () => {
  return {
    'Dashboard': {
      view_dashboard: 'View Dashboard',
      view_analytics: 'View Analytics & Reports'
    },
    'User Management': {
      manage_users: 'Manage Users',
      view_users: 'View Users',
      create_users: 'Create Users',
      edit_users: 'Edit Users',
      delete_users: 'Delete Users'
    },
    'Production': {
      manage_production: 'Manage Production',
      view_production: 'View Production',
      create_production: 'Create Production Records',
      edit_production: 'Edit Production Records',
      delete_production: 'Delete Production Records',
      view_production_reports: 'View Production Reports'
    },
    'Inventory': {
      manage_inventory: 'Manage Inventory',
      view_inventory: 'View Inventory',
      create_inventory: 'Create Inventory Records',
      edit_inventory: 'Edit Inventory Records',
      delete_inventory: 'Delete Inventory Records',
      stock_operations: 'Perform Stock Operations'
    },
    'Purchase': {
      manage_purchase: 'Manage Purchases',
      view_purchase: 'View Purchases',
      create_purchase: 'Create Purchase Orders',
      edit_purchase: 'Edit Purchase Orders',
      delete_purchase: 'Delete Purchase Orders',
      approve_purchase: 'Approve Purchase Orders'
    },
    'Financial': {
      manage_invoices: 'Manage Invoices',
      view_invoices: 'View Invoices',
      create_invoices: 'Create Invoices',
      edit_invoices: 'Edit Invoices',
      delete_invoices: 'Delete Invoices',
      manage_credits: 'Manage Credits',
      manage_accounts: 'Manage Accounts',
      view_accounts: 'View Accounts',
      manage_salary: 'Manage Salary',
      view_salary: 'View Salary',
      view_financial_reports: 'View Financial Reports'
    },
    'Employee Management': {
      manage_employees: 'Manage Employees',
      view_employees: 'View Employees',
      create_employees: 'Create Employee Records',
      edit_employees: 'Edit Employee Records',
      delete_employees: 'Delete Employee Records'
    },
    'Orders & Delivery': {
      manage_delivery: 'Manage Delivery',
      view_delivery: 'View Delivery',
      create_delivery: 'Create Delivery Records',
      edit_delivery: 'Edit Delivery Records',
      manage_orders: 'Manage Orders',
      view_orders: 'View Orders',
      create_orders: 'Create Orders',
      edit_orders: 'Edit Orders',
      delete_orders: 'Delete Orders',
      process_orders: 'Process Orders'
    },
    'Reports & System': {
      view_reports: 'View Reports',
      generate_reports: 'Generate Reports',
      export_data: 'Export Data',
      manage_settings: 'Manage System Settings',
      view_logs: 'View System Logs',
      backup_data: 'Backup Data',
      restore_data: 'Restore Data'
    }
  };
};

// Helper functions for easier access in React components
export const getUserRole = (user: any): string => {
  return user?.role || 'guest';
};

export const isAdmin = (user: any): boolean => {
  return getUserRole(user) === 'admin';
};

export const isManager = (user: any): boolean => {
  return ['admin', 'manager'].includes(getUserRole(user));
};

export const isUser = (user: any): boolean => {
  return ['admin', 'manager', 'user'].includes(getUserRole(user));
};

export const canAccess = (user: any, permission: Permission): boolean => {
  // Admin has access to everything
  if (getUserRole(user) === 'admin') {
    return true;
  }
  
  return hasPermission(getUserRole(user), permission);
};

// React hook for permissions
export const usePermissions = (user: any) => {
  return {
    hasPermission: (permission: Permission) => canAccess(user, permission),
    isAdmin: () => isAdmin(user),
    isManager: () => isManager(user),
    isUser: () => isUser(user),
    getUserRole: () => getUserRole(user),
    canAccess: (permission: Permission) => canAccess(user, permission),
  };
};
