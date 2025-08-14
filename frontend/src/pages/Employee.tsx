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
  InputAdornment,
  Alert
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

interface Employee {
  id: number;
  employee_id: string;
  name: string;
  designation: string;
  basic_salary: number;
  contact: string;
  email: string;
  joining_date: string;
  bank_name: string;
  account_number: string;
  ifsc: string;
  branch: string;
}

const initialEmployees: Employee[] = [
  {
    id: 1,
    employee_id: 'EMP0001',
    name: 'John Doe',
    designation: 'Production Manager',
    basic_salary: 50000,
    contact: '9876543210',
    email: 'john.doe@company.com',
    joining_date: '2023-01-15',
    bank_name: 'State Bank of India',
    account_number: '1234567890',
    ifsc: 'SBIN0001234',
    branch: 'Main Branch'
  },
  {
    id: 2,
    employee_id: 'EMP0002',
    name: 'Jane Smith',
    designation: 'Quality Analyst',
    basic_salary: 35000,
    contact: '9876543211',
    email: 'jane.smith@company.com',
    joining_date: '2023-03-20',
    bank_name: 'HDFC Bank',
    account_number: '0987654321',
    ifsc: 'HDFC0002345',
    branch: 'City Branch'
  },
  {
    id: 3,
    employee_id: 'EMP0003',
    name: 'Mike Johnson',
    designation: 'Machine Operator',
    basic_salary: 25000,
    contact: '9876543212',
    email: 'mike.johnson@company.com',
    joining_date: '2023-06-10',
    bank_name: 'ICICI Bank',
    account_number: '1122334455',
    ifsc: 'ICIC0003456',
    branch: 'Industrial Branch'
  }
];

const Employee = () => {
  // Simulate permissions (replace with real permission logic)
  const hasViewEmployees = true;
  const hasCreateEmployees = false;
  const hasEditEmployees = false;
  const hasDeleteEmployees = false;
  const hasManageEmployees = hasCreateEmployees || hasEditEmployees || hasDeleteEmployees;

  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [form, setForm] = useState({
    employee_id: '',
    name: '',
    designation: '',
    basic_salary: '',
    contact: '',
    email: '',
    joining_date: '',
    bank_name: '',
    account_number: '',
    ifsc: '',
    branch: ''
  });
  const [search, setSearch] = useState('');

  // Generate next employee ID
  const generateNextEmployeeId = () => {
    if (employees.length === 0) return 'EMP0001';
    const lastEmployee = employees.reduce((prev, current) => 
      parseInt(prev.employee_id.substring(3)) > parseInt(current.employee_id.substring(3)) ? prev : current
    );
    const nextNum = parseInt(lastEmployee.employee_id.substring(3)) + 1;
    return `EMP${nextNum.toString().padStart(4, '0')}`;
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name as string]: value }));
  };

  const handleEdit = (employee: Employee) => {
    if (!hasEditEmployees) return;
    setEditingEmployee(employee);
    setForm({
      employee_id: employee.employee_id,
      name: employee.name,
      designation: employee.designation,
      basic_salary: employee.basic_salary.toString(),
      contact: employee.contact,
      email: employee.email,
      joining_date: employee.joining_date,
      bank_name: employee.bank_name,
      account_number: employee.account_number,
      ifsc: employee.ifsc,
      branch: employee.branch
    });
  };

  const handleDelete = (id: number) => {
    if (!hasDeleteEmployees) return;
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasCreateEmployees && !hasEditEmployees) return;

    const employeeData = {
      ...form,
      basic_salary: parseFloat(form.basic_salary),
      employee_id: editingEmployee ? form.employee_id : generateNextEmployeeId()
    };

    if (editingEmployee) {
      // Update existing employee
      setEmployees(employees.map(emp => 
        emp.id === editingEmployee.id 
          ? { ...emp, ...employeeData }
          : emp
      ));
    } else {
      // Add new employee
      const newEmployee: Employee = {
        id: Math.max(...employees.map(e => e.id), 0) + 1,
        ...employeeData
      };
      setEmployees([newEmployee, ...employees]);
    }

    // Reset form
    setForm({
      employee_id: '',
      name: '',
      designation: '',
      basic_salary: '',
      contact: '',
      email: '',
      joining_date: '',
      bank_name: '',
      account_number: '',
      ifsc: '',
      branch: ''
    });
    setEditingEmployee(null);
  };

  const handleCancel = () => {
    setEditingEmployee(null);
    setForm({
      employee_id: '',
      name: '',
      designation: '',
      basic_salary: '',
      contact: '',
      email: '',
      joining_date: '',
      bank_name: '',
      account_number: '',
      ifsc: '',
      branch: ''
    });
  };

  const filteredEmployees = employees.filter(emp =>
    Object.values(emp).some(val =>
      val.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  if (!hasViewEmployees) {
    return (
      <Box>
        <Alert severity="error">
          You don't have permission to view employee data. Contact your administrator.
        </Alert>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Employees
        </Typography>
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Home</strong> / Employees
          </Typography>
        </Box>
      </Box>

      {/* Permission-based access alerts */}
      {!hasManageEmployees && (
        <Alert severity="info" sx={{ mb: 2 }}>
          You have read-only access to employee data. Contact your administrator for employee management permissions.
        </Alert>
      )}

      {/* Employee Form */}
      {(hasCreateEmployees || (hasEditEmployees && editingEmployee)) ? (
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
            {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
          </Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Employee ID"
                  name="employee_id"
                  value={editingEmployee ? form.employee_id : generateNextEmployeeId()}
                  InputProps={{ readOnly: true }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Employee Name"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Designation"
                  name="designation"
                  value={form.designation}
                  onChange={handleFormChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Basic Salary"
                  name="basic_salary"
                  type="number"
                  value={form.basic_salary}
                  onChange={handleFormChange}
                  InputProps={{ 
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                    inputProps: { min: 0, step: 0.01 }
                  }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Contact"
                  name="contact"
                  value={form.contact}
                  onChange={handleFormChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleFormChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Joining Date"
                  name="joining_date"
                  type="date"
                  value={form.joining_date}
                  onChange={handleFormChange}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Bank Name"
                  name="bank_name"
                  value={form.bank_name}
                  onChange={handleFormChange}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Account Number"
                  name="account_number"
                  value={form.account_number}
                  onChange={handleFormChange}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="IFSC Code"
                  name="ifsc"
                  value={form.ifsc}
                  onChange={handleFormChange}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Branch"
                  name="branch"
                  value={form.branch}
                  onChange={handleFormChange}
                />
              </Grid>
            </Grid>
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Button type="submit" variant="contained" sx={{ mr: 2 }}>
                {editingEmployee ? 'Update Employee' : 'Add Employee'}
              </Button>
              {editingEmployee && (
                <Button variant="outlined" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
            </Box>
          </form>
        </Paper>
      ) : (
        <Alert severity="warning" sx={{ mb: 4 }}>
          Employee management form is restricted. You can only view existing employee records.
        </Alert>
      )}

      {/* Employee Details Table */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Employee Details</Typography>
        <TextField
          fullWidth
          label="Search employees..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          sx={{ mb: 3 }}
          InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
        />
        <TableContainer>
          <Table id="employeeTable">
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1976d2' }}>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Employee ID</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Designation</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Basic Salary</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Contact</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Email</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Joining Date</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Bank Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Account Number</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>IFSC Code</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Branch</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmployees.length > 0 ? filteredEmployees.map((employee, idx) => (
                <TableRow 
                  key={employee.id} 
                  hover 
                  sx={{ 
                    backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white', 
                    '&:hover': { backgroundColor: '#e9ecef' } 
                  }}
                >
                  <TableCell>{employee.employee_id}</TableCell>
                  <TableCell>{employee.name}</TableCell>
                  <TableCell>{employee.designation}</TableCell>
                  <TableCell>₹{employee.basic_salary.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                  <TableCell>{employee.contact}</TableCell>
                  <TableCell>{employee.email}</TableCell>
                  <TableCell>{employee.joining_date}</TableCell>
                  <TableCell>{employee.bank_name}</TableCell>
                  <TableCell>{employee.account_number}</TableCell>
                  <TableCell>{employee.ifsc}</TableCell>
                  <TableCell>{employee.branch}</TableCell>
                  <TableCell>
                    {hasEditEmployees && (
                      <Button
                        size="small"
                        variant="outlined"
                        color="warning"
                        onClick={() => handleEdit(employee)}
                        sx={{ mr: 1, minWidth: '70px' }}
                      >
                        Edit
                      </Button>
                    )}
                    {hasDeleteEmployees && (
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        onClick={() => handleDelete(employee.id)}
                        sx={{ minWidth: '70px' }}
                      >
                        Delete
                      </Button>
                    )}
                    {!hasEditEmployees && !hasDeleteEmployees && (
                      <span style={{ color: '#6c757d' }}>No actions available</span>
                    )}
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={12} align="center">
                    No employees found.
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

export default Employee;
