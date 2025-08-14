import React from 'react';
import { Drawer, Box, Typography, IconButton, Divider, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import PermissionGuard from './PermissionGuard';
import { Permission } from '../utils/permissions';

interface MenuItemType {
  page: string;
  text: string;
  icon: React.ReactNode;
  permission?: Permission;
  module?: string;
  permissionType?: 'read' | 'write' | 'delete' | 'admin';
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
  user?: { full_name?: string; username?: string; role?: string };
  menuItems: MenuItemType[];
  adminMenuItems: MenuItemType[];
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate, user, menuItems, adminMenuItems }) => {
  const handleCollapse = () => {
    onClose();
  };

  const MenuItem: React.FC<{ item: MenuItemType }> = ({ item }) => {
    const content = (
      <ListItem
        button
        onClick={() => onNavigate(item.page)}
        sx={{
          borderRadius: 2,
          mx: 1,
          mb: 0.5,
          color: 'inherit',
          transition: 'background 0.2s, color 0.2s',
          '&:hover': {
            background: 'rgba(255,255,255,0.10)',
            color: '#fff',
            boxShadow: '0 2px 8px 0 rgba(25, 118, 210, 0.10)',
          },
          '&.Mui-selected, &.Mui-selected:hover': {
            background: 'rgba(255,255,255,0.18)',
            color: '#fff',
            fontWeight: 700,
          },
        }}
      >
        <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>{item.icon}</ListItemIcon>
        <ListItemText primary={item.text} sx={{ '& .MuiListItemText-primary': { fontSize: '1rem', fontWeight: 500, letterSpacing: 0.2 } }} />
      </ListItem>
    );
    
    // Use both legacy permission and module-based permission checking
    return (
      <PermissionGuard 
        permission={item.permission} 
        module={item.module}
        permissionType={item.permissionType || 'read'}
      >
        {content}
      </PermissionGuard>
    );
  };

  return (
    <Drawer
      anchor="left"
      open={isOpen}
      variant="persistent"
      hideBackdrop={true}
      ModalProps={{
        keepMounted: true, // Better performance on mobile
      }}
      PaperProps={{
        sx: {
          width: 260,
          minHeight: '100vh',
          background: 'linear-gradient(90deg, #4158D0 0%, #C850C0 100%)',
          color: 'white',
          borderTopRightRadius: 24,
          borderBottomRightRadius: 24,
          boxShadow: '0 8px 32px 0 rgba(65, 88, 208, 0.10)',
          border: 'none',
          backdropFilter: 'blur(4px)',
        }
      }}
    >
      <Box sx={{ width: 260, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, background: 'rgba(65, 88, 208, 0.85)', borderTopRightRadius: 24 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', letterSpacing: 1, color: '#FFCC70' }}>MCMS</Typography>
          <IconButton sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.08)', '&:hover': { bgcolor: 'rgba(255,255,255,0.18)' } }} onClick={handleCollapse}>
            <ChevronLeft />
          </IconButton>
        </Box>
        <Box sx={{ p: 2, pb: 1 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', mb: 0.5 }}>
            Welcome, {user?.full_name || user?.username}
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Role: {user?.role}
          </Typography>
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        <List sx={{ pt: 1 }}>
          {menuItems.map((item) => (
            <MenuItem key={item.page} item={item} />
          ))}
        </List>
        <PermissionGuard permission={'view_employees' as Permission}>
          <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.2)' }} />
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="overline" sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFCC70', letterSpacing: '1px' }}>
              Administration
            </Typography>
          </Box>
          <List sx={{ pt: 0 }}>
            {adminMenuItems.map((item) => (
              <MenuItem key={item.page} item={item} />
            ))}
          </List>
        </PermissionGuard>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
