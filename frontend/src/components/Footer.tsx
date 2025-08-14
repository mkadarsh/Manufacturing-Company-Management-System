import React from 'react';
import {
  Box,
  Typography,
  Divider,
  Grid,
  Link
} from '@mui/material';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: { xs: 3, md: 4 },
        px: { xs: 2, md: 6 },
        background: 'linear-gradient(90deg, #4158D0 0%, #C850C0 100%)',
        color: 'white',
        borderTop: 'none',
        boxShadow: '0 -4px 24px 0 rgba(65, 88, 208, 0.10)',
        position: 'relative',
        zIndex: 2,
        backdropFilter: 'blur(4px)',
        borderRadius: '24px 24px 0 0',
        overflow: 'hidden',
      }}
    >
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom sx={{ color: '#FFCC70', fontWeight: 'bold', letterSpacing: 1 }}>
            ABC Plastics
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
            Manufacturing Company Management System
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            Streamlining production processes since 1995
          </Typography>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom sx={{ color: '#FFCC70', fontWeight: 'bold', letterSpacing: 1 }}>
            Quick Links
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Link href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500, '&:hover': { color: '#FFCC70' } }} variant="body2">
              Production Dashboard
            </Link>
            <Link href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500, '&:hover': { color: '#FFCC70' } }} variant="body2">
              Quality Reports
            </Link>
            <Link href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500, '&:hover': { color: '#FFCC70' } }} variant="body2">
              Inventory Management
            </Link>
            <Link href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500, '&:hover': { color: '#FFCC70' } }} variant="body2">
              Employee Portal
            </Link>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Typography variant="h6" gutterBottom sx={{ color: '#FFCC70', fontWeight: 'bold', letterSpacing: 1 }}>
            Contact Info
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
            📧 info@abcplastics.com
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
            📞 +91 12345 67890
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
            📍 Industrial Area, City, State
          </Typography>
        </Grid>
      </Grid>
      
      <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.2)' }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
          © {currentYear} ABC Plastics. All rights reserved.
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          System Status: 🟢 Online | Last Updated: {new Date().toLocaleTimeString()}
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
