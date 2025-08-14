import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Alert,
  Card,
  CardContent,
  Grid
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import mockPermissionAPI from '../services/mockPermissionAPI';

interface UserPermission {
  id: number;
  role: string;
  module: string;
  permission_type: 'read' | 'write' | 'delete' | 'admin';
  created_at: string;
}

const PermissionManagement: React.FC = () => {
  const [permissions, setPermissions] = useState<UserPermission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPermission, setEditingPermission] = useState<UserPermission | null>(null);
  const [formData, setFormData] = useState({
    role: '',
    module: '',
    permission_type: 'read' as 'read' | 'write' | 'delete' | 'admin'
  });

  const roles = ['admin', 'manager', 'employee'];
  const modules = [
    'users', 'production', 'inventory', 'purchase', 'sales', 
    'accounts', 'employees', 'salary', 'delivery', 'reports',
    'dashboard', 'settings', 'system'
  ];
  const permissionTypes = ['read', 'write', 'delete', 'admin'];

  useEffect(() => {
    loadPermissions();
    // Automatically grant all admin privileges on component mount
    grantAdminPrivilegesOnLoad();
  }, []);

  const grantAdminPrivilegesOnLoad = async () => {
    try {
      await mockPermissionAPI.grantAllAdminPrivileges();
    } catch (err) {
      console.error('Error granting admin privileges on load:', err);
    }
  };

  const loadPermissions = async () => {
    try {
      setLoading(true);
      const data = await mockPermissionAPI.getAllPermissions();
      setPermissions(data);
      setError('');
    } catch (err) {
      setError('Failed to load permissions');
      console.error('Error loading permissions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingPermission(null);
    setFormData({ role: '', module: '', permission_type: 'read' });
    setDialogOpen(true);
  };

  const handleEdit = (permission: UserPermission) => {
    setEditingPermission(permission);
    setFormData({
      role: permission.role,
      module: permission.module,
      permission_type: permission.permission_type
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this permission?')) {
      try {
        await mockPermissionAPI.deletePermission(id);
        await loadPermissions();
      } catch (err) {
        setError('Failed to delete permission');
        console.error('Error deleting permission:', err);
      }
    }
  };

  const handleSave = async () => {
    try {
      if (editingPermission) {
        await mockPermissionAPI.updatePermission(editingPermission.id, formData);
      } else {
        await mockPermissionAPI.addPermission(formData);
      }
      setDialogOpen(false);
      await loadPermissions();
    } catch (err) {
      setError('Failed to save permission');
      console.error('Error saving permission:', err);
    }
  };

  const handleGrantAllAdminPrivileges = async () => {
    if (window.confirm('Are you sure you want to grant all administrator privileges to admin role? This will replace existing admin permissions.')) {
      try {
        await mockPermissionAPI.grantAllAdminPrivileges();
        await loadPermissions();
        setError('');
      } catch (err) {
        setError('Failed to grant admin privileges');
        console.error('Error granting admin privileges:', err);
      }
    }
  };

  const getPermissionColor = (type: string) => {
    switch (type) {
      case 'admin': return 'error';
      case 'write': return 'warning';
      case 'delete': return 'secondary';
      case 'read': return 'info';
      default: return 'default';
    }
  };

  const getPermissionsByRole = () => {
    const grouped: { [key: string]: UserPermission[] } = {};
    permissions.forEach(perm => {
      if (!grouped[perm.role]) grouped[perm.role] = [];
      grouped[perm.role].push(perm);
    });
    return grouped;
  };

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Loading permissions...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Permission Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button 
            variant="outlined" 
            color="secondary"
            onClick={handleGrantAllAdminPrivileges}
          >
            Grant All Admin Privileges
          </Button>
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd}>
            Add Permission
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {Object.entries(getPermissionsByRole()).map(([role, rolePermissions]) => (
          <Grid item xs={12} md={4} key={role}>
            <Card>
              <CardContent>
                <Typography variant="h6" component="h2" sx={{ textTransform: 'capitalize', mb: 2 }}>
                  {role} Role
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {rolePermissions.length} permissions
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {Array.from(new Set(rolePermissions.map(p => p.module))).map(module => (
                    <Chip key={module} label={module} size="small" />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Permissions Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Role</TableCell>
              <TableCell>Module</TableCell>
              <TableCell>Permission Type</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {permissions.map((permission) => (
              <TableRow key={permission.id}>
                <TableCell>
                  <Chip label={permission.role} size="small" sx={{ textTransform: 'capitalize' }} />
                </TableCell>
                <TableCell>{permission.module}</TableCell>
                <TableCell>
                  <Chip 
                    label={permission.permission_type} 
                    size="small" 
                    color={getPermissionColor(permission.permission_type) as any}
                  />
                </TableCell>
                <TableCell>{new Date(permission.created_at).toLocaleDateString()}</TableCell>
                <TableCell align="right">
                  <Button
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={() => handleEdit(permission)}
                    sx={{ mr: 1 }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDelete(permission.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingPermission ? 'Edit Permission' : 'Add Permission'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select
                value={formData.role}
                label="Role"
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                {roles.map(role => (
                  <MenuItem key={role} value={role}>{role}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Module</InputLabel>
              <Select
                value={formData.module}
                label="Module"
                onChange={(e) => setFormData({ ...formData, module: e.target.value })}
              >
                {modules.map(module => (
                  <MenuItem key={module} value={module}>{module}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Permission Type</InputLabel>
              <Select
                value={formData.permission_type}
                label="Permission Type"
                onChange={(e) => setFormData({ ...formData, permission_type: e.target.value as any })}
              >
                {permissionTypes.map(type => (
                  <MenuItem key={type} value={type}>{type}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            {editingPermission ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PermissionManagement;
