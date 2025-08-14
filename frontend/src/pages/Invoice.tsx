import React, { useState, useEffect } from 'react';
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
  Divider,
  Alert,
  IconButton,
  Tabs,
  Tab
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

// Interfaces
interface Product {
  product_code: string;
  product_name: string;
  sell_price: number;
}

interface SelectedProduct {
  id: number;
  code: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface PreOrder {
  order_no: string;
  customer_name: string;
  contact: string;
  email: string;
  total_amount: number;
}

interface InvoiceRecord {
  id: string;
  date: string;
  invoice_number: string;
  order_number?: string;
  customer_category: string;
  name: string;
  contact: string;
  email: string;
  gst_number: string;
  address: string;
  product_code: string;
  product: string;
  quantity: string;
  totalamount: number;
}

// Sample data
const sampleProducts: Product[] = [
  { product_code: 'PROD001', product_name: 'Plastic Container 1L', sell_price: 45.00 },
  { product_code: 'PROD002', product_name: 'Plastic Bottle 500ml', sell_price: 25.00 },
  { product_code: 'PROD003', product_name: 'Food Storage Box', sell_price: 80.00 },
  { product_code: 'PROD004', product_name: 'Plastic Jar 750ml', sell_price: 35.00 }
];

const samplePreOrders: PreOrder[] = [
  { order_no: 'ORD001', customer_name: 'ABC Corporation', contact: '9876543210', email: 'abc@corp.com', total_amount: 15000 },
  { order_no: 'ORD002', customer_name: 'XYZ Industries', contact: '9876543211', email: 'xyz@industries.com', total_amount: 25000 }
];

const Invoice = () => {
  const [tabValue, setTabValue] = useState(0);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'info' | 'warning'>('success');
  
  // Form state
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    invoice_number: '',
    order_number: '',
    customer_category: '',
    name: '',
    contact: '',
    email: '',
    gst_number: '',
    address: '',
    totalamount: '0.00'
  });

  // Product selection
  const [selectedProductCode, setSelectedProductCode] = useState('');
  const [productQuantity, setProductQuantity] = useState(1);
  const [productPrice, setProductPrice] = useState(0);
  const [productTotal, setProductTotal] = useState(0);
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const [productCounter, setProductCounter] = useState(0);

  // Generate next invoice number
  const generateInvoiceNumber = () => {
    const nextNum = Math.floor(Math.random() * 999999) + 1;
    return `INV-${nextNum.toString().padStart(6, '0')}`;
  };

  // Sample invoice records
  const [invoiceRecords] = useState<InvoiceRecord[]>([
    {
      id: '1',
      date: '2025-08-01',
      invoice_number: 'INV-000001',
      order_number: 'ORD001',
      customer_category: 'B2B',
      name: 'ABC Corporation',
      contact: '9876543210',
      email: 'abc@corp.com',
      gst_number: '27AAAAA0000A1Z5',
      address: '123 Business Street, City',
      product_code: 'PROD001, PROD002',
      product: 'Plastic Container 1L, Plastic Bottle 500ml',
      quantity: '10, 20',
      totalamount: 950
    }
  ]);

  // Initialize invoice number
  useEffect(() => {
    setFormData(prev => ({ ...prev, invoice_number: generateInvoiceNumber() }));
  }, []);

  // Auto-hide messages
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Handle form changes
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSelect = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name as string]: value }));
  };

  // Handle order number selection
  const handleOrderSelect = (e: SelectChangeEvent<string>) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, order_number: value }));
    
    if (value) {
      const preOrder = samplePreOrders.find(order => order.order_no === value);
      if (preOrder) {
        setFormData(prev => ({
          ...prev,
          name: preOrder.customer_name,
          contact: preOrder.contact,
          email: preOrder.email
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        name: '',
        contact: '',
        email: ''
      }));
      clearProducts();
    }
  };

  // Handle product selection
  const handleProductSelect = (e: SelectChangeEvent<string>) => {
    const productCode = e.target.value;
    setSelectedProductCode(productCode);
    
    if (productCode) {
      const product = sampleProducts.find(p => p.product_code === productCode);
      if (product) {
        setProductPrice(product.sell_price);
        setProductTotal(product.sell_price * productQuantity);
      }
    } else {
      setProductPrice(0);
      setProductTotal(0);
    }
  };

  // Handle quantity change
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const quantity = parseInt(e.target.value) || 1;
    setProductQuantity(quantity);
    setProductTotal(productPrice * quantity);
  };

  // Add product to invoice
  const addProductToInvoice = () => {
    if (!selectedProductCode || productQuantity <= 0) {
      setMessage('Please select a product and enter a valid quantity.');
      setMessageType('error');
      return;
    }

    // Check if product already exists
    const existingProduct = selectedProducts.find(p => p.code === selectedProductCode);
    if (existingProduct) {
      setMessage('This product is already added. Please remove it first if you want to change the quantity.');
      setMessageType('error');
      return;
    }

    const product = sampleProducts.find(p => p.product_code === selectedProductCode);
    if (!product) return;

    const newProduct: SelectedProduct = {
      id: productCounter,
      code: product.product_code,
      name: product.product_name,
      quantity: productQuantity,
      unitPrice: productPrice,
      totalPrice: productTotal
    };

    setSelectedProducts([...selectedProducts, newProduct]);
    setProductCounter(productCounter + 1);

    // Clear product selection
    setSelectedProductCode('');
    setProductQuantity(1);
    setProductPrice(0);
    setProductTotal(0);

    // Update total amount
    const newTotal = [...selectedProducts, newProduct].reduce((sum, p) => sum + p.totalPrice, 0);
    setFormData(prev => ({ ...prev, totalamount: newTotal.toFixed(2) }));

    setMessage('Product added successfully!');
    setMessageType('success');
  };

  // Remove product from invoice
  const removeProduct = (productId: number) => {
    const updatedProducts = selectedProducts.filter(p => p.id !== productId);
    setSelectedProducts(updatedProducts);
    
    const newTotal = updatedProducts.reduce((sum, p) => sum + p.totalPrice, 0);
    setFormData(prev => ({ ...prev, totalamount: newTotal.toFixed(2) }));
  };

  // Clear all products
  const clearProducts = () => {
    setSelectedProducts([]);
    setFormData(prev => ({ ...prev, totalamount: '0.00' }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedProducts.length === 0) {
      setMessage('Please add at least one product to the invoice.');
      setMessageType('error');
      return;
    }

    // Simulate invoice creation
    const invoiceData = {
      ...formData,
      products: selectedProducts
    };

    console.log('Invoice created:', invoiceData);
    setMessage('Invoice created and saved successfully! Stock updated automatically.');
    setMessageType('success');

    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      invoice_number: generateInvoiceNumber(),
      order_number: '',
      customer_category: '',
      name: '',
      contact: '',
      email: '',
      gst_number: '',
      address: '',
      totalamount: '0.00'
    });
    clearProducts();
    setProductCounter(0);
  };

  // Print invoice
  const printInvoice = () => {
    const printContent = `
      <div style="max-width:700px;margin:auto;padding:24px;border:1px solid #ccc;border-radius:8px;background:#fff;">
        <div style="text-align:center;">
          <h1 style="margin-bottom:0;color:#2d3e50;">ABC Plastics</h1>
           <p style="margin:0;">Plot 12, Industrial Area, Sector 21, Mumbai, INDIA – 400001</p>
        <p style="margin:0;">Contact: +91 98765 43210</p>
          <p style="margin:0;">Email: info@abcplastics.com</p>
          <p style="margin:0;">GSTIN: 32APBPM3597F1Z5</p>
          <hr style="margin:20px 0;">
        </div>
        <div style="text-align:center;">
          <h2 style="margin:0 0 16px 0;color:#4154f1;">INVOICE</h2>
        </div>
        <table style="width:100%;margin-bottom:16px;">
          <tr>
            <td><strong>Date:</strong> ${formData.date}</td>
            <td><strong>Invoice No:</strong> ${formData.invoice_number}</td>
          </tr>
          <tr>
            <td><strong>Order No:</strong> ${formData.order_number || 'N/A'}</td>
            <td><strong>Customer Category:</strong> ${formData.customer_category}</td>
          </tr>
          <tr>
            <td colspan="2"><strong>GST Number:</strong> ${formData.gst_number || 'N/A'}</td>
          </tr>
        </table>
        <table style="width:100%;margin-bottom:16px;">
          <tr>
            <td><strong>Name:</strong> ${formData.name}</td>
            <td><strong>Contact:</strong> ${formData.contact}</td>
          </tr>
          <tr>
            <td><strong>Email:</strong> ${formData.email}</td>
            <td><strong>Address:</strong> ${formData.address || 'N/A'}</td>
          </tr>
        </table>
        <h4 style="margin-top:24px;">Products</h4>
        <table border="1" cellpadding="5" cellspacing="0" style="width:100%;border-collapse:collapse;">
          <tr><th>Product Code</th><th>Product Name</th><th>Quantity</th><th>Unit Price (₹)</th><th>Total Price (₹)</th></tr>
          ${selectedProducts.map(product => 
            `<tr><td>${product.code}</td><td>${product.name}</td><td>${product.quantity}</td><td>₹${product.unitPrice.toFixed(2)}</td><td>₹${product.totalPrice.toFixed(2)}</td></tr>`
          ).join('')}
        </table>
        <div style="text-align:right;margin-top:16px;">
          <h3 style="color:#2eca6a;">Total Amount: ₹${formData.totalamount}</h3>
        </div>
        <hr>
        <div style="text-align:center;">
          <p style="margin:0;">Thank you for your business!</p>
          <p style="margin:0;">This is a computer-generated invoice and does not require a signature.</p>
          <p style="font-size: 0.8em; color: gray; margin-top:8px;">Generated on ${new Date().toLocaleString()}</p>
        </div>
      </div>
    `;

    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Invoice - ${formData.invoice_number}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              table { width: 100%; border-collapse: collapse; margin: 10px 0; }
              th, td { padding: 8px; text-align: left; border: 1px solid #ddd; }
              th { background-color: #f2f2f2; }
            </style>
          </head>
          <body>${printContent}</body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Invoice Management
        </Typography>
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Home</strong> / Invoice
          </Typography>
        </Box>
      </Box>

      {/* Messages */}
      {message && (
        <Alert severity={messageType} sx={{ mb: 2 }} onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Create Invoice" />
          <Tab label="Invoice Records" />
        </Tabs>
      </Paper>

      {/* Tab Content */}
      {tabValue === 0 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>Create New Invoice</Typography>
          
          <form onSubmit={handleSubmit}>
            {/* Basic Information */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleFormChange}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Invoice Number"
                  name="invoice_number"
                  value={formData.invoice_number}
                  InputProps={{ readOnly: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Order Number (Optional)</InputLabel>
                  <Select
                    name="order_number"
                    value={formData.order_number}
                    label="Order Number (Optional)"
                    onChange={handleOrderSelect}
                  >
                    <MenuItem value="">Select Order Number</MenuItem>
                    {samplePreOrders.map((order) => (
                      <MenuItem key={order.order_no} value={order.order_no}>
                        {order.order_no} - {order.customer_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            {/* Customer Information */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Customer Category</InputLabel>
                  <Select
                    name="customer_category"
                    value={formData.customer_category}
                    label="Customer Category"
                    onChange={handleFormSelect}
                  >
                    <MenuItem value="">Select Category</MenuItem>
                    <MenuItem value="B2B">B2B</MenuItem>
                    <MenuItem value="B2C">B2C</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Contact"
                  name="contact"
                  value={formData.contact}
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
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                />
              </Grid>
              {formData.customer_category === 'B2B' && (
                <>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="GST Number"
                      name="gst_number"
                      value={formData.gst_number}
                      onChange={handleFormChange}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Address"
                      name="address"
                      value={formData.address}
                      onChange={handleFormChange}
                      multiline
                      rows={3}
                    />
                  </Grid>
                </>
              )}
            </Grid>

            <Divider sx={{ my: 3 }} />

            {/* Product Selection */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Add Products</Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Product</InputLabel>
                  <Select
                    value={selectedProductCode}
                    label="Product"
                    onChange={handleProductSelect}
                  >
                    <MenuItem value="">Select Product</MenuItem>
                    {sampleProducts.map((product) => (
                      <MenuItem key={product.product_code} value={product.product_code}>
                        {product.product_code} - {product.product_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField
                  fullWidth
                  label="Quantity"
                  type="number"
                  value={productQuantity}
                  onChange={handleQuantityChange}
                  inputProps={{ min: 1 }}
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField
                  fullWidth
                  label="Unit Price"
                  value={productPrice.toFixed(2)}
                  InputProps={{ 
                    readOnly: true,
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField
                  fullWidth
                  label="Total Price"
                  value={productTotal.toFixed(2)}
                  InputProps={{ 
                    readOnly: true,
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>
                  }}
                />
              </Grid>
              <Grid item xs={12} md={2} sx={{ display: 'flex', alignItems: 'end' }}>
                <Button
                  fullWidth
                  variant="contained"
                  onClick={addProductToInvoice}
                  sx={{ height: 56 }}
                >
                  ➕ Add
                </Button>
              </Grid>
            </Grid>

            {/* Selected Products Table */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Selected Products</Typography>
            <TableContainer component={Paper} elevation={1} sx={{ mb: 3 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                    <TableCell><strong>Product Code</strong></TableCell>
                    <TableCell><strong>Product Name</strong></TableCell>
                    <TableCell align="center"><strong>Quantity</strong></TableCell>
                    <TableCell align="right"><strong>Unit Price (₹)</strong></TableCell>
                    <TableCell align="right"><strong>Total Price (₹)</strong></TableCell>
                    <TableCell align="center"><strong>Action</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedProducts.length > 0 ? selectedProducts.map((product) => (
                    <TableRow key={product.id} hover>
                      <TableCell>{product.code}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell align="center">{product.quantity}</TableCell>
                      <TableCell align="right">₹{product.unitPrice.toFixed(2)}</TableCell>
                      <TableCell align="right">₹{product.totalPrice.toFixed(2)}</TableCell>
                      <TableCell align="center">
                        <IconButton
                          color="error"
                          onClick={() => removeProduct(product.id)}
                          size="small"
                        >
                          🗑️
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ color: 'text.secondary', py: 3 }}>
                        No products added yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Total Amount */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Total Amount"
                  name="totalamount"
                  value={formData.totalamount}
                  InputProps={{
                    readOnly: true,
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>
                  }}
                  sx={{ 
                    '& .MuiInputBase-input': { 
                      fontWeight: 'bold',
                      fontSize: '1.2rem',
                      color: '#1976d2'
                    }
                  }}
                />
              </Grid>
            </Grid>

            {/* Form Actions */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button type="submit" variant="contained" size="large">
                Generate & Save Invoice
              </Button>
              <Button 
                variant="outlined" 
                onClick={printInvoice} 
                disabled={selectedProducts.length === 0}
              >
                Print Preview
              </Button>
              <Button 
                variant="outlined" 
                color="secondary" 
                onClick={clearProducts}
                disabled={selectedProducts.length === 0}
              >
                Clear Products
              </Button>
            </Box>
          </form>
        </Paper>
      )}

      {tabValue === 1 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 3 }}>Invoice Records</Typography>
          
          {/* Summary Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={3}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    Total Invoices
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                    {invoiceRecords.length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    Total Amount
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                    ₹{invoiceRecords.reduce((sum, inv) => sum + inv.totalamount, 0).toLocaleString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    B2B Invoices
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#ff9800' }}>
                    {invoiceRecords.filter(inv => inv.customer_category === 'B2B').length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card elevation={2}>
                <CardContent>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    B2C Invoices
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#9c27b0' }}>
                    {invoiceRecords.filter(inv => inv.customer_category === 'B2C').length}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Invoice Records Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell><strong>Date</strong></TableCell>
                  <TableCell><strong>Invoice No.</strong></TableCell>
                  <TableCell><strong>Order No.</strong></TableCell>
                  <TableCell><strong>Customer</strong></TableCell>
                  <TableCell><strong>Category</strong></TableCell>
                  <TableCell><strong>Contact</strong></TableCell>
                  <TableCell><strong>Total Amount</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {invoiceRecords.length > 0 ? invoiceRecords.map((record) => (
                  <TableRow key={record.id} hover>
                    <TableCell>{record.date}</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>{record.invoice_number}</TableCell>
                    <TableCell>{record.order_number || '-'}</TableCell>
                    <TableCell>{record.name}</TableCell>
                    <TableCell>
                      <Chip 
                        label={record.customer_category} 
                        size="small" 
                        color={record.customer_category === 'B2B' ? 'primary' : 'secondary'}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>{record.contact}</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                      ₹{record.totalamount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Button variant="outlined" size="small" sx={{ mr: 1 }}>
                        View
                      </Button>
                      <Button variant="outlined" size="small" color="secondary">
                        Print
                      </Button>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 3 }}>
                      No invoice records found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Box>
  );
};

export default Invoice;
