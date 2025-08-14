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
  Card,
  CardContent,
  Tabs,
  Tab,
  Chip,
  IconButton
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

// Interfaces
interface RawMaterial {
  raw_material_code: string;
  raw_material_name: string;
}

interface Product {
  product_code: string;
  product_name: string;
}

interface Supplier {
  id: string;
  name: string;
}

interface StockInRaw {
  id: number;
  date: string;
  raw_material_code: string;
  raw_material_name: string;
  quantity: number;
  supplier: string;
}

interface StockInProduct {
  id: number;
  date: string;
  product_code: string;
  product_name: string;
  quantity: number;
  batch_reference: string;
}

interface StockOutRaw {
  id: number;
  date: string;
  raw_material_code: string;
  raw_material_name: string;
  quantity: number;
  used_in: string;
}

interface StockOutProduct {
  id: number;
  date: string;
  product_code: string;
  product_name: string;
  quantity: number;
  destination: string;
}

interface StockItem {
  code: string;
  name: string;
  current_quantity: number;
  critical: boolean;
  low: boolean;
}

// Sample data
const initialRawMaterials: RawMaterial[] = [
  { raw_material_code: 'RM001', raw_material_name: 'Polypropylene Granules' },
  { raw_material_code: 'RM002', raw_material_name: 'HDPE Resin' },
  { raw_material_code: 'RM003', raw_material_name: 'PVC Powder' },
  { raw_material_code: 'RM004', raw_material_name: 'Calcium Carbonate' }
];

const initialProducts: Product[] = [
  { product_code: 'PROD001', product_name: 'Plastic Container 1L' },
  { product_code: 'PROD002', product_name: 'Plastic Bottle 500ml' },
  { product_code: 'PROD003', product_name: 'Food Storage Box' }
];

const initialSuppliers: Supplier[] = [
  { id: 'SUP001', name: 'ABC Raw Materials Ltd' },
  { id: 'SUP002', name: 'XYZ Chemical Supplies' },
  { id: 'SUP003', name: 'Premium Plastics Supply' }
];

const StockInOut = () => {
  const [tabValue, setTabValue] = useState(0);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  // Stock In data
  const [stockInRaw, setStockInRaw] = useState<StockInRaw[]>([
    {
      id: 1,
      date: '2025-08-01',
      raw_material_code: 'RM001',
      raw_material_name: 'Polypropylene Granules',
      quantity: 100,
      supplier: 'ABC Raw Materials Ltd'
    }
  ]);

  const [stockInProduct, setStockInProduct] = useState<StockInProduct[]>([
    {
      id: 1,
      date: '2025-08-01',
      product_code: 'PROD001',
      product_name: 'Plastic Container 1L',
      quantity: 50,
      batch_reference: 'BATCH001'
    }
  ]);

  // Stock Out data
  const [stockOutRaw, setStockOutRaw] = useState<StockOutRaw[]>([
    {
      id: 1,
      date: '2025-08-02',
      raw_material_code: 'RM001',
      raw_material_name: 'Polypropylene Granules',
      quantity: 25,
      used_in: 'Container Production'
    }
  ]);

  const [stockOutProduct, setStockOutProduct] = useState<StockOutProduct[]>([
    {
      id: 1,
      date: '2025-08-03',
      product_code: 'PROD001',
      product_name: 'Plastic Container 1L',
      quantity: 20,
      destination: 'Export Order EXP001'
    }
  ]);

  // Forms
  const [stockInRawForm, setStockInRawForm] = useState({
    date: new Date().toISOString().split('T')[0],
    raw_material_code: '',
    raw_material_name: '',
    quantity: '',
    supplier: ''
  });

  const [stockInProductForm, setStockInProductForm] = useState({
    date: new Date().toISOString().split('T')[0],
    product_code: '',
    product_name: '',
    quantity: '',
    batch_reference: ''
  });

  const [stockOutRawForm, setStockOutRawForm] = useState({
    date: new Date().toISOString().split('T')[0],
    raw_material_code: '',
    raw_material_name: '',
    quantity: '',
    used_in: ''
  });

  const [stockOutProductForm, setStockOutProductForm] = useState({
    date: new Date().toISOString().split('T')[0],
    product_code: '',
    product_name: '',
    quantity: '',
    destination: ''
  });

  // Search states
  const [searchStockInRaw, setSearchStockInRaw] = useState('');
  const [searchStockInProduct, setSearchStockInProduct] = useState('');
  const [searchStockOutRaw, setSearchStockOutRaw] = useState('');
  const [searchStockOutProduct, setSearchStockOutProduct] = useState('');
  const [searchStockRaw, setSearchStockRaw] = useState('');
  const [searchStockProduct, setSearchStockProduct] = useState('');

  // Calculate current stock
  const calculateStock = () => {
    const rawMaterialStock: StockItem[] = initialRawMaterials.map(material => {
      const totalIn = stockInRaw
        .filter(item => item.raw_material_code === material.raw_material_code)
        .reduce((sum, item) => sum + item.quantity, 0);
      
      const totalOut = stockOutRaw
        .filter(item => item.raw_material_code === material.raw_material_code)
        .reduce((sum, item) => sum + item.quantity, 0);
      
      const current = totalIn - totalOut;
      
      return {
        code: material.raw_material_code,
        name: material.raw_material_name,
        current_quantity: current,
        critical: current > 0 && current < 20,
        low: current >= 20 && current < 50
      };
    });

    const productStock: StockItem[] = initialProducts.map(product => {
      const totalIn = stockInProduct
        .filter(item => item.product_code === product.product_code)
        .reduce((sum, item) => sum + item.quantity, 0);
      
      const totalOut = stockOutProduct
        .filter(item => item.product_code === product.product_code)
        .reduce((sum, item) => sum + item.quantity, 0);
      
      const current = totalIn - totalOut;
      
      return {
        code: product.product_code,
        name: product.product_name,
        current_quantity: current,
        critical: current > 0 && current < 20,
        low: current >= 20 && current < 50
      };
    });

    return { rawMaterialStock, productStock };
  };

  const { rawMaterialStock, productStock } = calculateStock();
  const lowStockItems = [...rawMaterialStock, ...productStock].filter(item => item.critical || item.low);

  // Auto-hide messages
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Handle form changes
  const handleStockInRawChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStockInRawForm(prev => ({ ...prev, [name]: value }));
  };

  const handleStockInRawSelect = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setStockInRawForm(prev => ({ ...prev, [name as string]: value }));

    if (name === 'raw_material_code') {
      const material = initialRawMaterials.find(m => m.raw_material_code === value);
      if (material) {
        setStockInRawForm(prev => ({ ...prev, raw_material_name: material.raw_material_name }));
      }
    }
  };

  // Similar handlers for other forms...
  const handleStockInProductChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStockInProductForm(prev => ({ ...prev, [name]: value }));
  };

  const handleStockInProductSelect = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setStockInProductForm(prev => ({ ...prev, [name as string]: value }));

    if (name === 'product_code') {
      const product = initialProducts.find(p => p.product_code === value);
      if (product) {
        setStockInProductForm(prev => ({ ...prev, product_name: product.product_name }));
      }
    }
  };

  const handleStockOutRawChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStockOutRawForm(prev => ({ ...prev, [name]: value }));
  };

  const handleStockOutRawSelect = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setStockOutRawForm(prev => ({ ...prev, [name as string]: value }));

    if (name === 'raw_material_code') {
      const material = initialRawMaterials.find(m => m.raw_material_code === value);
      if (material) {
        setStockOutRawForm(prev => ({ ...prev, raw_material_name: material.raw_material_name }));
      }
    }
  };

  const handleStockOutProductChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStockOutProductForm(prev => ({ ...prev, [name]: value }));
  };

  const handleStockOutProductSelect = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setStockOutProductForm(prev => ({ ...prev, [name as string]: value }));

    if (name === 'product_code') {
      const product = initialProducts.find(p => p.product_code === value);
      if (product) {
        setStockOutProductForm(prev => ({ ...prev, product_name: product.product_name }));
      }
    }
  };

  // Submit handlers
  const handleStockInRawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { date, raw_material_code, raw_material_name, quantity, supplier } = stockInRawForm;

    if (!date || !raw_material_code || !raw_material_name || !quantity || !supplier) {
      setMessage('All fields are required');
      setMessageType('error');
      return;
    }

    if (parseFloat(quantity) <= 0) {
      setMessage('Quantity must be positive');
      setMessageType('error');
      return;
    }

    const newRecord: StockInRaw = {
      id: Math.max(...stockInRaw.map(r => r.id), 0) + 1,
      date,
      raw_material_code,
      raw_material_name,
      quantity: parseFloat(quantity),
      supplier
    };

    setStockInRaw([newRecord, ...stockInRaw]);
    setMessage('Raw material stock added successfully!');
    setMessageType('success');

    // Reset form
    setStockInRawForm({
      date: new Date().toISOString().split('T')[0],
      raw_material_code: '',
      raw_material_name: '',
      quantity: '',
      supplier: ''
    });
  };

  const handleStockInProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { date, product_code, product_name, quantity, batch_reference } = stockInProductForm;

    if (!date || !product_code || !product_name || !quantity) {
      setMessage('All fields are required');
      setMessageType('error');
      return;
    }

    if (parseFloat(quantity) <= 0) {
      setMessage('Quantity must be positive');
      setMessageType('error');
      return;
    }

    const newRecord: StockInProduct = {
      id: Math.max(...stockInProduct.map(r => r.id), 0) + 1,
      date,
      product_code,
      product_name,
      quantity: parseFloat(quantity),
      batch_reference
    };

    setStockInProduct([newRecord, ...stockInProduct]);
    setMessage('Product stock added successfully!');
    setMessageType('success');

    // Reset form
    setStockInProductForm({
      date: new Date().toISOString().split('T')[0],
      product_code: '',
      product_name: '',
      quantity: '',
      batch_reference: ''
    });
  };

  const handleStockOutRawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { date, raw_material_code, raw_material_name, quantity, used_in } = stockOutRawForm;

    if (!date || !raw_material_code || !raw_material_name || !quantity || !used_in) {
      setMessage('All fields are required');
      setMessageType('error');
      return;
    }

    const requestedQty = parseFloat(quantity);
    if (requestedQty <= 0) {
      setMessage('Quantity must be positive');
      setMessageType('error');
      return;
    }

    // Check available stock
    const availableStock = rawMaterialStock.find(item => item.code === raw_material_code);
    if (!availableStock || availableStock.current_quantity < requestedQty) {
      setMessage(`Insufficient stock! Available: ${availableStock?.current_quantity || 0}, Requested: ${requestedQty}`);
      setMessageType('error');
      return;
    }

    const newRecord: StockOutRaw = {
      id: Math.max(...stockOutRaw.map(r => r.id), 0) + 1,
      date,
      raw_material_code,
      raw_material_name,
      quantity: requestedQty,
      used_in
    };

    setStockOutRaw([newRecord, ...stockOutRaw]);
    setMessage('Raw material stock out recorded successfully!');
    setMessageType('success');

    // Reset form
    setStockOutRawForm({
      date: new Date().toISOString().split('T')[0],
      raw_material_code: '',
      raw_material_name: '',
      quantity: '',
      used_in: ''
    });
  };

  const handleStockOutProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { date, product_code, product_name, quantity, destination } = stockOutProductForm;

    if (!date || !product_code || !product_name || !quantity || !destination) {
      setMessage('All fields are required');
      setMessageType('error');
      return;
    }

    const requestedQty = parseFloat(quantity);
    if (requestedQty <= 0) {
      setMessage('Quantity must be positive');
      setMessageType('error');
      return;
    }

    // Check available stock
    const availableStock = productStock.find(item => item.code === product_code);
    if (!availableStock || availableStock.current_quantity < requestedQty) {
      setMessage(`Insufficient stock! Available: ${availableStock?.current_quantity || 0}, Requested: ${requestedQty}`);
      setMessageType('error');
      return;
    }

    const newRecord: StockOutProduct = {
      id: Math.max(...stockOutProduct.map(r => r.id), 0) + 1,
      date,
      product_code,
      product_name,
      quantity: requestedQty,
      destination
    };

    setStockOutProduct([newRecord, ...stockOutProduct]);
    setMessage('Product stock out recorded successfully!');
    setMessageType('success');

    // Reset form
    setStockOutProductForm({
      date: new Date().toISOString().split('T')[0],
      product_code: '',
      product_name: '',
      quantity: '',
      destination: ''
    });
  };

  // Filter functions
  const filterStockInRaw = stockInRaw.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchStockInRaw.toLowerCase())
    )
  );

  const filterStockInProduct = stockInProduct.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchStockInProduct.toLowerCase())
    )
  );

  const filterStockOutRaw = stockOutRaw.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchStockOutRaw.toLowerCase())
    )
  );

  const filterStockOutProduct = stockOutProduct.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchStockOutProduct.toLowerCase())
    )
  );

  const filterStockRaw = rawMaterialStock.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchStockRaw.toLowerCase())
    )
  );

  const filterStockProduct = productStock.filter(item =>
    Object.values(item).some(val =>
      val.toString().toLowerCase().includes(searchStockProduct.toLowerCase())
    )
  );

  const getStockIcon = (item: StockItem) => {
    if (item.current_quantity <= 0) return '❌';
    if (item.critical) return '⚠️';
    if (item.low) return '⚠️';
    return '✅';
  };

  const getStockColor = (item: StockItem) => {
    if (item.current_quantity <= 0) return 'error';
    if (item.critical) return 'error';
    if (item.low) return 'warning';
    return 'success';
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Stock In & Stock Out
        </Typography>
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Home</strong> / Stock In & Out
          </Typography>
        </Box>
      </Box>

      {/* Messages */}
      {message && (
        <Alert severity={messageType} sx={{ mb: 2 }} onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}

      {/* Low Stock Alerts */}
      {lowStockItems.length > 0 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>⚠️ Low Stock Alert!</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            <strong>Items Running Low:</strong>
          </Typography>
          <Box sx={{ mt: 1 }}>
            {lowStockItems.map((item, index) => (
              <Typography key={index} variant="body2">
                • <strong>{item.name}</strong> ({item.code}) - 
                <span style={{ color: item.critical ? '#d32f2f' : '#ed6c02', fontWeight: 'bold' }}>
                  {item.critical ? ' CRITICAL: ' : ' LOW: '}
                  Only {item.current_quantity.toFixed(2)} {rawMaterialStock.find(r => r.code === item.code) ? 'kg' : 'units'} remaining!
                </span>
              </Typography>
            ))}
          </Box>
        </Alert>
      )}

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Stock In" />
          <Tab label="Stock Out" />
          <Tab label="Stock" />
        </Tabs>
      </Paper>

      {/* Tab Content */}
      {tabValue === 0 && (
        <Box>
          {/* Raw Material Stock In Form */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Add Raw Material Stock In</Typography>
            <form onSubmit={handleStockInRawSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Date"
                    name="date"
                    type="date"
                    value={stockInRawForm.date}
                    onChange={handleStockInRawChange}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth required>
                    <InputLabel>Raw Material Code</InputLabel>
                    <Select
                      name="raw_material_code"
                      value={stockInRawForm.raw_material_code}
                      label="Raw Material Code"
                      onChange={handleStockInRawSelect}
                    >
                      <MenuItem value="">Select Raw Material Code</MenuItem>
                      {initialRawMaterials.map((material) => (
                        <MenuItem key={material.raw_material_code} value={material.raw_material_code}>
                          {material.raw_material_code}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Raw Material Name"
                    name="raw_material_name"
                    value={stockInRawForm.raw_material_name}
                    InputProps={{ readOnly: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Quantity (kg)"
                    name="quantity"
                    type="number"
                    value={stockInRawForm.quantity}
                    onChange={handleStockInRawChange}
                    inputProps={{ min: 0.01, step: 0.01 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth required>
                    <InputLabel>Supplier</InputLabel>
                    <Select
                      name="supplier"
                      value={stockInRawForm.supplier}
                      label="Supplier"
                      onChange={handleStockInRawSelect}
                    >
                      <MenuItem value="">Select Supplier</MenuItem>
                      {initialSuppliers.map((supplier) => (
                        <MenuItem key={supplier.id} value={supplier.name}>
                          {supplier.id} - {supplier.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button type="submit" variant="contained" sx={{ mr: 2 }}>Save</Button>
                <Button type="button" variant="outlined" color="error" onClick={() => setStockInRawForm({
                  date: new Date().toISOString().split('T')[0],
                  raw_material_code: '',
                  raw_material_name: '',
                  quantity: '',
                  supplier: ''
                })}>Reset</Button>
              </Box>
            </form>
          </Paper>

          {/* Product Stock In Form */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Add Product Stock In</Typography>
            <form onSubmit={handleStockInProductSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Date"
                    name="date"
                    type="date"
                    value={stockInProductForm.date}
                    onChange={handleStockInProductChange}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth required>
                    <InputLabel>Product Code</InputLabel>
                    <Select
                      name="product_code"
                      value={stockInProductForm.product_code}
                      label="Product Code"
                      onChange={handleStockInProductSelect}
                    >
                      <MenuItem value="">Select Product Code</MenuItem>
                      {initialProducts.map((product) => (
                        <MenuItem key={product.product_code} value={product.product_code}>
                          {product.product_code}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Product Name"
                    name="product_name"
                    value={stockInProductForm.product_name}
                    InputProps={{ readOnly: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Quantity"
                    name="quantity"
                    type="number"
                    value={stockInProductForm.quantity}
                    onChange={handleStockInProductChange}
                    inputProps={{ min: 1 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Batch/Reference"
                    name="batch_reference"
                    value={stockInProductForm.batch_reference}
                    onChange={handleStockInProductChange}
                  />
                </Grid>
              </Grid>
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button type="submit" variant="contained" sx={{ mr: 2 }}>Save</Button>
                <Button type="button" variant="outlined" color="error" onClick={() => setStockInProductForm({
                  date: new Date().toISOString().split('T')[0],
                  product_code: '',
                  product_name: '',
                  quantity: '',
                  batch_reference: ''
                })}>Reset</Button>
              </Box>
            </form>
          </Paper>

          {/* Stock In Tables */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Stock In Raw Materials</Typography>
            <TextField
              fullWidth
              label="Search raw material stock in records..."
              value={searchStockInRaw}
              onChange={e => setSearchStockInRaw(e.target.value)}
              sx={{ mb: 3 }}
              InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
            />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#17a2b8' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Raw Material Code</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Raw Material Name</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Quantity (kg)</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Supplier</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterStockInRaw.length > 0 ? filterStockInRaw.map((record, idx) => (
                    <TableRow key={record.id} hover sx={{ backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white' }}>
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.raw_material_code}</TableCell>
                      <TableCell>{record.raw_material_name}</TableCell>
                      <TableCell>{record.quantity}</TableCell>
                      <TableCell>{record.supplier}</TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center">No raw material stock in records found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Stock In Products</Typography>
            <TextField
              fullWidth
              label="Search product stock in records..."
              value={searchStockInProduct}
              onChange={e => setSearchStockInProduct(e.target.value)}
              sx={{ mb: 3 }}
              InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
            />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#17a2b8' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Product Code</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Product Name</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Quantity</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Batch/Reference</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterStockInProduct.length > 0 ? filterStockInProduct.map((record, idx) => (
                    <TableRow key={record.id} hover sx={{ backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white' }}>
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.product_code}</TableCell>
                      <TableCell>{record.product_name}</TableCell>
                      <TableCell>{record.quantity}</TableCell>
                      <TableCell>{record.batch_reference}</TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center">No product stock in records found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      )}

      {tabValue === 1 && (
        <Box>
          {/* Raw Material Stock Out Form */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Raw Material Stock Out</Typography>
            <form onSubmit={handleStockOutRawSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Date"
                    name="date"
                    type="date"
                    value={stockOutRawForm.date}
                    onChange={handleStockOutRawChange}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth required>
                    <InputLabel>Raw Material</InputLabel>
                    <Select
                      name="raw_material_code"
                      value={stockOutRawForm.raw_material_code}
                      label="Raw Material"
                      onChange={handleStockOutRawSelect}
                    >
                      <MenuItem value="">Select Raw Material</MenuItem>
                      {rawMaterialStock.filter(item => item.current_quantity > 0).map((item) => (
                        <MenuItem key={item.code} value={item.code}>
                          {item.code} - {item.name} (Stock: {item.current_quantity.toFixed(2)})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Raw Material Name"
                    name="raw_material_name"
                    value={stockOutRawForm.raw_material_name}
                    InputProps={{ readOnly: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    label="Quantity (kg)"
                    name="quantity"
                    type="number"
                    value={stockOutRawForm.quantity}
                    onChange={handleStockOutRawChange}
                    inputProps={{ min: 0.01, step: 0.01 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={8}>
                  <TextField
                    fullWidth
                    label="Used In (Product/Process)"
                    name="used_in"
                    value={stockOutRawForm.used_in}
                    onChange={handleStockOutRawChange}
                    required
                  />
                </Grid>
              </Grid>
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button type="submit" variant="contained" color="error" sx={{ mr: 2 }}>Save</Button>
                <Button type="button" variant="outlined" onClick={() => setStockOutRawForm({
                  date: new Date().toISOString().split('T')[0],
                  raw_material_code: '',
                  raw_material_name: '',
                  quantity: '',
                  used_in: ''
                })}>Reset</Button>
              </Box>
            </form>
          </Paper>

          {/* Product Stock Out Form */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Product Stock Out</Typography>
            <form onSubmit={handleStockOutProductSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Date"
                    name="date"
                    type="date"
                    value={stockOutProductForm.date}
                    onChange={handleStockOutProductChange}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth required>
                    <InputLabel>Product</InputLabel>
                    <Select
                      name="product_code"
                      value={stockOutProductForm.product_code}
                      label="Product"
                      onChange={handleStockOutProductSelect}
                    >
                      <MenuItem value="">Select Product</MenuItem>
                      {productStock.filter(item => item.current_quantity > 0).map((item) => (
                        <MenuItem key={item.code} value={item.code}>
                          {item.code} - {item.name} (Stock: {item.current_quantity.toFixed(2)})
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Product Name"
                    name="product_name"
                    value={stockOutProductForm.product_name}
                    InputProps={{ readOnly: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Quantity"
                    name="quantity"
                    type="number"
                    value={stockOutProductForm.quantity}
                    onChange={handleStockOutProductChange}
                    inputProps={{ min: 1 }}
                    required
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Destination/Purpose"
                    name="destination"
                    value={stockOutProductForm.destination}
                    onChange={handleStockOutProductChange}
                    placeholder="e.g., Export Order, Local Sale, Wastage, etc."
                    required
                  />
                </Grid>
              </Grid>
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button type="submit" variant="contained" color="error" sx={{ mr: 2 }}>Save</Button>
                <Button type="button" variant="outlined" onClick={() => setStockOutProductForm({
                  date: new Date().toISOString().split('T')[0],
                  product_code: '',
                  product_name: '',
                  quantity: '',
                  destination: ''
                })}>Reset</Button>
              </Box>
            </form>
          </Paper>

          {/* Stock Out Tables */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Raw Material Stock Out Records</Typography>
            <TextField
              fullWidth
              label="Search raw material stock out records..."
              value={searchStockOutRaw}
              onChange={e => setSearchStockOutRaw(e.target.value)}
              sx={{ mb: 3 }}
              InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
            />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#17a2b8' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Raw Material Code</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Raw Material Name</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Quantity</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Used In</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterStockOutRaw.length > 0 ? filterStockOutRaw.map((record, idx) => (
                    <TableRow key={record.id} hover sx={{ backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white' }}>
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.raw_material_code}</TableCell>
                      <TableCell>{record.raw_material_name}</TableCell>
                      <TableCell>{record.quantity}</TableCell>
                      <TableCell>{record.used_in}</TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center">No raw material stock out records found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Product Stock Out Records</Typography>
            <TextField
              fullWidth
              label="Search product stock out records..."
              value={searchStockOutProduct}
              onChange={e => setSearchStockOutProduct(e.target.value)}
              sx={{ mb: 3 }}
              InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
            />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#17a2b8' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Product Code</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Product Name</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Quantity</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Destination</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterStockOutProduct.length > 0 ? filterStockOutProduct.map((record, idx) => (
                    <TableRow key={record.id} hover sx={{ backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white' }}>
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.product_code}</TableCell>
                      <TableCell>{record.product_name}</TableCell>
                      <TableCell>{record.quantity}</TableCell>
                      <TableCell>{record.destination}</TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center">No product stock out records found.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      )}

      {tabValue === 2 && (
        <Box>
          {/* Stock Summary Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: '#17a2b8', color: 'white' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: 'white' }}>Total Raw Materials</Typography>
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{initialRawMaterials.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: '#1976d2', color: 'white' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: 'white' }}>Total Products</Typography>
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{initialProducts.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ backgroundColor: lowStockItems.length > 0 ? '#ff9800' : '#4caf50', color: 'white' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: 'white' }}>Low Stock Items</Typography>
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                    {lowStockItems.length}
                    {lowStockItems.length > 0 && ' ⚠️'}
                  </Typography>
                  {lowStockItems.length > 0 && (
                    <Typography variant="body2" sx={{ color: 'white' }}>Requires attention!</Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Current Stock Tables */}
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Raw Material Stock (In - Out)</Typography>
            <TextField
              fullWidth
              label="Search raw material stock..."
              value={searchStockRaw}
              onChange={e => setSearchStockRaw(e.target.value)}
              sx={{ mb: 3 }}
              InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
            />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#17a2b8' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Raw Material Code</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Raw Material Name</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Current Quantity (kg)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterStockRaw.length > 0 ? filterStockRaw.map((item, idx) => (
                    <TableRow 
                      key={item.code} 
                      hover 
                      sx={{ 
                        backgroundColor: item.current_quantity <= 0 ? '#ffebee' : 
                                       item.critical ? '#ffebee' : 
                                       item.low ? '#fff3e0' : 
                                       idx % 2 === 0 ? '#f8f9fa' : 'white' 
                      }}
                    >
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell>{item.code}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <span>{getStockIcon(item)}</span>
                          <Chip 
                            label={`${item.current_quantity.toFixed(2)} kg`}
                            color={getStockColor(item) as any}
                            size="small"
                          />
                          {(item.critical || item.low) && (
                            <Typography variant="caption" color="text.secondary">
                              {item.current_quantity <= 0 ? 'Out of Stock!' : 
                               item.critical ? 'Critical Stock!' : 'Low Stock!'}
                            </Typography>
                          )}
                        </Box>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center">No raw material stock available.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>

          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Product Stock (In - Out)</Typography>
            <TextField
              fullWidth
              label="Search product stock..."
              value={searchStockProduct}
              onChange={e => setSearchStockProduct(e.target.value)}
              sx={{ mb: 3 }}
              InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
            />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#17a2b8' }}>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>#</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Product Code</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Product Name</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 600 }}>Current Quantity</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filterStockProduct.length > 0 ? filterStockProduct.map((item, idx) => (
                    <TableRow 
                      key={item.code} 
                      hover 
                      sx={{ 
                        backgroundColor: item.current_quantity <= 0 ? '#ffebee' : 
                                       item.critical ? '#ffebee' : 
                                       item.low ? '#fff3e0' : 
                                       idx % 2 === 0 ? '#f8f9fa' : 'white' 
                      }}
                    >
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell>{item.code}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <span>{getStockIcon(item)}</span>
                          <Chip 
                            label={`${item.current_quantity.toFixed(2)} units`}
                            color={getStockColor(item) as any}
                            size="small"
                          />
                          {(item.critical || item.low) && (
                            <Typography variant="caption" color="text.secondary">
                              {item.current_quantity <= 0 ? 'Out of Stock!' : 
                               item.critical ? 'Critical Stock!' : 'Low Stock!'}
                            </Typography>
                          )}
                        </Box>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={4} align="center">No product stock available.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default StockInOut;
