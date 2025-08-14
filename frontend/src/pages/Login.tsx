import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  Chip,
  Grid,
  Paper,
  Container,
  FormControlLabel,
  Checkbox,
  CircularProgress
} from '@mui/material';
import { Visibility, VisibilityOff, Person, Lock, Business } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login, isLoading } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    try {
      const success = await login(username, password);
      if (!success) {
        setError('Invalid credentials. Please check your username and password.');
      }
    } catch (error) {
      setError('Login failed. Please try again.');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const demoCredentials = [
    { role: 'Admin', username: 'admin', password: 'admin123', description: 'Full system access' },
    { role: 'Manager', username: 'manager', password: 'manager123', description: 'Management level access' },
    { role: 'Employee', username: 'employee', password: 'employee123', description: 'Employee level access' }
  ];

  const fillCredentials = (username: string, password: string) => {
    setUsername(username);
    setPassword(password);
    setError('');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left side - Demo credentials */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={10}
              sx={{
                p: 3,
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
                sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', mb: 3 }}
              >
                Demo Credentials
              </Typography>
              
              <Grid container spacing={2}>
                {demoCredentials.map((cred, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Card
                      sx={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(5px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.2)',
                          transform: 'translateY(-2px)'
                        }
                      }}
                      onClick={() => fillCredentials(cred.username, cred.password)}
                    >
                      <CardContent sx={{ p: 2 }}>
                        <Chip
                          label={cred.role}
                          size="small"
                          sx={{
                            mb: 1,
                            background: 'rgba(255, 255, 255, 0.2)',
                            color: 'white',
                            fontWeight: 'bold'
                          }}
                        />
                        <Typography variant="body2" sx={{ color: 'white', mb: 1 }}>
                          <strong>Username:</strong> {cred.username}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'white', mb: 1 }}>
                          <strong>Password:</strong> {cred.password}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                          {cred.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              <Typography
                variant="caption"
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.8)', 
                  display: 'block', 
                  textAlign: 'center',
                  mt: 2
                }}
              >
                Click on any card above to auto-fill credentials
              </Typography>
            </Paper>
          </Grid>

          {/* Right side - Login form */}
          <Grid item xs={12} md={6}>
            <Card
              elevation={10}
              sx={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: 3,
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <CardContent sx={{ p: 4 }}>
                {/* Header */}
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                  <Business sx={{ fontSize: 60, color: '#667eea', mb: 2 }} />
                  <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#333' }}>
                    MCMS Login
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: '#666' }}>
                    Manufacturing Company Management System
                  </Typography>
                </Box>

                <Divider sx={{ mb: 3 }} />

                {/* Error Alert */}
                {error && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                  </Alert>
                )}

                {/* Login Form */}
                <form onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: '#667eea' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover fieldset': {
                          borderColor: '#667eea',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#667eea',
                        },
                      },
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    margin="normal"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: '#667eea' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={togglePasswordVisibility}
                            edge="end"
                            aria-label="toggle password visibility"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover fieldset': {
                          borderColor: '#667eea',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#667eea',
                        },
                      },
                    }}
                  />

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        sx={{
                          color: '#667eea',
                          '&.Mui-checked': {
                            color: '#667eea',
                          },
                        }}
                      />
                    }
                    label="Remember me"
                    sx={{ mt: 2, mb: 3 }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={isLoading}
                    sx={{
                      mt: 2,
                      mb: 2,
                      py: 1.5,
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                      },
                      fontSize: '1.1rem',
                      fontWeight: 'bold'
                    }}
                  >
                    {isLoading ? (
                      <CircularProgress size={24} sx={{ color: 'white' }} />
                    ) : (
                      'Sign In'
                    )}
                  </Button>
                </form>

                <Divider sx={{ my: 3 }} />

                <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', color: '#666' }}>
                  © 2025 Manufacturing Company Management System. All rights reserved.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Login;