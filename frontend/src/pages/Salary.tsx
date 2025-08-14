import React, { useState, useEffect } from 'react';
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
  InputAdornment,
  Alert,
  Chip
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

interface EmployeeDetails {
  name: string;
  designation: string;
  basic_salary: number;
}

interface SalaryRecord {
  id: number;
  date: string;
  employee_id: string;
  employee_name: string;
  designation: string;
  salary_month: string;
  basic_salary: number;
  allowances: number;
  deductions: number;
  net_salary: number;
  payment_mode: string;
  txn_cheque_no: string;
}

const initialEmployees = [
  { employee_id: 'EMP0001', name: 'John Doe', designation: 'Production Manager', basic_salary: 50000 },
  { employee_id: 'EMP0002', name: 'Jane Smith', designation: 'Quality Analyst', basic_salary: 35000 },
  { employee_id: 'EMP0003', name: 'Mike Johnson', designation: 'Machine Operator', basic_salary: 25000 },
  { employee_id: 'EMP0004', name: 'Sarah Wilson', designation: 'Supervisor', basic_salary: 30000 }
];

const initialSalaryRecords: SalaryRecord[] = [
  {
    id: 1,
    date: '2025-08-01',
    employee_id: 'EMP0001',
    employee_name: 'John Doe',
    designation: 'Production Manager',
    salary_month: '2025-07',
    basic_salary: 50000,
    allowances: 5000,
    deductions: 2000,
    net_salary: 53000,
    payment_mode: 'Bank Transfer',
    txn_cheque_no: 'TXN123456789'
  },
  {
    id: 2,
    date: '2025-08-01',
    employee_id: 'EMP0002',
    employee_name: 'Jane Smith',
    designation: 'Quality Analyst',
    salary_month: '2025-07',
    basic_salary: 35000,
    allowances: 3000,
    deductions: 1500,
    net_salary: 36500,
    payment_mode: 'Cheque',
    txn_cheque_no: 'CHQ001234'
  },
  {
    id: 3,
    date: '2025-08-01',
    employee_id: 'EMP0003',
    employee_name: 'Mike Johnson',
    designation: 'Machine Operator',
    salary_month: '2025-07',
    basic_salary: 25000,
    allowances: 2000,
    deductions: 1000,
    net_salary: 26000,
    payment_mode: 'Cash',
    txn_cheque_no: '-'
  }
];

const Salary = () => {
  // Simulate permissions (replace with real permission logic)
  const hasViewSalary = true;
  const hasManageSalary = false;

  const [salaryRecords, setSalaryRecords] = useState<SalaryRecord[]>(initialSalaryRecords);
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDetails>({ name: '', designation: '', basic_salary: 0 });
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    employeeId: '',
    employeeName: '',
    designation: '',
    salaryMonth: '',
    basicSalary: '',
    allowances: '0',
    deductions: '0',
    netSalary: '0',
    paymentMode: '',
    transactionId: '',
    chequeNumber: ''
  });
  const [search, setSearch] = useState('');

  // Calculate net salary whenever basic salary, allowances, or deductions change
  useEffect(() => {
    const basic = parseFloat(form.basicSalary) || 0;
    const allowances = parseFloat(form.allowances) || 0;
    const deductions = parseFloat(form.deductions) || 0;
    const netSalary = (basic + allowances - deductions).toFixed(2);
    setForm(prev => ({ ...prev, netSalary }));
  }, [form.basicSalary, form.allowances, form.deductions]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name as string]: value }));

    // Handle employee selection
    if (name === 'employeeId') {
      const employee = initialEmployees.find(emp => emp.employee_id === value);
      if (employee) {
        setSelectedEmployee({
          name: employee.name,
          designation: employee.designation,
          basic_salary: employee.basic_salary
        });
        setForm(prev => ({
          ...prev,
          employeeName: employee.name,
          designation: employee.designation,
          basicSalary: employee.basic_salary.toString()
        }));
      }
    }
  };

  const handlePaymentModeChange = (e: SelectChangeEvent<string>) => {
    const { value } = e.target;
    setForm(prev => ({
      ...prev,
      paymentMode: value,
      transactionId: '',
      chequeNumber: ''
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasManageSalary) return;

    const txnOrCheque = form.paymentMode === 'Bank Transfer' 
      ? form.transactionId 
      : form.paymentMode === 'Cheque' 
        ? form.chequeNumber 
        : '-';

    const newRecord: SalaryRecord = {
      id: Math.max(...salaryRecords.map(r => r.id), 0) + 1,
      date: form.date,
      employee_id: form.employeeId,
      employee_name: form.employeeName,
      designation: form.designation,
      salary_month: form.salaryMonth,
      basic_salary: parseFloat(form.basicSalary),
      allowances: parseFloat(form.allowances),
      deductions: parseFloat(form.deductions),
      net_salary: parseFloat(form.netSalary),
      payment_mode: form.paymentMode,
      txn_cheque_no: txnOrCheque
    };

    setSalaryRecords([newRecord, ...salaryRecords]);

    // Reset form
    setForm({
      date: new Date().toISOString().split('T')[0],
      employeeId: '',
      employeeName: '',
      designation: '',
      salaryMonth: '',
      basicSalary: '',
      allowances: '0',
      deductions: '0',
      netSalary: '0',
      paymentMode: '',
      transactionId: '',
      chequeNumber: ''
    });
    setSelectedEmployee({ name: '', designation: '', basic_salary: 0 });
  };

  const getPaymentModeColor = (mode: string) => {
    switch (mode) {
      case 'Cash':
        return 'success';
      case 'Bank Transfer':
        return 'primary';
      case 'Cheque':
        return 'warning';
      default:
        return 'default';
    }
  };

  const filteredRecords = salaryRecords.filter(record =>
    Object.values(record).some(val =>
      val.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  if (!hasViewSalary) {
    return (
      <Box>
        <Alert severity="error">
          You don't have permission to view salary data. Contact your administrator.
        </Alert>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Salary Payment
        </Typography>
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Home</strong> / Salary
          </Typography>
        </Box>
      </Box>

      {/* Permission-based access alerts */}
      {!hasManageSalary && (
        <Alert severity="info" sx={{ mb: 2 }}>
          You have read-only access to salary data. Contact your administrator for salary management permissions.
        </Alert>
      )}

      {/* Salary Payment Form */}
      {hasManageSalary ? (
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Salary Payment Form</Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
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
                <FormControl fullWidth required>
                  <InputLabel>Employee ID</InputLabel>
                  <Select
                    name="employeeId"
                    value={form.employeeId}
                    label="Employee ID"
                    onChange={handleFormSelectChange}
                  >
                    <MenuItem value="" disabled>Select Employee ID</MenuItem>
                    {initialEmployees.map((emp) => (
                      <MenuItem key={emp.employee_id} value={emp.employee_id}>
                        {emp.employee_id} - {emp.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Employee Name"
                  name="employeeName"
                  value={form.employeeName}
                  InputProps={{ readOnly: true }}
                  placeholder="Enter Employee Name"
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Designation"
                  name="designation"
                  value={form.designation}
                  InputProps={{ readOnly: true }}
                  placeholder="Enter Designation"
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Salary Month"
                  name="salaryMonth"
                  type="month"
                  value={form.salaryMonth}
                  onChange={handleFormChange}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Basic Salary"
                  name="basicSalary"
                  type="number"
                  value={form.basicSalary}
                  InputProps={{ 
                    readOnly: true,
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>
                  }}
                  placeholder="Enter Basic Salary"
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Allowances"
                  name="allowances"
                  type="number"
                  value={form.allowances}
                  onChange={handleFormChange}
                  InputProps={{ 
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                    inputProps: { min: 0 }
                  }}
                  placeholder="Enter Allowances"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Deductions"
                  name="deductions"
                  type="number"
                  value={form.deductions}
                  onChange={handleFormChange}
                  InputProps={{ 
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                    inputProps: { min: 0 }
                  }}
                  placeholder="Enter Deductions"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Net Salary"
                  name="netSalary"
                  type="number"
                  value={form.netSalary}
                  InputProps={{ 
                    readOnly: true,
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Payment Mode</InputLabel>
                  <Select
                    name="paymentMode"
                    value={form.paymentMode}
                    label="Payment Mode"
                    onChange={handlePaymentModeChange}
                  >
                    <MenuItem value="" disabled>Select Payment Mode</MenuItem>
                    <MenuItem value="Cash">Cash</MenuItem>
                    <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
                    <MenuItem value="Cheque">Cheque</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              {form.paymentMode === 'Bank Transfer' && (
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Transaction ID"
                    name="transactionId"
                    value={form.transactionId}
                    onChange={handleFormChange}
                    placeholder="Enter Transaction ID"
                    required
                  />
                </Grid>
              )}
              {form.paymentMode === 'Cheque' && (
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Cheque Number"
                    name="chequeNumber"
                    value={form.chequeNumber}
                    onChange={handleFormChange}
                    placeholder="Enter Cheque Number"
                    required
                  />
                </Grid>
              )}
            </Grid>
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Button type="submit" variant="contained">
                Pay Salary
              </Button>
            </Box>
          </form>
        </Paper>
      ) : (
        <Alert severity="warning" sx={{ mb: 4 }}>
          Salary payment form is restricted. You can only view existing salary records.
        </Alert>
      )}

      {/* Salary Payment Records */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Salary Payment Records</Typography>
        <TextField
          fullWidth
          label="Search salary records..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          sx={{ mb: 3 }}
          InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
        />
        <TableContainer>
          <Table id="salaryTable">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#17a2b8' }}>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Date</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Employee ID</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Employee Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Designation</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Salary Month</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Basic Salary</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Allowances</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Deductions</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Net Salary</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Payment Mode</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Transaction/Cheque No</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRecords.length > 0 ? filteredRecords.map((record, idx) => (
                <TableRow 
                  key={record.id} 
                  hover 
                  sx={{ 
                    backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white', 
                    '&:hover': { backgroundColor: '#e9ecef' } 
                  }}
                >
                  <TableCell>{record.date}</TableCell>
                  <TableCell>{record.employee_id}</TableCell>
                  <TableCell>{record.employee_name}</TableCell>
                  <TableCell>{record.designation}</TableCell>
                  <TableCell>{record.salary_month}</TableCell>
                  <TableCell>₹{record.basic_salary.toLocaleString()}</TableCell>
                  <TableCell>₹{record.allowances.toLocaleString()}</TableCell>
                  <TableCell>₹{record.deductions.toLocaleString()}</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>
                    ₹{record.net_salary.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={record.payment_mode} 
                      color={getPaymentModeColor(record.payment_mode) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{record.txn_cheque_no}</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={11} align="center">
                    No salary records found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Salary;
