import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, Button, Alert } from '@mui/material';

const ChangePassword: React.FC = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword || !confirmPassword) {
      setMessage('Please fill in all fields.');
      setMessageType('error');
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage('New passwords do not match.');
      setMessageType('error');
      return;
    }
    // Simulate password change
    setMessage('Password changed successfully!');
    setMessageType('success');
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setMessage(''), 4000);
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Change Password</Typography>
        <form onSubmit={handleSubmit}>
          <TextField label="Old Password" type="password" fullWidth margin="normal" value={oldPassword} onChange={e => setOldPassword(e.target.value)} required />
          <TextField label="New Password" type="password" fullWidth margin="normal" value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
          <TextField label="Confirm New Password" type="password" fullWidth margin="normal" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
          <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>Change Password</Button>
        </form>
        {message && <Alert severity={messageType} sx={{ mt: 2 }}>{message}</Alert>}
      </Paper>
    </Box>
  );
};

export default ChangePassword;
