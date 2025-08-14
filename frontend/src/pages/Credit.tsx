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
  Fab,
  InputAdornment
} from '@mui/material';


interface CreditRecord {
  date: string;
  invoiceNumber: string;
  customerCategory: string;
  name: string;
  contact: string;
  email: string;
  productCode: string;
  product: string;
  quantity: number;
  totalamount: number;
  gstNumber: string;
  address: string;
}

const creditRecords: CreditRecord[] = [
  {
    date: '2025-08-01',
    invoiceNumber: 'INV-2025-001',
    customerCategory: 'Retail',
    name: 'ABC Corporation',
    contact: '9876543210',
    email: 'abc@corp.com',
    productCode: 'PD001',
    product: 'Plastic Container',
    quantity: 10,
    totalamount: 15000,
    gstNumber: '27ABCDE1234F1Z5',
    address: 'Mumbai, India'
  },
  {
    date: '2025-08-02',
    invoiceNumber: 'INV-2025-015',
    customerCategory: 'Wholesale',
    name: 'XYZ Industries',
    contact: '9876543211',
    email: 'xyz@ind.com',
    productCode: 'PD002',
    product: 'Metal Housing',
    quantity: 5,
    totalamount: 8500,
    gstNumber: '27FGHIJ5678K2L6',
    address: 'Pune, India'
  },
  {
    date: '2025-08-03',
    invoiceNumber: 'INV-2025-022',
    customerCategory: 'Retail',
    name: 'Tech Solutions',
    contact: '9876543212',
    email: 'tech@solutions.com',
    productCode: 'PD003',
    product: 'Rubber Gasket',
    quantity: 20,
    totalamount: 12000,
    gstNumber: '07MNOPQ9012R3S7',
    address: 'Delhi, India'
  }
];

const Credit = () => {
  // Simulate permission (replace with real permission logic as needed)
  const hasManageAccounts = false;
  const hasManageCredits = false;

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Credit
        </Typography>
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Home</strong> / Credit
          </Typography>
        </Box>
      </Box>

      {/* Permission-based access alerts */}
      {!hasManageAccounts && (
        <Box sx={{ mb: 2 }}>
          <Paper elevation={2} sx={{ p: 2, background: '#e3f2fd', color: '#1976d2' }}>
            <strong>Info:</strong> You have read-only access to credit data. Contact your administrator for write permissions.
          </Paper>
        </Box>
      )}
      {!hasManageCredits && (
        <Box sx={{ mb: 2 }}>
          <Paper elevation={2} sx={{ p: 2, background: '#fff3cd', color: '#856404' }}>
            <strong>Warning:</strong> Credit management features are restricted. You can only view existing credit records.
          </Paper>
        </Box>
      )}

      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>
          Credit Details
        </Typography>
        <TableContainer>
          <Table id="productTable" sx={{ minWidth: 1200 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'rgb(114, 168, 248)' }}>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Date</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Invoice Number</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Customer Category</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Contact</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Email</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Product Code</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Product</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Quantity</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Credit Amount</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>GST Number</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600, textAlign: 'center' }}>Address</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {creditRecords.length > 0 ? creditRecords.map((row, idx) => (
                <TableRow key={idx} hover sx={{ backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white', '&:hover': { backgroundColor: '#e9ecef' } }}>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.invoiceNumber}</TableCell>
                  <TableCell>{row.customerCategory}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.contact}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.productCode}</TableCell>
                  <TableCell>{row.product}</TableCell>
                  <TableCell>{row.quantity}</TableCell>
                  <TableCell>₹{row.totalamount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                  <TableCell>{row.gstNumber}</TableCell>
                  <TableCell>{row.address}</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={12} align="center">
                    No records found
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

export default Credit;
