import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
  Grid,
  Alert,
  Breadcrumbs,
  Link,
  TableSortLabel,
  Chip
} from '@mui/material';
import {
  NavigateNext as NavigateNextIcon,
  AccountBalance as AccountBalanceIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  AccountBalanceWallet as WalletIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Lock as LockIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { canAccess } from '../utils/permissions';

interface AccountRecord {
  date: string;
  opening_balance: number;
  credit: number;
  debit: number;
  closing_balance: number;
}

interface SortConfig {
  key: keyof AccountRecord | null;
  direction: 'asc' | 'desc';
}

const Accounts: React.FC = () => {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState<AccountRecord[]>([]);
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'date', direction: 'desc' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Check user permissions using the proper permission system
  const hasViewAccounts = canAccess(user, 'view_accounts');
  const hasManageAccounts = canAccess(user, 'manage_accounts');
  const hasViewFinancialReports = canAccess(user, 'view_financial_reports');

  useEffect(() => {
    if (hasViewAccounts) {
      fetchAccountsData();
    }
  }, [hasViewAccounts]);

  const fetchAccountsData = async () => {
    try {
      setLoading(true);
      
      // Simulate API call - replace with actual backend integration
      // This would fetch from your backend that implements the PHP logic
      const response = await fetch('/api/accounts', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch accounts data');
      }

      const data = await response.json();
      
      // For now, generate sample data based on the PHP logic
      const sampleAccounts = generateSampleAccountsData();
      setAccounts(sampleAccounts);
      
    } catch (err) {
      console.error('Error fetching accounts:', err);
      setError('Error fetching accounts data. Please try again.');
      
      // Generate sample data for demo purposes
      const sampleAccounts = generateSampleAccountsData();
      setAccounts(sampleAccounts);
    } finally {
      setLoading(false);
    }
  };

  const generateSampleAccountsData = (): AccountRecord[] => {
    const accounts: AccountRecord[] = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30); // Last 30 days
    
    let openingBalance = 50000.00; // Default starting balance
    
    for (let i = 0; i < 30; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(currentDate.getDate() + i);
      
      // Generate random credits and debits for demo
      const credit = Math.random() * 10000;
      const debit = Math.random() * 5000;
      const closingBalance = openingBalance + credit - debit;
      
      accounts.push({
        date: currentDate.toISOString().split('T')[0],
        opening_balance: openingBalance,
        credit: credit,
        debit: debit,
        closing_balance: closingBalance
      });
      
      openingBalance = closingBalance;
    }
    
    // Sort by date descending (most recent first)
    return accounts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const filteredAccounts = useMemo(() => {
    return accounts.filter(account =>
      account.date.toLowerCase().includes(search.toLowerCase()) ||
      formatCurrency(account.opening_balance).toLowerCase().includes(search.toLowerCase()) ||
      formatCurrency(account.credit).toLowerCase().includes(search.toLowerCase()) ||
      formatCurrency(account.debit).toLowerCase().includes(search.toLowerCase()) ||
      formatCurrency(account.closing_balance).toLowerCase().includes(search.toLowerCase())
    );
  }, [accounts, search]);

  const sortedAccounts = useMemo(() => {
    if (!sortConfig.key) return filteredAccounts;

    return [...filteredAccounts].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      if (sortConfig.key === 'date') {
        const aDate = new Date(aValue as string).getTime();
        const bDate = new Date(bValue as string).getTime();
        return sortConfig.direction === 'asc' ? aDate - bDate : bDate - aDate;
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return sortConfig.direction === 'asc' 
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });
  }, [filteredAccounts, sortConfig]);

  const handleSort = (key: keyof AccountRecord) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Calculate totals for financial summary
  const totals = useMemo(() => {
    return accounts.reduce((acc, account) => ({
      totalCredit: acc.totalCredit + account.credit,
      totalDebit: acc.totalDebit + account.debit,
      currentBalance: accounts.length > 0 ? accounts[0].closing_balance : 0
    }), { totalCredit: 0, totalDebit: 0, currentBalance: 0 });
  }, [accounts]);

  if (!hasViewAccounts) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" icon={<LockIcon />}>
          <strong>Access Denied:</strong> You do not have permission to view accounts data. 
          Please contact your administrator.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/">Home</Link>
        <Typography color="text.primary">Accounts</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#2c3e50' }}>
          <AccountBalanceIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Accounts
        </Typography>
      </Box>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Permission-based access alerts */}
      {!hasManageAccounts && (
        <Alert severity="info" sx={{ mb: 3 }} icon={<InfoIcon />}>
          You have read-only access to accounts data. Contact your administrator for write permissions.
        </Alert>
      )}

      {!hasViewFinancialReports && (
        <Alert severity="warning" sx={{ mb: 3 }} icon={<WarningIcon />}>
          Some financial reports and detailed analytics may not be visible due to your current permissions.
        </Alert>
      )}

      {/* Financial Summary Cards */}
      {hasViewFinancialReports ? (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)', 
              color: 'white',
              boxShadow: 3
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingUpIcon sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Total Credits
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {formatCurrency(totals.totalCredit)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #d32f2f 0%, #f44336 100%)', 
              color: 'white',
              boxShadow: 3
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <TrendingDownIcon sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Total Debits
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {formatCurrency(totals.totalDebit)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ 
              background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)', 
              color: 'white',
              boxShadow: 3
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <WalletIcon sx={{ mr: 1 }} />
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Current Balance
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                  {formatCurrency(totals.currentBalance)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      ) : (
        <Alert severity="info" sx={{ mb: 4 }} icon={<LockIcon />}>
          Financial summary cards are restricted. Contact your administrator for access to financial reports.
        </Alert>
      )}

      {/* Accounts Table */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Daily Accounts
          </Typography>
          
          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search accounts..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{ mb: 3 }}
            InputProps={{ 
              startAdornment: <InputAdornment position="start">🔍</InputAdornment> 
            }}
          />

          {/* Table */}
          <TableContainer component={Paper}>
            <Table id="accountsTable">
              <TableHead>
                <TableRow sx={{ backgroundColor: '#1976d2' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'date'}
                      direction={sortConfig.key === 'date' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('date')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Date
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'opening_balance'}
                      direction={sortConfig.key === 'opening_balance' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('opening_balance')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Opening Balance
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'credit'}
                      direction={sortConfig.key === 'credit' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('credit')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Credit
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'debit'}
                      direction={sortConfig.key === 'debit' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('debit')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Debit
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'closing_balance'}
                      direction={sortConfig.key === 'closing_balance' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('closing_balance')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Closing Balance
                    </TableSortLabel>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedAccounts.length > 0 ? sortedAccounts.map((account, idx) => (
                  <TableRow 
                    key={idx} 
                    hover 
                    sx={{ 
                      backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white', 
                      '&:hover': { backgroundColor: '#e9ecef' } 
                    }}
                  >
                    <TableCell>
                      <Chip 
                        label={account.date} 
                        color="primary" 
                        size="small" 
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {formatCurrency(account.opening_balance)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold" sx={{ color: '#2e7d32' }}>
                        {formatCurrency(account.credit)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold" sx={{ color: '#d32f2f' }}>
                        {formatCurrency(account.debit)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography 
                        variant="body2" 
                        fontWeight="bold" 
                        sx={{ 
                          color: account.closing_balance >= account.opening_balance ? '#2e7d32' : '#d32f2f' 
                        }}
                      >
                        {formatCurrency(account.closing_balance)}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                      <Typography variant="body1" color="text.secondary">
                        {search ? 'No matching accounts found.' : 'No accounts data available.'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Accounts;
