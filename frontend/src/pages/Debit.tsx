import React, { useState } from 'react';
import {
  Typography,
  Paper,
  Box,
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Breadcrumbs,
  Link,
  Alert,
  TableSortLabel
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';
import {
  NavigateNext as NavigateNextIcon,
  AccountBalance as AccountBalanceIcon,
  Receipt as ReceiptIcon,
  Info as InfoIcon,
  Lock as LockIcon
} from '@mui/icons-material';


interface DebitRecord {
  date: string;
  voucherNumber: string;
  billNumber: string;
  category: string;
  particulars: string;
  amount: number;
}

const initialDebits: DebitRecord[] = [
  {
    date: '2025-08-04',
    voucherNumber: 'VCH-001',
    billNumber: 'BILL-001',
    category: 'Electricity Bill',
    particulars: 'July 2025 Power',
    amount: 12000
  },
  {
    date: '2025-08-03',
    voucherNumber: 'VCH-002',
    billNumber: 'BILL-002',
    category: 'Rent',
    particulars: 'August 2025 Rent',
    amount: 25000
  },
  {
    date: '2025-08-02',
    voucherNumber: 'VCH-003',
    billNumber: 'BILL-003',
    category: 'Salaries',
    particulars: 'Staff Salaries',
    amount: 40000
  }
];

const Debit = () => {
  // Simulate permission (replace with real permission logic as needed)
  const hasViewAccounts = true; // Permission to view debit data
  const hasManageAccounts = true; // Permission to manage debit data

  const [debits, setDebits] = useState<DebitRecord[]>(initialDebits);
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    billNumber: '',
    category: '',
    particulars: '',
    amount: ''
  });
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof DebitRecord | ''; direction: 'asc' | 'desc' }>({
    key: '',
    direction: 'asc'
  });

  // Generate next voucher number based on max ID
  const getNextVoucherNumber = () => {
    const maxId = debits.length > 0 ? Math.max(...debits.map((_, index) => index + 1)) : 0;
    return `VCH-${(maxId + 1).toString().padStart(3, '0')}`;
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | React.ChangeEvent<{ name?: string; value: unknown }>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name as string]: value }));
  };

  const handleFormSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name as string]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasManageAccounts) return;
    
    const nextVoucherNumber = getNextVoucherNumber();
    
    setDebits([
      {
        date: form.date,
        voucherNumber: nextVoucherNumber,
        billNumber: form.billNumber,
        category: form.category,
        particulars: form.particulars,
        amount: parseFloat(form.amount)
      },
      ...debits
    ]);
    setForm({
      date: new Date().toISOString().split('T')[0],
      billNumber: '',
      category: '',
      particulars: '',
      amount: ''
    });
  };

  // Sorting functionality
  const handleSort = (column: keyof DebitRecord) => {
    const direction = sortConfig.key === column && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    setSortConfig({ key: column, direction });
  };

  const filteredDebits = debits.filter(d =>
    Object.values(d).some(val =>
      val.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  const sortedDebits = React.useMemo(() => {
    if (!sortConfig.key) return filteredDebits;
    
    return [...filteredDebits].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof DebitRecord];
      const bValue = b[sortConfig.key as keyof DebitRecord];
      
      if (sortConfig.key === 'amount') {
        const result = (aValue as number) - (bValue as number);
        return sortConfig.direction === 'asc' ? result : -result;
      }
      
      if (sortConfig.key === 'date') {
        const result = new Date(aValue as string).getTime() - new Date(bValue as string).getTime();
        return sortConfig.direction === 'asc' ? result : -result;
      }
      
      const result = String(aValue).localeCompare(String(bValue));
      return sortConfig.direction === 'asc' ? result : -result;
    });
  }, [filteredDebits, sortConfig]);

  return (
    <Box sx={{ p: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/">Home</Link>
        <Typography color="text.primary">Debit</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#2c3e50' }}>
          <AccountBalanceIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Debit Management
        </Typography>
      </Box>

      {/* Permission-based access alerts */}
      {!hasManageAccounts && (
        <Alert severity="info" sx={{ mb: 3 }} icon={<InfoIcon />}>
          You have read-only access to debit data. Contact your administrator for write permissions.
        </Alert>
      )}

      {/* Debit Form */}
      {hasManageAccounts ? (
        <Card sx={{ mb: 4, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
              <ReceiptIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
              Debit Form
            </Typography>
            <form onSubmit={handleSubmit} id="debitForm">
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleFormChange}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Voucher Number"
                    name="voucherNumber"
                    value={getNextVoucherNumber()}
                    InputProps={{ readOnly: true }}
                    sx={{ backgroundColor: '#f8f9fa' }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Bill Number"
                    name="billNumber"
                    value={form.billNumber}
                    onChange={handleFormChange}
                    placeholder="Enter Bill Number"
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Category</InputLabel>
                    <Select
                      name="category"
                      value={form.category}
                      label="Category"
                      onChange={handleFormSelectChange}
                    >
                      <MenuItem value="" disabled>Select Category</MenuItem>
                      <MenuItem value="Electricity Bill">Electricity Bill</MenuItem>
                      <MenuItem value="Water Bill">Water Bill</MenuItem>
                      <MenuItem value="Rent">Rent</MenuItem>
                      <MenuItem value="Salaries">Salaries</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Particulars"
                    name="particulars"
                    value={form.particulars}
                    onChange={handleFormChange}
                    multiline
                    rows={2}
                    placeholder="Enter details"
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Amount"
                    name="amount"
                    value={form.amount}
                    onChange={handleFormChange}
                    placeholder="Enter Amount"
                    InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }}
                    required
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Button 
                  type="submit" 
                  variant="contained" 
                  size="large"
                  sx={{ px: 4 }}
                >
                  Save
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Alert severity="warning" sx={{ mb: 4 }} icon={<LockIcon />}>
          <strong>Debit form is restricted.</strong> You can only view existing debit records.
        </Alert>
      )}

      {/* Debit Details Table */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Debit Details
          </Typography>
          
          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search debit records..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            sx={{ mb: 3 }}
            InputProps={{ 
              startAdornment: <InputAdornment position="start">🔍</InputAdornment> 
            }}
          />

          {/* Table */}
          <TableContainer component={Paper}>
            <Table id="debitTable">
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
                      active={sortConfig.key === 'voucherNumber'}
                      direction={sortConfig.key === 'voucherNumber' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('voucherNumber')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Voucher Number
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'billNumber'}
                      direction={sortConfig.key === 'billNumber' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('billNumber')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Bill Number
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'category'}
                      direction={sortConfig.key === 'category' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('category')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Category
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'particulars'}
                      direction={sortConfig.key === 'particulars' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('particulars')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Particulars
                    </TableSortLabel>
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                    <TableSortLabel
                      active={sortConfig.key === 'amount'}
                      direction={sortConfig.key === 'amount' ? sortConfig.direction : 'asc'}
                      onClick={() => handleSort('amount')}
                      sx={{ color: 'white !important', '& .MuiTableSortLabel-icon': { color: 'white !important' } }}
                    >
                      Amount
                    </TableSortLabel>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedDebits.length > 0 ? sortedDebits.map((row, idx) => (
                  <TableRow 
                    key={idx} 
                    hover 
                    sx={{ 
                      backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white', 
                      '&:hover': { backgroundColor: '#e9ecef' } 
                    }}
                  >
                    <TableCell>{row.date}</TableCell>
                    <TableCell>
                      <Chip label={row.voucherNumber} color="primary" size="small" />
                    </TableCell>
                    <TableCell>{row.billNumber}</TableCell>
                    <TableCell>
                      <Chip 
                        label={row.category} 
                        color="secondary" 
                        size="small" 
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>{row.particulars}</TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        ₹{row.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                      <Typography variant="body1" color="text.secondary">
                        {search ? 'No matching records found.' : 'No records found.'}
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

export default Debit;
