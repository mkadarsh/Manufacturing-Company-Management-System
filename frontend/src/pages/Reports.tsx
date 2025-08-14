import React, { useState, useEffect } from 'react';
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
  Grid,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Breadcrumbs,
  Link,
  Chip,
  Divider
} from '@mui/material';
import {
  NavigateNext as NavigateNextIcon,
  Assessment as AssessmentIcon,
  PictureAsPdf as PdfIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  AccountBalance as AccountBalanceIcon,
  Work as WorkIcon,
  Factory as FactoryIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { canAccess } from '../utils/permissions';

interface ReportData {
  type: 'daily' | 'monthly';
  date?: string;
  month?: string;
  displayDate: string;
  accounts?: {
    opening_balance: number;
    credit: number;
    debit: number;
    closing_balance: number;
  };
  credits: any[];
  debits: any[];
  salaries: any[];
  production: any[];
  totals: {
    totalCredits: number;
    totalDebits: number;
    totalSalary: number;
    netProfit: number;
    totalProduction: number;
  };
}

const Reports: React.FC = () => {
  const { user } = useAuth();
  const [reportType, setReportType] = useState<'daily' | 'monthly'>('daily');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check user permissions using the proper permission system
  const hasViewReports = canAccess(user, 'view_reports');

  const generateReport = async () => {
    if (!hasViewReports) {
      setError('You do not have permission to generate reports.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Simulate API call - replace with actual backend integration
      const reportData = await fetchReportData();
      setReportData(reportData);
    } catch (err) {
      console.error('Error generating report:', err);
      setError('Failed to generate report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchReportData = async (): Promise<ReportData> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const isDaily = reportType === 'daily';
    const targetDate = isDaily ? selectedDate : selectedMonth;

    // Generate sample data based on the selected date/month
    const sampleData: ReportData = {
      type: reportType,
      date: isDaily ? selectedDate : undefined,
      month: !isDaily ? selectedMonth : undefined,
      displayDate: isDaily 
        ? new Date(selectedDate).toLocaleDateString('en-GB', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })
        : new Date(selectedMonth + '-01').toLocaleDateString('en-GB', { 
            year: 'numeric', 
            month: 'long' 
          }),
      accounts: {
        opening_balance: 50000,
        credit: Math.random() * 25000 + 10000,
        debit: Math.random() * 15000 + 5000,
        closing_balance: 0
      },
      credits: generateSampleCredits(isDaily ? 5 : 20),
      debits: generateSampleDebits(isDaily ? 3 : 15),
      salaries: generateSampleSalaries(isDaily ? 2 : 10),
      production: generateSampleProduction(isDaily ? 3 : 15),
      totals: {
        totalCredits: 0,
        totalDebits: 0,
        totalSalary: 0,
        netProfit: 0,
        totalProduction: 0
      }
    };

    // Calculate closing balance
    if (sampleData.accounts) {
      sampleData.accounts.closing_balance = 
        sampleData.accounts.opening_balance + 
        sampleData.accounts.credit - 
        sampleData.accounts.debit;
    }

    // Calculate totals
    sampleData.totals.totalCredits = sampleData.credits.reduce((sum, item) => sum + item.totalamount, 0);
    sampleData.totals.totalDebits = sampleData.debits.reduce((sum, item) => sum + item.amount, 0);
    sampleData.totals.totalSalary = sampleData.salaries.reduce((sum, item) => sum + item.net_salary, 0);
    sampleData.totals.totalProduction = sampleData.production.reduce((sum, item) => sum + item.quantity, 0);
    sampleData.totals.netProfit = sampleData.totals.totalCredits - (sampleData.totals.totalDebits + sampleData.totals.totalSalary);

    return sampleData;
  };

  const generateSampleCredits = (count: number) => {
    const customers = ['ABC Industries', 'XYZ Corp', 'PQR Ltd', 'MNO Enterprises', 'DEF Solutions'];
    const products = ['Plastic Containers', 'Bottles', 'Packaging Materials', 'Industrial Parts', 'Custom Molding'];
    
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      invoice_number: `INV-${1000 + i}`,
      name: customers[Math.floor(Math.random() * customers.length)],
      product: products[Math.floor(Math.random() * products.length)],
      totalamount: Math.floor(Math.random() * 50000) + 10000,
      date: selectedDate
    }));
  };

  const generateSampleDebits = (count: number) => {
    const categories = ['Electricity Bill', 'Water Bill', 'Rent', 'Raw Materials', 'Maintenance'];
    
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      voucher_number: `VCH-${2000 + i}`,
      bill_number: `BILL-${3000 + i}`,
      category: categories[Math.floor(Math.random() * categories.length)],
      particulars: `Monthly ${categories[Math.floor(Math.random() * categories.length)]} payment`,
      amount: Math.floor(Math.random() * 15000) + 1000,
      date: selectedDate
    }));
  };

  const generateSampleSalaries = (count: number) => {
    const designations = ['Manager', 'Supervisor', 'Operator', 'Technician', 'Quality Controller'];
    
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      employee_id: `EMP-${100 + i}`,
      employee_name: `Employee ${i + 1}`,
      designation: designations[Math.floor(Math.random() * designations.length)],
      salary_month: selectedMonth,
      net_salary: Math.floor(Math.random() * 30000) + 15000,
      payment_mode: Math.random() > 0.5 ? 'Bank Transfer' : 'Cash'
    }));
  };

  const generateSampleProduction = (count: number) => {
    const products = ['Plastic Containers', 'Bottles', 'Packaging Materials', 'Industrial Parts', 'Custom Molding'];
    const statuses = ['Completed', 'Running', 'Pending', 'Suspended'];
    
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      product_code: `PRD-${400 + i}`,
      product_name: products[Math.floor(Math.random() * products.length)],
      quantity: Math.floor(Math.random() * 1000) + 100,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      issue: Math.random() > 0.7 ? 'Quality check pending' : null,
      production_date: selectedDate
    }));
  };

  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'success';
      case 'running': return 'primary';
      case 'pending': return 'warning';
      case 'suspended': return 'error';
      default: return 'default';
    }
  };

  const exportToPDF = () => {
    // Simulate PDF export functionality
    const filename = reportData?.type === 'daily' 
      ? `Skanda_Plastics_Daily_Report_${selectedDate}.pdf`
      : `Skanda_Plastics_Monthly_Report_${selectedMonth}.pdf`;
    
    alert(`PDF export functionality would generate: ${filename}`);
  };

  if (!hasViewReports) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">
          <strong>Access Denied:</strong> You do not have permission to view reports. 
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
        <Typography color="text.primary">Reports</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#2c3e50' }}>
          <AssessmentIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Reports
        </Typography>
      </Box>

      {/* Report Generation Controls */}
      <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Grid container spacing={3} alignItems="end">
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={reportType}
                  label="Report Type"
                  onChange={(e) => setReportType(e.target.value as 'daily' | 'monthly')}
                >
                  <MenuItem value="daily">Daily</MenuItem>
                  <MenuItem value="monthly">Monthly</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={4}>
              {reportType === 'daily' ? (
                <TextField
                  fullWidth
                  label="Select Date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              ) : (
                <TextField
                  fullWidth
                  label="Select Month"
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              )}
            </Grid>

            <Grid item xs={12} md={4}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={generateReport}
                disabled={loading}
                sx={{ py: 1.5 }}
              >
                {loading ? 'Generating...' : 'Generate Report'}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Report Content */}
      {reportData && (
        <Box>
          {/* Report Header */}
          <Card sx={{ mb: 4, boxShadow: 3 }} id="reportContent">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  component="img"
                  src="/assets/img/logo.jpg"
                  alt="Skanda Logo"
                  sx={{ height: 60, mr: 2 }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 0 }}>
                    ABC Plastics
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {reportData.type === 'daily' ? 'Daily Report' : 'Monthly Report'}
                  </Typography>
                </Box>
              </Box>
              
              <Typography variant="h6" sx={{ mb: 2 }}>
                <strong>
                  {reportData.type === 'daily' ? 'Date:' : 'Month:'} {reportData.displayDate}
                </strong>
              </Typography>

              {/* Account Summary */}
              {reportData.accounts && (
                <Card sx={{ mb: 3, bgcolor: '#f8f9fa' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, color: '#1976d2', fontWeight: 'bold' }}>
                      <AccountBalanceIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Account Summary
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Opening Balance</Typography>
                        <Typography variant="h6" fontWeight="bold">
                          {formatCurrency(reportData.accounts.opening_balance)}
                        </Typography>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Total Credits</Typography>
                        <Typography variant="h6" fontWeight="bold" color="success.main">
                          {formatCurrency(reportData.accounts.credit)}
                        </Typography>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Total Debits</Typography>
                        <Typography variant="h6" fontWeight="bold" color="error.main">
                          {formatCurrency(reportData.accounts.debit)}
                        </Typography>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Typography variant="body2" color="text.secondary">Closing Balance</Typography>
                        <Typography variant="h6" fontWeight="bold">
                          {formatCurrency(reportData.accounts.closing_balance)}
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              )}

              {/* Income Transactions */}
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, color: '#2e7d32', fontWeight: 'bold' }}>
                    <TrendingUpIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Income Transactions
                  </Typography>
                  {reportData.credits.length > 0 ? (
                    <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Invoice Number</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Customer</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Product</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {reportData.credits.map((credit, index) => (
                            <TableRow key={index} hover>
                              <TableCell>
                                <Chip label={credit.invoice_number} color="primary" size="small" />
                              </TableCell>
                              <TableCell>{credit.name}</TableCell>
                              <TableCell>{credit.product}</TableCell>
                              <TableCell sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                                {formatCurrency(credit.totalamount)}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Typography color="text.secondary">No income transactions for this period.</Typography>
                  )}
                  {reportData.credits.length > 0 && (
                    <Box sx={{ mt: 2, textAlign: 'right' }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                        Total: {formatCurrency(reportData.totals.totalCredits)}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>

              {/* Expense Transactions */}
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, color: '#d32f2f', fontWeight: 'bold' }}>
                    <TrendingDownIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Expense Transactions
                  </Typography>
                  {reportData.debits.length > 0 ? (
                    <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Voucher Number</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Bill Number</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Particulars</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {reportData.debits.map((debit, index) => (
                            <TableRow key={index} hover>
                              <TableCell>
                                <Chip label={debit.voucher_number} color="secondary" size="small" />
                              </TableCell>
                              <TableCell>{debit.bill_number}</TableCell>
                              <TableCell>
                                <Chip label={debit.category} variant="outlined" size="small" />
                              </TableCell>
                              <TableCell>{debit.particulars}</TableCell>
                              <TableCell sx={{ fontWeight: 'bold', color: '#d32f2f' }}>
                                {formatCurrency(debit.amount)}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Typography color="text.secondary">No expense transactions for this period.</Typography>
                  )}
                  {reportData.debits.length > 0 && (
                    <Box sx={{ mt: 2, textAlign: 'right' }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#d32f2f' }}>
                        Total: {formatCurrency(reportData.totals.totalDebits)}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>

              {/* Salary Payments */}
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, color: '#1976d2', fontWeight: 'bold' }}>
                    <WorkIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Salary Payments
                  </Typography>
                  {reportData.salaries.length > 0 ? (
                    <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Employee ID</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Employee Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Designation</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Salary Month</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Net Salary</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Payment Mode</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {reportData.salaries.map((salary, index) => (
                            <TableRow key={index} hover>
                              <TableCell>{salary.employee_id}</TableCell>
                              <TableCell>{salary.employee_name}</TableCell>
                              <TableCell>
                                <Chip label={salary.designation} color="info" size="small" />
                              </TableCell>
                              <TableCell>{salary.salary_month}</TableCell>
                              <TableCell sx={{ fontWeight: 'bold' }}>
                                {formatCurrency(salary.net_salary)}
                              </TableCell>
                              <TableCell>{salary.payment_mode}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Typography color="text.secondary">No salary payments for this period.</Typography>
                  )}
                  {reportData.salaries.length > 0 && (
                    <Box sx={{ mt: 2, textAlign: 'right' }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                        Total: {formatCurrency(reportData.totals.totalSalary)}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>

              {/* Production Summary */}
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, color: '#ed6c02', fontWeight: 'bold' }}>
                    <FactoryIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Production Summary
                  </Typography>
                  {reportData.production.length > 0 ? (
                    <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Product Code</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Product Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Quantity</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Issue</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {reportData.production.map((production, index) => (
                            <TableRow key={index} hover>
                              <TableCell>{production.product_code}</TableCell>
                              <TableCell>{production.product_name}</TableCell>
                              <TableCell sx={{ fontWeight: 'bold' }}>
                                {production.quantity.toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <Chip 
                                  label={production.status} 
                                  color={getStatusColor(production.status) as any}
                                  size="small" 
                                />
                              </TableCell>
                              <TableCell>
                                {production.issue || 'No Issues'}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Typography color="text.secondary">No production data for this period.</Typography>
                  )}
                  {reportData.production.length > 0 && (
                    <Box sx={{ mt: 2, textAlign: 'right' }}>
                      <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ed6c02' }}>
                        Total Production: {reportData.totals.totalProduction.toLocaleString()} Units
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>

              {/* Financial Summary */}
              <Card sx={{ bgcolor: '#f0f7ff' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                    Financial Summary
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6} md={3}>
                      <Typography variant="body2" color="text.secondary">Net Profit</Typography>
                      <Typography 
                        variant="h6" 
                        fontWeight="bold" 
                        color={reportData.totals.netProfit >= 0 ? 'success.main' : 'error.main'}
                      >
                        {formatCurrency(reportData.totals.netProfit)}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {/* Export Button */}
          <Box sx={{ textAlign: 'right', mb: 3 }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<PdfIcon />}
              onClick={exportToPDF}
              sx={{ px: 4 }}
            >
              Export to PDF
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Reports;
