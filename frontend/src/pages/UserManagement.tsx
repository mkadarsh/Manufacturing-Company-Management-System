import React, { useState } from 'react';
import {
  Typography,
  Paper,
  Box,
  Grid,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Chip,
  Alert,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Work as WorkIcon,
  Group as GroupIcon,
  History as HistoryIcon
} from '@mui/icons-material';
import { SelectChangeEvent } from '@mui/material/Select';

interface User {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role: string;
  department: string;
  is_active: boolean;
  created_at: string;
  last_login?: string;
}

interface ActivityLog {
  id: number;
  user_id: number;
  username: string;
  activity_type: string;
  description: string;
  created_at: string;
  ip_address?: string;
}

const initialUsers: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@company.com',
    full_name: 'System Administrator',
    role: 'admin',
    department: 'Administration',
    is_active: true,
    created_at: '2023-01-01',
    last_login: '2025-08-14T10:30:00'
  },
  {
    id: 2,
    username: 'manager1',
    email: 'manager@company.com',
    full_name: 'Production Manager',
    role: 'manager',
    department: 'Production',
    is_active: true,
    created_at: '2023-02-15',
    last_login: '2025-08-13T16:45:00'
  },
  {
    id: 3,
    username: 'employee1',
    email: 'employee@company.com',
    full_name: 'John Worker',
    role: 'employee',
    department: 'Production',
    is_active: true,
    created_at: '2023-03-10',
    last_login: '2025-08-14T08:00:00'
  }
];

const initialActivityLogs: ActivityLog[] = [
  {
    id: 1,
    user_id: 1,
    username: 'admin',
    activity_type: 'user_create',
    description: 'Created new user: employee1 (Role: employee)',
    created_at: '2025-08-14T09:30:00'
  },
  {
    id: 2,
    user_id: 2,
    username: 'manager1',
    activity_type: 'login',
    description: 'User logged in successfully',
    created_at: '2025-08-13T16:45:00'
  },
  {
    id: 3,
    user_id: 1,
    username: 'admin',
    activity_type: 'user_update',
    description: 'Updated user ID: 2',
    created_at: '2025-08-13T14:20:00'
  }
];

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [activityLogs] = useState<ActivityLog[]>(initialActivityLogs);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteUserId, setDeleteUserId] = useState<number | null>(null);
  const [tabValue, setTabValue] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    full_name: '',
    role: 'employee',
    department: '',
    is_active: true
  });

  const departments = [
    'Administration',
    'Production',
    'Sales & Marketing',
    'Finance & Accounts',
    'Inventory & Warehouse',
    'Quality Control',
    'Human Resources',
    'Purchase',
    'Maintenance',
    'Research & Development'
  ];

  const handleOpenDialog = (user?: User) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        username: user.username,
        password: '',
        email: user.email,
        full_name: user.full_name,
        role: user.role,
        department: user.department,
        is_active: user.is_active
      });
    } else {
      setEditingUser(null);
      setFormData({
        username: '',
        password: '',
        email: '',
        full_name: '',
        role: 'employee',
        department: '',
        is_active: true
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingUser(null);
    setError('');
  };

  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.username || !formData.full_name || !formData.role) {
      setError('Please fill in all required fields');
      return;
    }

    if (!editingUser && !formData.password) {
      setError('Password is required for new users');
      return;
    }

    if (editingUser) {
      // Update existing user
      setUsers(prev => prev.map(user => 
        user.id === editingUser.id 
          ? { ...user, ...formData, password: undefined }
          : user
      ));
      setMessage('User updated successfully!');
    } else {
      // Create new user
      const existingUser = users.find(u => u.username === formData.username);
      if (existingUser) {
        setError('Username already exists');
        return;
      }

      const newUser: User = {
        id: Math.max(...users.map(u => u.id)) + 1,
        ...formData,
        created_at: new Date().toISOString().split('T')[0]
      };
      setUsers(prev => [...prev, newUser]);
      setMessage('User created successfully!');
    }

    handleCloseDialog();
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDelete = (userId: number) => {
    setDeleteUserId(userId);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (deleteUserId) {
      setUsers(prev => prev.filter(user => user.id !== deleteUserId));
      setMessage('User deleted successfully!');
      setTimeout(() => setMessage(''), 3000);
    }
    setOpenDeleteDialog(false);
    setDeleteUserId(null);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'error';
      case 'manager': return 'warning';
      case 'user': return 'info';
      case 'employee': return 'success';
      default: return 'default';
    }
  };

  const getActivityIcon = (activityType: string) => {
    switch (activityType) {
      case 'user_create': return <PersonIcon color="success" />;
      case 'user_update': return <EditIcon color="info" />;
      case 'user_delete': return <DeleteIcon color="error" />;
      case 'login': return <AdminIcon color="primary" />;
      default: return <HistoryIcon color="action" />;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 'bold', color: '#1976d2' }}>
        User Management
      </Typography>

      {message && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}

      <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
        <Tab label="Users" icon={<GroupIcon />} />
        <Tab label="Activity Log" icon={<HistoryIcon />} />
      </Tabs>

      {tabValue === 0 && (
        <Paper sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6">System Users</Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{ borderRadius: 2 }}
            >
              Add New User
            </Button>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Username</strong></TableCell>
                  <TableCell><strong>Full Name</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Role</strong></TableCell>
                  <TableCell><strong>Department</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell><strong>Created</strong></TableCell>
                  <TableCell><strong>Last Login</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                          {user.full_name.charAt(0)}
                        </Avatar>
                        {user.username}
                      </Box>
                    </TableCell>
                    <TableCell>{user.full_name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.role.toUpperCase()}
                        color={getRoleColor(user.role) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{user.department}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.is_active ? 'Active' : 'Inactive'}
                        color={user.is_active ? 'success' : 'error'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{new Date(user.created_at).toLocaleDateString()}</TableCell>
                    <TableCell>
                      {user.last_login 
                        ? new Date(user.last_login).toLocaleString()
                        : 'Never'
                      }
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => handleOpenDialog(user)}
                          color="primary"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(user.id)}
                          color="error"
                          disabled={user.id === 1} // Prevent deleting admin
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {tabValue === 1 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Recent Activity</Typography>
          <List>
            {activityLogs.map((log) => (
              <ListItem key={log.id} sx={{ bgcolor: '#f9f9f9', mb: 1, borderRadius: 1 }}>
                <ListItemIcon>
                  {getActivityIcon(log.activity_type)}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <strong>{log.username}</strong>
                      <span>{log.description}</span>
                    </Box>
                  }
                  secondary={new Date(log.created_at).toLocaleString()}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}

      {/* Create/Edit User Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingUser ? 'Edit User' : 'Create New User'}
        </DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Username"
                value={formData.username}
                onChange={(e) => handleFormChange('username', e.target.value)}
                fullWidth
                required
                disabled={!!editingUser}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Password"
                type="password"
                value={formData.password}
                onChange={(e) => handleFormChange('password', e.target.value)}
                fullWidth
                required={!editingUser}
                helperText={editingUser ? "Leave blank to keep current password" : ""}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name"
                value={formData.full_name}
                onChange={(e) => handleFormChange('full_name', e.target.value)}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleFormChange('email', e.target.value)}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={formData.role}
                  onChange={(e: SelectChangeEvent) => handleFormChange('role', e.target.value)}
                  label="Role"
                >
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="manager">Manager</MenuItem>
                  <MenuItem value="user">User</MenuItem>
                  <MenuItem value="employee">Employee</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={formData.department}
                  onChange={(e: SelectChangeEvent) => handleFormChange('department', e.target.value)}
                  label="Department"
                >
                  {departments.map((dept) => (
                    <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.is_active}
                    onChange={(e) => handleFormChange('is_active', e.target.checked)}
                  />
                }
                label="Active Account"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingUser ? 'Update' : 'Create'} User
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this user? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserManagement;
