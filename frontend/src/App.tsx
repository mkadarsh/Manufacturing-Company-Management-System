import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { CssBaseline, Box, Toolbar, CircularProgress } from '@mui/material';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { getMenuItemsForRole, adminMenuItems } from './components/sidebarMenu';
import Footer from './components/Footer';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Production from './pages/Production';
import ProductionTrack from './pages/ProductionTrack';
import Credit from './pages/Credit';
import Debit from './pages/Debit';
import Accounts from './pages/Accounts';
import Reports from './pages/Reports';
import Invoice from './pages/Invoice';
import Employee from './pages/Employee';
import Salary from './pages/Salary';
import Purchase from './pages/Purchase';
import StockInOut from './pages/Stocks';
import Orders from './pages/Orders';
import Delivery from './pages/Delivery';
import Profile from './pages/Profile';
import ChangePassword from './pages/ChangePassword';
import UserManagement from './pages/UserManagement';

const AppContent = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  // Auto-show sidebar after login
  React.useEffect(() => {
    if (isAuthenticated) {
      setSidebarOpen(true);
    }
  }, [isAuthenticated]);

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  const handleNavigate = (page: string) => {
    navigate(`/${page}`);
    // Do not close sidebar on navigation
  };

  if (isLoading) {
    return (
      <Box 
        display="flex" 
        justifyContent="center" 
        alignItems="center" 
        minHeight="100vh"
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }}
      >
        <Box sx={{ textAlign: 'center', color: 'white' }}>
          <CircularProgress size={60} sx={{ color: 'white', mb: 2 }} />
          <h2>Loading Manufacturing Management System...</h2>
          <p>Please wait while we initialize your session.</p>
        </Box>
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={handleSidebarClose} 
        onNavigate={handleNavigate} 
        user={user || undefined}
        menuItems={getMenuItemsForRole(user?.role || 'admin')}
        adminMenuItems={adminMenuItems}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          minHeight: '100vh',
          marginLeft: sidebarOpen ? '260px' : '0px',
          transition: 'margin-left 0.3s ease-in-out',
        }}
      >
        <Toolbar />
        <Box sx={{ flex: 1, p: 3 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/production" element={<Production />} />
            <Route path="/production-track" element={<ProductionTrack />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/credit" element={<Credit />} />
            <Route path="/debit" element={<Debit />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/employee" element={<Employee />} />
            <Route path="/salary" element={<Salary />} />
            <Route path="/purchase" element={<Purchase />} />
            <Route path="/stocks" element={<StockInOut />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/change-password" element={<ChangePassword />} />
            <Route path="/user-management" element={<UserManagement />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </Box>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <CssBaseline />
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default App;
