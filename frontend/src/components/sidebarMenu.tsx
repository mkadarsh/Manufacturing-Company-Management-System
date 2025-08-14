import DashboardIcon from '@mui/icons-material/Dashboard';
import InventoryIcon from '@mui/icons-material/Inventory';
import FactoryIcon from '@mui/icons-material/Factory';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PeopleIcon from '@mui/icons-material/People';
import ReceiptIcon from '@mui/icons-material/Receipt';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ReportIcon from '@mui/icons-material/Assessment';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import MoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorageIcon from '@mui/icons-material/Storage';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import { Permission } from '../utils/permissions';

interface MenuItemWithModule {
  page: string;
  text: string;
  icon: React.ReactNode;
  permission?: Permission;
  module?: string;
  permissionType?: 'read' | 'write' | 'delete' | 'admin';
}

import { getRolePermissions } from '../utils/permissions';

export const getMenuItemsForRole = (role: string): MenuItemWithModule[] => {
  let baseMenu: MenuItemWithModule[] = [
    { page: 'dashboard', text: 'Dashboard', icon: <DashboardIcon />, permission: 'view_dashboard' as Permission, module: 'dashboard', permissionType: 'read' },
    { page: 'inventory', text: 'Inventory', icon: <InventoryIcon />, permission: 'view_inventory' as Permission, module: 'inventory', permissionType: 'read' },
    { page: 'production', text: 'Production', icon: <FactoryIcon />, permission: 'view_production' as Permission, module: 'production', permissionType: 'read' },
    { page: 'production-track', text: 'Production Track', icon: <AssignmentIcon />, permission: 'view_production_reports' as Permission, module: 'production', permissionType: 'read' },
    { page: 'orders', text: 'Orders', icon: <AssignmentIcon />, permission: 'view_orders' as Permission, module: 'sales', permissionType: 'read' },
    { page: 'delivery', text: 'Delivery', icon: <LocalShippingIcon />, permission: 'view_delivery' as Permission, module: 'delivery', permissionType: 'read' },
    { page: 'credit', text: 'Credit', icon: <CreditCardIcon />, permission: 'view_credits' as Permission, module: 'sales', permissionType: 'read' },
    { page: 'debit', text: 'Debit', icon: <MoneyIcon />, permission: 'view_debits' as Permission, module: 'sales', permissionType: 'read' },
    { page: 'purchase', text: 'Purchase', icon: <ShoppingCartIcon />, permission: 'view_purchase' as Permission, module: 'purchase', permissionType: 'read' },
    { page: 'invoice', text: 'Invoice', icon: <ReceiptIcon />, permission: 'view_invoices' as Permission, module: 'sales', permissionType: 'read' },
    { page: 'stocks', text: 'Stocks', icon: <StorageIcon />, permission: 'view_stocks' as Permission, module: 'inventory', permissionType: 'read' },
  ];
  // Remove 'Reports' for employee role
  if (role === 'employee') {
    baseMenu = baseMenu.filter(item => item.page !== 'reports');
  }
  if (role === 'admin') {
    baseMenu = baseMenu.filter(item => item.page !== 'reports' && item.page !== 'accounts');
  }
  return baseMenu;
};

// For backward compatibility, default to all menu items
export const menuItems: MenuItemWithModule[] = getMenuItemsForRole('admin');

export const adminMenuItems: MenuItemWithModule[] = [
  { page: 'user-management', text: 'User Management', icon: <ManageAccountsIcon />, permission: 'manage_users' as Permission, module: 'users', permissionType: 'admin' },
  { page: 'employee', text: 'Employees', icon: <PeopleIcon />, permission: 'view_employees' as Permission, module: 'employees', permissionType: 'read' },
  { page: 'salary', text: 'Salary', icon: <MoneyIcon />, permission: 'view_salary' as Permission, module: 'salary', permissionType: 'read' },
  { page: 'accounts', text: 'Accounts', icon: <AccountBalanceIcon />, permission: 'view_accounts' as Permission, module: 'accounts', permissionType: 'read' },
  { page: 'reports', text: 'Reports', icon: <ReportIcon />, permission: 'view_reports' as Permission, module: 'reports', permissionType: 'read' },
];
