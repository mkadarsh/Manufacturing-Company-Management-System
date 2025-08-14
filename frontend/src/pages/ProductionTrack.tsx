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
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Alert,
  Breadcrumbs,
  Link,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TablePagination,
  InputAdornment
} from '@mui/material';
import {
  NavigateNext as NavigateNextIcon,
  TrackChanges as TrackChangesIcon,
  Save as SaveIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Cancel as CancelIcon,
  Search as SearchIcon
} from '@mui/icons-material';

interface ProductionRecord {
  id: number;
  production_date: string;
  product_code: string;
  product_name: string;
  quantity: number;
  status: string;
  issue: string;
}

interface Product {
  code: string;
  name: string;
}

const ProductionTrack: React.FC = () => {
  const [productions, setProductions] = useState<ProductionRecord[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editId, setEditId] = useState(0);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(0);
  
  // Pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  // Form data
  const [formData, setFormData] = useState({
    production_date: new Date().toISOString().split('T')[0],
    product_code: '',
    product_name: '',
    quantity: '',
    status: '',
    issue: ''
  });

  // Form validation errors
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Simulate API calls - replace with actual backend integration
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate sample data
      setProducts(generateSampleProducts());
      setProductions(generateSampleProductions());
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to fetch production data' });
    } finally {
      setLoading(false);
    }
  };

  const generateSampleProducts = (): Product[] => {
    return [
      { code: 'PRD001', name: '1L Water Bottle' },
      { code: 'PRD002', name: 'Storage Container 5L' },
      { code: 'PRD003', name: 'Juice Bottle 500ml' },
      { code: 'PRD004', name: 'Food Container 2L' },
      { code: 'PRD005', name: 'Industrial Container 10L' }
    ];
  };

  const generateSampleProductions = (): ProductionRecord[] => {
    const statuses = ['Running', 'Pending', 'Suspended', 'Completed', 'Cancelled'];
    const products = generateSampleProducts();
    const issues = ['', 'Quality check pending', 'Machine maintenance required', 'Raw material shortage', ''];
    
    return Array.from({ length: 25 }, (_, i) => {
      const randomProduct = products[Math.floor(Math.random() * products.length)];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      const randomIssue = issues[Math.floor(Math.random() * issues.length)];
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 30)); // Random date within last 30 days
      
      return {
        id: i + 1,
        production_date: date.toISOString().split('T')[0],
        product_code: randomProduct.code,
        product_name: randomProduct.name,
        quantity: Math.floor(Math.random() * 1000) + 50,
        status: randomStatus,
        issue: randomIssue
      };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: string[] = [];
    
    if (!formData.production_date) {
      newErrors.push('Production date is required');
    } else {
      const currentDate = new Date().toISOString().split('T')[0];
      if (formData.production_date > currentDate) {
        newErrors.push('Production date cannot be in the future');
      }
    }
    
    if (!formData.product_code) {
      newErrors.push('Product code is required');
    }
    
    if (!formData.product_name) {
      newErrors.push('Product name is required');
    }
    
    if (!formData.quantity || parseInt(formData.quantity) <= 0) {
      newErrors.push('Valid quantity is required (must be a positive number)');
    }
    
    if (!formData.status) {
      newErrors.push('Status is required');
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newRecord: ProductionRecord = {
        id: editId > 0 ? editId : productions.length + 1,
        production_date: formData.production_date,
        product_code: formData.product_code,
        product_name: formData.product_name,
        quantity: parseInt(formData.quantity),
        status: formData.status,
        issue: formData.issue || ''
      };

      if (editId > 0) {
        // Update existing record
        setProductions(productions.map(p => p.id === editId ? newRecord : p));
        setMessage({ type: 'success', text: 'Production record updated successfully!' });
        setEditId(0);
      } else {
        // Add new record
        setProductions([newRecord, ...productions]);
        setMessage({ type: 'success', text: 'Production record added successfully!' });
      }
      
      resetForm();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save production record' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (record: ProductionRecord) => {
    setFormData({
      production_date: record.production_date,
      product_code: record.product_code,
      product_name: record.product_name,
      quantity: record.quantity.toString(),
      status: record.status,
      issue: record.issue || ''
    });
    setEditId(record.id);
    setErrors([]);
  };

  const handleDelete = async () => {
    if (deleteId === 0) return;
    
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setProductions(productions.filter(p => p.id !== deleteId));
      setMessage({ type: 'success', text: 'Record deleted successfully!' });
      setDeleteConfirmOpen(false);
      setDeleteId(0);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to delete record' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      production_date: new Date().toISOString().split('T')[0],
      product_code: '',
      product_name: '',
      quantity: '',
      status: '',
      issue: ''
    });
    setEditId(0);
    setErrors([]);
  };

  const handleProductCodeChange = (code: string) => {
    const selectedProduct = products.find(p => p.code === code);
    setFormData({
      ...formData,
      product_code: code,
      product_name: selectedProduct ? selectedProduct.name : ''
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Running': return 'primary';
      case 'Pending': return 'warning';
      case 'Suspended': return 'error';
      case 'Completed': return 'success';
      case 'Cancelled': return 'default';
      default: return 'info';
    }
  };

  // Filter productions based on search term
  const filteredProductions = productions.filter(production =>
    production.product_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    production.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    production.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    production.production_date.includes(searchTerm)
  );

  // Paginated data
  const paginatedProductions = filteredProductions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/">Home</Link>
        <Typography color="text.primary">Production Track</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#2c3e50' }}>
          <TrackChangesIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Production Track
        </Typography>
      </Box>

      {/* Success/Error Messages */}
      {message.text && (
        <Alert 
          severity={message.type as any} 
          sx={{ mb: 3 }} 
          onClose={() => setMessage({ type: '', text: '' })}
        >
          {message.text}
        </Alert>
      )}

      {/* Validation Errors */}
      {errors.length > 0 && (
        <Alert severity="error" sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
            Please fix the following errors:
          </Typography>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </Alert>
      )}

      {/* Production Form */}
      <Card sx={{ mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
            {editId > 0 ? 'Edit Production Record' : 'Record Production Track'}
          </Typography>

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={2}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  value={formData.production_date}
                  onChange={(e) => setFormData({...formData, production_date: e.target.value})}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>

              <Grid item xs={12} md={2}>
                <FormControl fullWidth required>
                  <InputLabel>Product Code</InputLabel>
                  <Select
                    value={formData.product_code}
                    label="Product Code"
                    onChange={(e) => handleProductCodeChange(e.target.value)}
                  >
                    <MenuItem value="">Select Product Code</MenuItem>
                    {products.map(product => (
                      <MenuItem key={product.code} value={product.code}>
                        {product.code}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  label="Product Name"
                  value={formData.product_name}
                  InputProps={{ readOnly: true }}
                  required
                />
              </Grid>

              <Grid item xs={12} md={2}>
                <TextField
                  fullWidth
                  label="Quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                  placeholder="e.g., 100"
                  required
                />
              </Grid>

              <Grid item xs={12} md={2}>
                <FormControl fullWidth required>
                  <InputLabel>Product Status</InputLabel>
                  <Select
                    value={formData.status}
                    label="Product Status"
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <MenuItem value="">Select Status</MenuItem>
                    <MenuItem value="Running">Running</MenuItem>
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Suspended">Suspended</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                    <MenuItem value="Cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  label="Any Issue"
                  value={formData.issue}
                  onChange={(e) => setFormData({...formData, issue: e.target.value})}
                  placeholder="Optional"
                />
              </Grid>
            </Grid>

            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={<SaveIcon />}
                sx={{ mr: 2 }}
              >
                {editId > 0 ? 'Update' : 'Save'} Production
              </Button>
              {editId > 0 && (
                <Button
                  type="button"
                  variant="outlined"
                  size="large"
                  onClick={resetForm}
                  startIcon={<CancelIcon />}
                >
                  Cancel
                </Button>
              )}
            </Box>
          </form>
        </CardContent>
      </Card>

      {/* Production Records Table */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold', color: '#1976d2' }}>
            Production Records
          </Typography>

          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search production records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ mb: 3 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
          />

          <TableContainer component={Paper} sx={{ border: '1px solid #dee2e6' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#72a8f8' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #dee2e6' }}>
                    Date
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #dee2e6' }}>
                    Product Code
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #dee2e6' }}>
                    Product Name
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #dee2e6' }}>
                    Quantity
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #dee2e6' }}>
                    Status
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #dee2e6' }}>
                    Any Issue
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #dee2e6' }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedProductions.length > 0 ? paginatedProductions.map((production, index) => (
                  <TableRow 
                    key={production.id} 
                    hover 
                    sx={{ 
                      backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white',
                      '& td': { border: '1px solid #dee2e6', padding: '12px 8px', verticalAlign: 'middle' }
                    }}
                  >
                    <TableCell>{production.production_date}</TableCell>
                    <TableCell>{production.product_code}</TableCell>
                    <TableCell>{production.product_name}</TableCell>
                    <TableCell>{production.quantity.toLocaleString()}</TableCell>
                    <TableCell>
                      <Chip 
                        label={production.status} 
                        color={getStatusColor(production.status) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{production.issue || 'No issue'}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        color="warning"
                        size="small"
                        onClick={() => handleEdit(production)}
                        startIcon={<EditIcon />}
                        sx={{ mr: 1, minWidth: 70 }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => {
                          setDeleteId(production.id);
                          setDeleteConfirmOpen(true);
                        }}
                        startIcon={<DeleteIcon />}
                        sx={{ minWidth: 70 }}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 4, border: '1px solid #dee2e6' }}>
                      <Typography color="text.secondary">
                        {searchTerm ? 'No matching production records found' : 'No production records found'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          <TablePagination
            component="div"
            count={filteredProductions.length}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this production record? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductionTrack;
