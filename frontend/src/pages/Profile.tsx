
import React, { useState } from 'react';
import { Box, Typography, Paper, Tabs, Tab, TextField, Button, Alert, Chip } from '@mui/material';
import ChangePassword from './ChangePassword';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState(0);
  const [email, setEmail] = useState(user?.email || '');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const handleContactUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setMessage('Please enter a valid email address.');
      setMessageType('error');
      return;
    }
    // Simulate update
    setMessage('Contact information updated successfully!');
    setMessageType('success');
    setTimeout(() => setMessage(''), 4000);
  };

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>My Profile</Typography>
        {message && (
          <Alert severity={messageType} sx={{ mb: 2 }}>{message}</Alert>
        )}
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'center', mb: 3 }}>
          <img src="/avatar.jpg" alt="Profile" style={{ width: 100, height: 100, borderRadius: '50%' }} />
          <Box>
            <Typography variant="h5">{user?.full_name || user?.username}</Typography>
            <Typography variant="subtitle1">{user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : ''}</Typography>
          </Box>
        </Box>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
          <Tab label="Overview" />
          <Tab label="Contact Info" />
          <Tab label="Change Password" />
        </Tabs>
        {tab === 0 && (
          <Box>
            <Typography variant="h6" gutterBottom>Profile Details</Typography>
            <Box sx={{ mb: 2 }}><strong>Username:</strong> {user?.username}</Box>
            <Box sx={{ mb: 2 }}><strong>Full Name:</strong> {user?.full_name || 'Not provided'}</Box>
            <Box sx={{ mb: 2 }}><strong>Role:</strong> {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : ''}</Box>
            <Box sx={{ mb: 2 }}><strong>Email:</strong> {user?.email || 'Not provided'}</Box>
          </Box>
        )}
        {tab === 1 && (
          <Box component="form" onSubmit={handleContactUpdate} sx={{ maxWidth: 400 }}>
            <Typography variant="h6" gutterBottom>Edit Contact Information</Typography>
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
            />
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Button type="submit" variant="contained">Save Changes</Button>
              <Button type="reset" variant="outlined" onClick={() => { setEmail(user?.email || ''); }}>Reset</Button>
            </Box>
            <Alert severity="info" sx={{ mt: 3 }}>
              You can update your email here. Other profile information is managed by administrators.
            </Alert>
          </Box>
        )}
        {tab === 2 && (
          <Box sx={{ maxWidth: 400 }}>
            <ChangePassword />
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default Profile;
