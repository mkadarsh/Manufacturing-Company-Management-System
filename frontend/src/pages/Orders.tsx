import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Breadcrumbs,
  Link,
  Divider,
  TableSortLabel,
  InputAdornment
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  ShoppingCart as ShoppingCartIcon,
  Receipt as ReceiptIcon,
  NavigateNext as NavigateNextIcon
} from '@mui/icons-material';

interface Product {
  id: number;
  code: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

interface Order {
  id: number;
  orderDate: string;
  orderNo: string;
  customerName: string;
  customerCategory: string;
  contact: string;
  email: string;
  gstNumber?: string;
  address: string;
  products: Product[];
  totalAmount: number;
  expectedDelivery: string;
}

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [productCounter, setProductCounter] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({ key: '', direction: 'asc' });

  // Form state
  const [formData, setFormData] = useState({
    orderDate: new Date().toISOString().split('T')[0],
    orderNo: 'ORD-00001',
    customerCategory: '',
    customerName: '',
    contact: '',
    email: '',
    gstNumber: '',
    address: '',
    expectedDelivery: ''
  });

  // Product input state
  const [productInput, setProductInput] = useState({
    selectedProduct: '',
    quantity: 1,
    unitPrice: 0,
    totalPrice: 0
  });

  // Available products (mock data)
  const [availableProducts] = useState([
    { code: 'P001', name: 'Plastic Container 500ml', price: 25.00 },
    { code: 'P002', name: 'Plastic Container 1L', price: 45.00 },
    { code: 'P003', name: 'Plastic Bottle 250ml', price: 15.00 },
    { code: 'P004', name: 'Plastic Bottle 500ml', price: 20.00 },
    { code: 'P005', name: 'Plastic Cup Set', price: 35.00 },
    { code: 'P006', name: 'Storage Box Small', price: 55.00 },
    { code: 'P007', name: 'Storage Box Large', price: 85.00 }
  ]);

  // Mock orders data
  useEffect(() => {
    const mockOrders: Order[] = [
      {
        id: 1,
        orderDate: '2025-08-10',
        orderNo: 'ORD-00001',
        customerName: 'ABC Corporation',
        customerCategory: 'B2B',
        contact: '+91 98765 43210',
        email: 'orders@abccorp.com',
        gstNumber: '27AABCU9603R1ZK',
        address: '123 Business District, Mumbai, Maharashtra 400001',
        products: [
          { id: 1, code: 'P001', name: 'Plastic Container 500ml', quantity: 100, unitPrice: 25.00, totalPrice: 2500.00 }
        ],
        totalAmount: 2500.00,
        expectedDelivery: '2025-08-15'
      },
      {
        id: 2,
        orderDate: '2025-08-09',
        orderNo: 'ORD-00002',
        customerName: 'John Doe',
        customerCategory: 'B2C',
        contact: '+91 87654 32109',
        email: 'john.doe@email.com',
        address: '456 Residential Area, Delhi 110001',
        products: [
          { id: 2, code: 'P003', name: 'Plastic Bottle 250ml', quantity: 50, unitPrice: 15.00, totalPrice: 750.00 }
        ],
        totalAmount: 750.00,
        expectedDelivery: '2025-08-12'
      }
    ];
    setOrders(mockOrders);
  }, []);

  // Generate next order number
  const generateOrderNumber = () => {
    const lastOrder = orders.length > 0 ? orders[0] : null;
    if (lastOrder) {
      const lastNum = parseInt(lastOrder.orderNo.split('-')[1]);
      const nextNum = lastNum + 1;
      return `ORD-${nextNum.toString().padStart(5, '0')}`;
    }
    return 'ORD-00001';
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle product selection
  const handleProductSelect = (productName: string) => {
    const product = availableProducts.find(p => p.name === productName);
    if (product) {
      setProductInput({
        selectedProduct: productName,
        quantity: 1,
        unitPrice: product.price,
        totalPrice: product.price
      });
    }
  };

  // Handle quantity change
  const handleQuantityChange = (quantity: number) => {
    setProductInput(prev => ({
      ...prev,
      quantity,
      totalPrice: prev.unitPrice * quantity
    }));
  };

  // Add product to order
  const addProductToOrder = () => {
    if (!productInput.selectedProduct || productInput.quantity <= 0) {
      alert('Please select a product and enter a valid quantity.');
      return;
    }

    // Check if product already exists
    const existingProduct = selectedProducts.find(p => p.name === productInput.selectedProduct);
    if (existingProduct) {
      alert('This product is already added. Please remove it first if you want to change the quantity.');
      return;
    }

    const product = availableProducts.find(p => p.name === productInput.selectedProduct);
    if (product) {
      const newProduct: Product = {
        id: productCounter,
        code: product.code,
        name: product.name,
        quantity: productInput.quantity,
        unitPrice: productInput.unitPrice,
        totalPrice: productInput.totalPrice
      };

      setSelectedProducts(prev => [...prev, newProduct]);
      setProductCounter(prev => prev + 1);

      // Reset product input
      setProductInput({
        selectedProduct: '',
        quantity: 1,
        unitPrice: 0,
        totalPrice: 0
      });
    }
  };

  // Remove product from order
  const removeProduct = (productId: number) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== productId));
  };

  // Calculate total amount
  const calculateTotalAmount = () => {
    return selectedProducts.reduce((sum, product) => sum + product.totalPrice, 0);
  };

  // Submit order
  const submitOrder = () => {
    if (selectedProducts.length === 0) {
      alert('Please add at least one product to the order.');
      return;
    }

    const newOrder: Order = {
      id: orders.length + 1,
      orderDate: formData.orderDate,
      orderNo: generateOrderNumber(),
      customerName: formData.customerName,
      customerCategory: formData.customerCategory,
      contact: formData.contact,
      email: formData.email,
      gstNumber: formData.gstNumber,
      address: formData.address,
      products: [...selectedProducts],
      totalAmount: calculateTotalAmount(),
      expectedDelivery: formData.expectedDelivery
    };

    setOrders(prev => [newOrder, ...prev]);
    
    // Reset form
    setFormData({
      orderDate: new Date().toISOString().split('T')[0],
      orderNo: generateOrderNumber(),
      customerCategory: '',
      customerName: '',
      contact: '',
      email: '',
      gstNumber: '',
      address: '',
      expectedDelivery: ''
    });
    setSelectedProducts([]);
    
    alert('Order placed successfully!');
  };

  // Filter orders based on search term
  const filteredOrders = orders.filter(order =>
    order.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.contact.includes(searchTerm)
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/">Home</Link>
        <Typography color="text.primary">Orders</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#2c3e50' }}>
          <ShoppingCartIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Product Orders
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage customer orders and track order history
        </Typography>
      </Box>

      {/* Order Form */}
      <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            <ReceiptIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Create New Order
          </Typography>
          
          <Grid container spacing={3}>
            {/* Basic Order Information */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Order Date"
                type="date"
                value={formData.orderDate}
                onChange={(e) => handleInputChange('orderDate', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Order Number"
                value={formData.orderNo}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            {/* Customer Information */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Customer Category</InputLabel>
                <Select
                  value={formData.customerCategory}
                  onChange={(e) => handleInputChange('customerCategory', e.target.value)}
                  label="Customer Category"
                >
                  <MenuItem value="B2B">B2B</MenuItem>
                  <MenuItem value="B2C">B2C</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Customer Name"
                value={formData.customerName}
                onChange={(e) => handleInputChange('customerName', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Contact"
                value={formData.contact}
                onChange={(e) => handleInputChange('contact', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </Grid>
            
            {formData.customerCategory === 'B2B' && (
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="GST Number"
                  value={formData.gstNumber}
                  onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                />
              </Grid>
            )}
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={2}
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          {/* Product Selection */}
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Add Products</Typography>
          <Grid container spacing={2} alignItems="end">
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>Select Product</InputLabel>
                <Select
                  value={productInput.selectedProduct}
                  onChange={(e) => handleProductSelect(e.target.value)}
                  label="Select Product"
                >
                  {availableProducts.map((product) => (
                    <MenuItem key={product.code} value={product.name}>
                      {product.code} - {product.name}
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
                value={productInput.quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                label="Unit Price"
                value={productInput.unitPrice.toFixed(2)}
                InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start">₹</InputAdornment> }}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField
                fullWidth
                label="Total Price"
                value={productInput.totalPrice.toFixed(2)}
                InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start">₹</InputAdornment> }}
              />
            </Grid>
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<AddIcon />}
                onClick={addProductToOrder}
                sx={{ py: 1.5 }}
              >
                Add
              </Button>
            </Grid>
          </Grid>

          {/* Selected Products Table */}
          {selectedProducts.length > 0 && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Selected Products</Typography>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>Product Code</TableCell>
                      <TableCell>Product Name</TableCell>
                      <TableCell align="center">Quantity</TableCell>
                      <TableCell align="right">Unit Price (₹)</TableCell>
                      <TableCell align="right">Total Price (₹)</TableCell>
                      <TableCell align="center">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {selectedProducts.map((product) => (
                      <TableRow key={product.id}>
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
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Order Summary */}
          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Total Amount"
                value={`₹${calculateTotalAmount().toFixed(2)}`}
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Expected Delivery"
                type="date"
                value={formData.expectedDelivery}
                onChange={(e) => handleInputChange('expectedDelivery', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button
              variant="contained"
              size="large"
              onClick={submitOrder}
              sx={{ px: 4 }}
            >
              Place Order
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Orders History
          </Typography>
          
          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          {/* Orders Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell>Date</TableCell>
                  <TableCell>Order No</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Products</TableCell>
                  <TableCell align="right">Total Amount</TableCell>
                  <TableCell>Expected Delivery</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id} hover>
                    <TableCell>{order.orderDate}</TableCell>
                    <TableCell>
                      <Chip label={order.orderNo} color="primary" size="small" />
                    </TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>
                      <Chip 
                        label={order.customerCategory} 
                        color={order.customerCategory === 'B2B' ? 'success' : 'info'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{order.contact}</TableCell>
                    <TableCell sx={{ wordBreak: 'break-all' }}>{order.email}</TableCell>
                    <TableCell>
                      {order.products.map((product, index) => (
                        <Box key={index} sx={{ mb: 0.5 }}>
                          <Typography variant="caption" display="block">
                            {product.code} - {product.name} (Qty: {product.quantity})
                          </Typography>
                        </Box>
                      ))}
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight="bold">
                        ₹{order.totalAmount.toFixed(2)}
                      </Typography>
                    </TableCell>
                    <TableCell>{order.expectedDelivery}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Orders;
