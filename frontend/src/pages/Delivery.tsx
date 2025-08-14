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
  Alert,
  Breadcrumbs,
  Link,
  Divider,
  TableSortLabel,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  LocalShipping as DeliveryIcon,
  Search as SearchIcon,
  Edit as EditIcon,
  NavigateNext as NavigateNextIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  LocalShipping as TruckIcon
} from '@mui/icons-material';

interface DeliveryProduct {
  code: string;
  name: string;
  quantity: number;
}

interface OrderDetails {
  orderNo: string;
  customerName: string;
  contact: string;
  address: string;
  products: DeliveryProduct[];
  expectedDelivery: string;
}

interface Delivery {
  id: number;
  deliveryDate: string;
  deliveryNumber: string;
  orderNo: string;
  customerName: string;
  contact: string;
  deliveryAddress: string;
  products: DeliveryProduct[];
  expectedDelivery: string;
  status: 'Pending' | 'Dispatched' | 'Delivered';
}

const Delivery: React.FC = () => {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({ key: '', direction: 'asc' });
  const [editingDelivery, setEditingDelivery] = useState<Delivery | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    deliveryDate: new Date().toISOString().split('T')[0],
    deliveryNumber: 'DLV-001',
    orderNo: '',
    customerName: '',
    contact: '',
    deliveryAddress: '',
    expectedDelivery: '',
    status: 'Pending' as 'Pending' | 'Dispatched' | 'Delivered'
  });

  const [selectedOrderProducts, setSelectedOrderProducts] = useState<DeliveryProduct[]>([]);

  // Mock available orders (orders not yet delivered)
  const [availableOrders] = useState<Record<string, OrderDetails>>({
    'ORD-00001': {
      orderNo: 'ORD-00001',
      customerName: 'ABC Corporation',
      contact: '+91 98765 43210',
      address: '123 Business District, Mumbai, Maharashtra 400001',
      products: [
        { code: 'P001', name: 'Plastic Container 500ml', quantity: 100 },
        { code: 'P002', name: 'Plastic Container 1L', quantity: 50 }
      ],
      expectedDelivery: '2025-08-15'
    },
    'ORD-00003': {
      orderNo: 'ORD-00003',
      customerName: 'XYZ Industries',
      contact: '+91 87654 32109',
      address: '456 Industrial Area, Pune, Maharashtra 411001',
      products: [
        { code: 'P003', name: 'Plastic Bottle 250ml', quantity: 200 }
      ],
      expectedDelivery: '2025-08-16'
    },
    'ORD-00004': {
      orderNo: 'ORD-00004',
      customerName: 'Global Traders',
      contact: '+91 76543 21098',
      address: '789 Commercial Street, Bangalore, Karnataka 560001',
      products: [
        { code: 'P004', name: 'Plastic Bottle 500ml', quantity: 150 },
        { code: 'P005', name: 'Plastic Cup Set', quantity: 75 }
      ],
      expectedDelivery: '2025-08-18'
    }
  });

  // Mock deliveries data
  useEffect(() => {
    const mockDeliveries: Delivery[] = [
      {
        id: 1,
        deliveryDate: '2025-08-10',
        deliveryNumber: 'DLV-001',
        orderNo: 'ORD-00001',
        customerName: 'ABC Corporation',
        contact: '+91 98765 43210',
        deliveryAddress: '123 Business District, Mumbai, Maharashtra 400001',
        products: [
          { code: 'P001', name: 'Plastic Container 500ml', quantity: 100 }
        ],
        expectedDelivery: '2025-08-15',
        status: 'Dispatched'
      },
      {
        id: 2,
        deliveryDate: '2025-08-09',
        deliveryNumber: 'DLV-002',
        orderNo: 'ORD-00002',
        customerName: 'John Doe',
        contact: '+91 87654 32109',
        deliveryAddress: '456 Residential Area, Delhi 110001',
        products: [
          { code: 'P003', name: 'Plastic Bottle 250ml', quantity: 50 }
        ],
        expectedDelivery: '2025-08-12',
        status: 'Delivered'
      }
    ];
    setDeliveries(mockDeliveries);
  }, []);

  // Generate next delivery number
  const generateDeliveryNumber = () => {
    const lastDelivery = deliveries.length > 0 ? deliveries[0] : null;
    if (lastDelivery) {
      const lastNum = parseInt(lastDelivery.deliveryNumber.split('-')[1]);
      const nextNum = lastNum + 1;
      return `DLV-${nextNum.toString().padStart(3, '0')}`;
    }
    return 'DLV-001';
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value as any
    }));
  };

  // Handle order selection
  const handleOrderSelect = (orderNo: string) => {
    const orderDetails = availableOrders[orderNo];
    if (orderDetails) {
      setFormData(prev => ({
        ...prev,
        orderNo,
        customerName: orderDetails.customerName,
        contact: orderDetails.contact,
        deliveryAddress: orderDetails.address,
        expectedDelivery: orderDetails.expectedDelivery
      }));
      setSelectedOrderProducts(orderDetails.products);
    } else {
      setFormData(prev => ({
        ...prev,
        orderNo: '',
        customerName: '',
        contact: '',
        deliveryAddress: '',
        expectedDelivery: ''
      }));
      setSelectedOrderProducts([]);
    }
  };

  // Submit delivery
  const submitDelivery = () => {
    if (!formData.orderNo || selectedOrderProducts.length === 0) {
      alert('Please select an order with products.');
      return;
    }

    if (isEditMode && editingDelivery) {
      // Update existing delivery
      const updatedDelivery: Delivery = {
        ...editingDelivery,
        deliveryDate: formData.deliveryDate,
        status: formData.status
      };

      setDeliveries(prev => prev.map(d => d.id === editingDelivery.id ? updatedDelivery : d));
      alert('Delivery updated successfully!');
    } else {
      // Create new delivery
      const newDelivery: Delivery = {
        id: deliveries.length + 1,
        deliveryDate: formData.deliveryDate,
        deliveryNumber: generateDeliveryNumber(),
        orderNo: formData.orderNo,
        customerName: formData.customerName,
        contact: formData.contact,
        deliveryAddress: formData.deliveryAddress,
        products: [...selectedOrderProducts],
        expectedDelivery: formData.expectedDelivery,
        status: formData.status
      };

      setDeliveries(prev => [newDelivery, ...prev]);
      alert('Delivery created successfully!');
    }

    // Reset form
    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      deliveryDate: new Date().toISOString().split('T')[0],
      deliveryNumber: generateDeliveryNumber(),
      orderNo: '',
      customerName: '',
      contact: '',
      deliveryAddress: '',
      expectedDelivery: '',
      status: 'Pending' as 'Pending' | 'Dispatched' | 'Delivered'
    });
    setSelectedOrderProducts([]);
    setEditingDelivery(null);
    setIsEditMode(false);
  };

  // Edit delivery
  const editDelivery = (delivery: Delivery) => {
    setEditingDelivery(delivery);
    setIsEditMode(true);
    setFormData({
      deliveryDate: delivery.deliveryDate,
      deliveryNumber: delivery.deliveryNumber,
      orderNo: delivery.orderNo,
      customerName: delivery.customerName,
      contact: delivery.contact,
      deliveryAddress: delivery.deliveryAddress,
      expectedDelivery: delivery.expectedDelivery,
      status: delivery.status
    });
    setSelectedOrderProducts(delivery.products);
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Dispatched': return 'info';
      case 'Delivered': return 'success';
      default: return 'default';
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pending': return <ScheduleIcon fontSize="small" />;
      case 'Dispatched': return <TruckIcon fontSize="small" />;
      case 'Delivered': return <CheckCircleIcon fontSize="small" />;
      default: return null;
    }
  };

  // Filter deliveries based on search term
  const filteredDeliveries = deliveries.filter(delivery =>
    delivery.deliveryNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    delivery.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    delivery.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    delivery.contact.includes(searchTerm) ||
    delivery.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/">Home</Link>
        <Typography color="text.primary">Delivery</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#2c3e50' }}>
          <DeliveryIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Delivery Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage order deliveries and track delivery status
        </Typography>
      </Box>

      {/* Delivery Form */}
      <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            {isEditMode ? 'Update Delivery Status' : 'Create New Delivery'}
            {isEditMode && (
              <Chip
                label="Editing Mode"
                color="warning"
                size="small"
                sx={{ ml: 2 }}
              />
            )}
          </Typography>
          
          <Grid container spacing={3}>
            {/* Basic Delivery Information */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Delivery Date"
                type="date"
                value={formData.deliveryDate}
                onChange={(e) => handleInputChange('deliveryDate', e.target.value)}
                InputLabelProps={{ shrink: true }}
                disabled={isEditMode}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Delivery Number"
                value={formData.deliveryNumber}
                InputProps={{ readOnly: true }}
                sx={{ backgroundColor: '#f8f9fa' }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth disabled={isEditMode}>
                <InputLabel>Order Number</InputLabel>
                <Select
                  value={formData.orderNo}
                  onChange={(e) => handleOrderSelect(e.target.value)}
                  label="Order Number"
                >
                  <MenuItem value="">Select Order</MenuItem>
                  {Object.keys(availableOrders).map((orderNo) => (
                    <MenuItem key={orderNo} value={orderNo}>
                      {orderNo}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Customer Information */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Customer Name"
                value={formData.customerName}
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Contact"
                value={formData.contact}
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Expected Delivery"
                type="date"
                value={formData.expectedDelivery}
                InputProps={{ readOnly: true }}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Delivery Address"
                multiline
                rows={2}
                value={formData.deliveryAddress}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            {/* Status */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  label="Status"
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Dispatched">Dispatched</MenuItem>
                  <MenuItem value="Delivered">Delivered</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* Order Products Table */}
          {selectedOrderProducts.length > 0 && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Order Products
              </Typography>
              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>Product Code</TableCell>
                      <TableCell>Product Name</TableCell>
                      <TableCell align="center">Quantity</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {selectedOrderProducts.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell>{product.code}</TableCell>
                        <TableCell>{product.name}</TableCell>
                        <TableCell align="center">{product.quantity}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button
              variant="contained"
              size="large"
              onClick={submitDelivery}
              sx={{ px: 4, mr: 2 }}
              color={isEditMode ? 'warning' : 'primary'}
            >
              {isEditMode ? 'Update Delivery' : 'Save Delivery'}
            </Button>
            {isEditMode && (
              <Button
                variant="outlined"
                size="large"
                onClick={resetForm}
                sx={{ px: 4 }}
              >
                Cancel Edit
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      {/* Deliveries List */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            Recent Deliveries
          </Typography>
          
          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search deliveries..."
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

          {/* Deliveries Table */}
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                  <TableCell>Delivery Date</TableCell>
                  <TableCell>Delivery Number</TableCell>
                  <TableCell>Order Number</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell>Products</TableCell>
                  <TableCell>Expected Delivery</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDeliveries.map((delivery) => (
                  <TableRow key={delivery.id} hover>
                    <TableCell>{delivery.deliveryDate}</TableCell>
                    <TableCell>
                      <Chip label={delivery.deliveryNumber} color="primary" size="small" />
                    </TableCell>
                    <TableCell>
                      <Chip label={delivery.orderNo} variant="outlined" size="small" />
                    </TableCell>
                    <TableCell>{delivery.customerName}</TableCell>
                    <TableCell>{delivery.contact}</TableCell>
                    <TableCell>
                      {delivery.products.map((product, index) => (
                        <Box key={index} sx={{ mb: 0.5 }}>
                          <Typography variant="caption" display="block">
                            {product.code} - {product.name} (Qty: {product.quantity})
                          </Typography>
                        </Box>
                      ))}
                    </TableCell>
                    <TableCell>{delivery.expectedDelivery}</TableCell>
                    <TableCell>
                      <Chip
                        label={delivery.status}
                        color={getStatusColor(delivery.status) as any}
                        size="small"
                        {...(getStatusIcon(delivery.status) && { icon: getStatusIcon(delivery.status)! })}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="warning"
                        onClick={() => editDelivery(delivery)}
                        size="small"
                        title="Edit Delivery"
                      >
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredDeliveries.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" color="text.secondary">
                No deliveries found matching your search criteria.
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Delivery;
