# Database-Driven Permission System

This document explains the enhanced permission system that integrates with the `user_permissions` table from the database.

## Overview

The system now supports both:
1. **Legacy Permission System**: Hard-coded permissions in `utils/permissions.ts`
2. **Database Permission System**: Dynamic permissions from `user_permissions` table

## Database Schema

The `user_permissions` table structure:
```sql
CREATE TABLE `user_permissions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `role` varchar(20) NOT NULL,
  `module` varchar(50) NOT NULL,
  `permission_type` enum('read','write','delete','admin') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_role_module_permission` (`role`,`module`,`permission_type`)
);
```

## Permission Types

- **read**: View/access the module
- **write**: Create and edit data in the module
- **delete**: Remove data from the module
- **admin**: Full access (includes read, write, delete)

## Modules

- **users**: User management
- **production**: Production planning and tracking
- **inventory**: Inventory and stock management
- **purchase**: Purchase orders and supplier management
- **sales**: Orders, invoices, credits, debits
- **accounts**: Financial accounts and reports
- **employees**: Employee management
- **salary**: Salary and payroll management
- **delivery**: Delivery and shipping
- **reports**: System reports and analytics

## How It Works

### 1. Permission Service (`services/permissionService.ts`)
- Fetches permissions from database (currently using mock API)
- Caches permissions for performance
- Maps database permissions to frontend permission names
- Provides fallback permissions when database is unavailable

### 2. Enhanced AuthContext (`context/AuthContext.tsx`)
- Integrates with permission service
- Provides methods for checking module-based permissions
- Maintains backward compatibility with legacy permissions

### 3. Updated PermissionGuard (`components/PermissionGuard.tsx`)
- Supports both legacy and database permission checking
- Can check by specific Permission or by module + permission type
- Asynchronous permission checking with loading states

### 4. usePermissions Hook (`hooks/usePermissions.ts`)
- Custom React hook for permission checking
- Provides convenient methods for common permission operations
- Caches user permissions for performance

## Usage Examples

### Using PermissionGuard Component

```tsx
// Legacy permission checking
<PermissionGuard permission="view_inventory">
  <InventoryPage />
</PermissionGuard>

// Database permission checking
<PermissionGuard module="inventory" permissionType="read">
  <InventoryPage />
</PermissionGuard>

// Both (fallback support)
<PermissionGuard 
  permission="view_inventory" 
  module="inventory" 
  permissionType="read"
>
  <InventoryPage />
</PermissionGuard>
```

### Using usePermissions Hook

```tsx
import usePermissions from '../hooks/usePermissions';

const MyComponent = () => {
  const { 
    hasPermission, 
    canRead, 
    canWrite, 
    hasModuleAccess 
  } = usePermissions();

  // Legacy permission check
  const canViewInventory = hasPermission('view_inventory');

  // Database permission checks
  const canReadInventory = await canRead('inventory');
  const canWriteInventory = await canWrite('inventory');
  const hasInventoryAccess = await hasModuleAccess('inventory');

  return (
    <div>
      {canViewInventory && <InventoryButton />}
    </div>
  );
};
```

### Checking Permissions in AuthContext

```tsx
const { hasModulePermission, hasModuleAccess } = useAuth();

// Check specific permission
const canEdit = await hasModulePermission('inventory', 'write');

// Check module access
const hasAccess = await hasModuleAccess('inventory');
```

## Default Permissions (Mock Data)

### Admin Role
- Full access (admin permission) to all modules

### Manager Role
- Write access to: production, inventory, purchase, sales, accounts, delivery, reports
- Read access to: employees

### Employee Role
- Write access to: production
- Read access to: inventory, reports

## Permission Management

An admin interface is available at `/permission-management` (for admin users) to:
- View all permissions by role
- Add new permissions
- Edit existing permissions
- Delete permissions
- See permission summaries by role

## Sidebar Menu Integration

The sidebar menu items now support both permission systems:

```tsx
{
  page: 'inventory',
  text: 'Inventory',
  icon: <InventoryIcon />,
  permission: 'view_inventory', // Legacy fallback
  module: 'inventory',          // Database module
  permissionType: 'read'        // Database permission type
}
```

## Migration Path

1. **Phase 1** (Current): Both systems work together
   - Legacy permissions provide fallback
   - Database permissions take precedence when available
   - Mock API simulates database calls

2. **Phase 2** (Backend Integration): 
   - Replace mock API with real backend calls
   - Gradually migrate to database-only permissions

3. **Phase 3** (Complete Migration):
   - Remove legacy permission system
   - Database becomes single source of truth

## API Endpoints (When Backend Ready)

```
GET /api/permissions/role/:role     - Get permissions for role
GET /api/permissions                - Get all permissions
POST /api/permissions               - Create permission
PUT /api/permissions/:id            - Update permission
DELETE /api/permissions/:id         - Delete permission
```

## Benefits

1. **Dynamic Permissions**: Change permissions without code deployment
2. **Granular Control**: Module-level permissions with specific actions
3. **Role Management**: Easy role-based permission assignment
4. **Scalability**: Database-driven approach scales better
5. **Audit Trail**: Track permission changes in database
6. **Backward Compatibility**: Legacy system still works
7. **Performance**: Caching reduces database calls

## Security Considerations

1. Always validate permissions on the backend
2. Use HTTPS for all API communications
3. Implement proper authentication tokens
4. Cache permissions with reasonable expiry times
5. Log permission checks for audit purposes
6. Validate user roles before granting permissions
