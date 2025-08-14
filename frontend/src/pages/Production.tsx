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
  Tabs,
  Tab,
  Chip,
  IconButton,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  Menu,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  NavigateNext as NavigateNextIcon,
  Factory as FactoryIcon,
  Assignment as AssignmentIcon,
  Inventory as InventoryIcon,
  Timeline as TimelineIcon,
  BarChart as BarChartIcon,
  Speed as SpeedIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  MoreVert as MoreVertIcon,
  Info as InfoIcon,
  Category as CategoryIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { canAccess } from '../utils/permissions';

interface ProductUsage {
  id: number;
  product_code: string;
  product_name: string;
  raw_materials_used: string;
  sell_price: number;
  remarks: string;
  material_count: number;
  total_qty_used: number;
}

interface RawMaterial {
  raw_material_code: string;
  raw_material_name: string;
}

interface Product {
  product_code: string;
  product_name: string;
}

interface RawCategory {
  id: number;
  category_code: string;
  category_name: string;
  subcategory_code: string;
  subcategory: string;
}

interface ProductCategory {
  id: number;
  category_code: string;
  category_name: string;
  subcategory_code: string;
  subcategory: string;
}

interface RawMaterialRow {
  raw_material_code: string;
  raw_material_name: string;
  qty_used: number;
}

const Production: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [productUsage, setProductUsage] = useState<ProductUsage[]>([]);
  const [rawCategories, setRawCategories] = useState<RawCategory[]>([]);
  const [productCategories, setProductCategories] = useState<ProductCategory[]>([]);
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // Search states
  const [productUsageSearch, setProductUsageSearch] = useState('');
  const [rawCategoriesSearch, setRawCategoriesSearch] = useState('');
  const [productCategoriesSearch, setProductCategoriesSearch] = useState('');

  // Form states
  const [productForm, setProductForm] = useState({
    productCode: '',
    productName: '',
    sellPrice: '',
    remarks: ''
  });

  const [rawMaterialRows, setRawMaterialRows] = useState<RawMaterialRow[]>([
    { raw_material_code: '', raw_material_name: '', qty_used: 0 }
  ]);

  const [rawCategoryForm, setRawCategoryForm] = useState({
    categoryCode: '',
    categoryName: '',
    subcategoryCode: '',
    subcategory: ''
  });

  const [productCategoryForm, setProductCategoryForm] = useState({
    categoryCode: '',
    categoryName: '',
    subcategoryCode: '',
    subcategory: ''
  });

  // Edit modal state
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingUsage, setEditingUsage] = useState<any>(null);

  // Permissions (simulate from localStorage)
  const userRole = localStorage.getItem('userRole') || 'user';
  const hasViewProduction = ['admin', 'manager', 'user'].includes(userRole);
  const hasCreateProduction = ['admin', 'manager'].includes(userRole);
  const hasEditProduction = ['admin', 'manager'].includes(userRole);
  const hasDeleteProduction = ['admin'].includes(userRole);
  const hasManageProduction = ['admin'].includes(userRole);

  useEffect(() => {
    if (hasViewProduction) {
      fetchData();
    }
  }, [hasViewProduction]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Simulate API calls - replace with actual backend integration
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Generate sample data
      setProductUsage(generateSampleProductUsage());
      setRawCategories(generateSampleRawCategories());
      setProductCategories(generateSampleProductCategories());
      setRawMaterials(generateSampleRawMaterials());
      setProducts(generateSampleProducts());
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to fetch production data' });
    } finally {
      setLoading(false);
    }
  };

  const generateSampleProductUsage = (): ProductUsage[] => {
    return [
      {
        id: 1,
        product_code: 'PRD001',
        product_name: '1L Water Bottle',
        raw_materials_used: 'RM001 (HDPE Granules) - 0.5kg<br>RM002 (Colorant) - 0.1kg',
        sell_price: 25.00,
        remarks: 'Standard bottle production',
        material_count: 2,
        total_qty_used: 0.6
      },
      {
        id: 2,
        product_code: 'PRD002',
        product_name: 'Storage Container 5L',
        raw_materials_used: 'RM001 (HDPE Granules) - 2.0kg<br>RM003 (UV Stabilizer) - 0.2kg',
        sell_price: 45.00,
        remarks: 'Heavy duty container',
        material_count: 2,
        total_qty_used: 2.2
      }
    ];
  };

  const generateSampleRawCategories = (): RawCategory[] => {
    return [
      { id: 1, category_code: 'CAT01', category_name: 'Plastic', subcategory_code: 'SUB01', subcategory: 'HDPE' },
      { id: 2, category_code: 'CAT01', category_name: 'Plastic', subcategory_code: 'SUB02', subcategory: 'PP' },
      { id: 3, category_code: 'CAT02', category_name: 'Additives', subcategory_code: 'SUB03', subcategory: 'Colorants' }
    ];
  };

  const generateSampleProductCategories = (): ProductCategory[] => {
    return [
      { id: 1, category_code: 'PCAT01', category_name: 'Bottles', subcategory_code: 'PSUB01', subcategory: 'Water Bottles' },
      { id: 2, category_code: 'PCAT02', category_name: 'Containers', subcategory_code: 'PSUB02', subcategory: 'Storage Containers' }
    ];
  };

  const generateSampleRawMaterials = (): RawMaterial[] => {
    return [
      { raw_material_code: 'RM001', raw_material_name: 'HDPE Granules' },
      { raw_material_code: 'RM002', raw_material_name: 'Colorant Blue' },
      { raw_material_code: 'RM003', raw_material_name: 'UV Stabilizer' },
      { raw_material_code: 'RM004', raw_material_name: 'PP Granules' }
    ];
  };

  const generateSampleProducts = (): Product[] => {
    return [
      { product_code: 'PRD003', product_name: 'Juice Bottle 500ml' },
      { product_code: 'PRD004', product_name: 'Food Container 2L' }
    ];
  };

  const handleProductFormChange = (field: string, value: string) => {
    setProductForm(prev => ({ ...prev, [field]: value }));
    
    if (field === 'productCode') {
      const selectedProduct = products.find(p => p.product_code === value);
      if (selectedProduct) {
        setProductForm(prev => ({ ...prev, productName: selectedProduct.product_name }));
      }
    }
  };

  const handleRawMaterialChange = (index: number, field: string, value: string | number) => {
    const updatedRows = [...rawMaterialRows];
    updatedRows[index] = { ...updatedRows[index], [field]: value };
    
    if (field === 'raw_material_code') {
      const selectedMaterial = rawMaterials.find(rm => rm.raw_material_code === value);
      if (selectedMaterial) {
        updatedRows[index].raw_material_name = selectedMaterial.raw_material_name;
      }
    }
    
    setRawMaterialRows(updatedRows);
  };

  const addRawMaterialRow = () => {
    setRawMaterialRows([...rawMaterialRows, { raw_material_code: '', raw_material_name: '', qty_used: 0 }]);
  };

  const removeRawMaterialRow = (index: number) => {
    if (rawMaterialRows.length > 1) {
      setRawMaterialRows(rawMaterialRows.filter((_, i) => i !== index));
    }
  };

  const handleProductUsageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasCreateProduction) return;

    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUsage: ProductUsage = {
        id: productUsage.length + 1,
        product_code: productForm.productCode,
        product_name: productForm.productName,
        raw_materials_used: rawMaterialRows
          .filter(row => row.raw_material_code)
          .map(row => `${row.raw_material_code} (${row.raw_material_name}) - ${row.qty_used}kg`)
          .join('<br>'),
        sell_price: parseFloat(productForm.sellPrice),
        remarks: productForm.remarks,
        material_count: rawMaterialRows.filter(row => row.raw_material_code).length,
        total_qty_used: rawMaterialRows.reduce((sum, row) => sum + row.qty_used, 0)
      };

      setProductUsage([newUsage, ...productUsage]);
      setMessage({ type: 'success', text: 'Product usage saved successfully!' });
      resetProductForm();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save product usage' });
    } finally {
      setLoading(false);
    }
  };

  const handleRawCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasManageProduction) return;

    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newCategory: RawCategory = {
        id: rawCategories.length + 1,
        category_code: rawCategoryForm.categoryCode,
        category_name: rawCategoryForm.categoryName,
        subcategory_code: rawCategoryForm.subcategoryCode,
        subcategory: rawCategoryForm.subcategory
      };

      setRawCategories([...rawCategories, newCategory]);
      setMessage({ type: 'success', text: 'Raw material category saved successfully!' });
      setRawCategoryForm({ categoryCode: '', categoryName: '', subcategoryCode: '', subcategory: '' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save raw material category' });
    } finally {
      setLoading(false);
    }
  };

  const handleProductCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasManageProduction) return;

    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newCategory: ProductCategory = {
        id: productCategories.length + 1,
        category_code: productCategoryForm.categoryCode,
        category_name: productCategoryForm.categoryName,
        subcategory_code: productCategoryForm.subcategoryCode,
        subcategory: productCategoryForm.subcategory
      };

      setProductCategories([...productCategories, newCategory]);
      setMessage({ type: 'success', text: 'Product category saved successfully!' });
      setProductCategoryForm({ categoryCode: '', categoryName: '', subcategoryCode: '', subcategory: '' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to save product category' });
    } finally {
      setLoading(false);
    }
  };

  const resetProductForm = () => {
    setProductForm({ productCode: '', productName: '', sellPrice: '', remarks: '' });
    setRawMaterialRows([{ raw_material_code: '', raw_material_name: '', qty_used: 0 }]);
  };

  const deleteProductUsage = async (id: number) => {
    if (!hasDeleteProduction) return;
    
    if (window.confirm('Are you sure you want to delete this product usage record?')) {
      setProductUsage(productUsage.filter(item => item.id !== id));
      setMessage({ type: 'success', text: 'Product usage deleted successfully!' });
    }
  };

  const deleteRawCategory = async (id: number) => {
    if (!hasManageProduction) return;
    
    if (window.confirm('Are you sure you want to delete this category?')) {
      setRawCategories(rawCategories.filter(item => item.id !== id));
      setMessage({ type: 'success', text: 'Raw material category deleted successfully!' });
    }
  };

  const deleteProductCategory = async (id: number) => {
    if (!hasManageProduction) return;
    
    if (window.confirm('Are you sure you want to delete this category?')) {
      setProductCategories(productCategories.filter(item => item.id !== id));
      setMessage({ type: 'success', text: 'Product category deleted successfully!' });
    }
  };

  const filteredProductUsage = productUsage.filter(item =>
    item.product_code.toLowerCase().includes(productUsageSearch.toLowerCase()) ||
    item.product_name.toLowerCase().includes(productUsageSearch.toLowerCase()) ||
    item.remarks.toLowerCase().includes(productUsageSearch.toLowerCase())
  );

  const filteredRawCategories = rawCategories.filter(item =>
    item.category_code.toLowerCase().includes(rawCategoriesSearch.toLowerCase()) ||
    item.category_name.toLowerCase().includes(rawCategoriesSearch.toLowerCase()) ||
    item.subcategory.toLowerCase().includes(rawCategoriesSearch.toLowerCase())
  );

  const filteredProductCategories = productCategories.filter(item =>
    item.category_code.toLowerCase().includes(productCategoriesSearch.toLowerCase()) ||
    item.category_name.toLowerCase().includes(productCategoriesSearch.toLowerCase()) ||
    item.subcategory.toLowerCase().includes(productCategoriesSearch.toLowerCase())
  );

  if (!hasViewProduction) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">
          <strong>Access Denied:</strong> You do not have permission to view production data.
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/">Home</Link>
        <Typography color="text.primary">Production</Typography>
      </Breadcrumbs>

      {/* Page Title */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#2c3e50' }}>
          <FactoryIcon sx={{ mr: 2, verticalAlign: 'middle' }} />
          Production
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

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
          <Tab label="Product Details" />
          <Tab label="Categories" />
        </Tabs>
      </Box>

      {/* Product Details Tab */}
      {activeTab === 0 && (
        <Box>
          {/* Product Usage Form */}
          <Card sx={{ mb: 4, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                <InventoryIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Product Material Usage
              </Typography>

              {!hasCreateProduction && (
                <Alert severity="warning" sx={{ mb: 3 }} icon={<WarningIcon />}>
                  <strong>Read-Only Access:</strong> You have view-only permissions for production data. 
                  Contact your manager to request creation access.
                </Alert>
              )}

              {products.length === 0 && (
                <Alert severity="info" sx={{ mb: 3 }} icon={<InfoIcon />}>
                  <strong>Note:</strong> All products already have usage records. 
                  To add more materials to existing products, use the "Edit" button in the table below.
                </Alert>
              )}

              <form onSubmit={handleProductUsageSubmit}>
                {/* Product Information */}
                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid item xs={12} md={3}>
                    <FormControl fullWidth required>
                      <InputLabel>Product Code</InputLabel>
                      <Select
                        value={productForm.productCode}
                        label="Product Code"
                        onChange={(e) => handleProductFormChange('productCode', e.target.value)}
                        disabled={!hasCreateProduction || products.length === 0}
                      >
                        {products.map(product => (
                          <MenuItem key={product.product_code} value={product.product_code}>
                            {product.product_code}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Product Name"
                      value={productForm.productName}
                      InputProps={{ readOnly: true }}
                      placeholder="e.g., 1L Water Bottle"
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <TextField
                      fullWidth
                      label="Sell Price"
                      type="number"
                      value={productForm.sellPrice}
                      onChange={(e) => handleProductFormChange('sellPrice', e.target.value)}
                      placeholder="Sell Price"
                      InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Remarks"
                      value={productForm.remarks}
                      onChange={(e) => handleProductFormChange('remarks', e.target.value)}
                      placeholder="Optional"
                    />
                  </Grid>
                </Grid>

                {/* Raw Materials Table */}
                <Box sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      Raw Materials Used
                    </Typography>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<AddIcon />}
                      onClick={addRawMaterialRow}
                      disabled={!hasCreateProduction}
                    >
                      Add Raw Material
                    </Button>
                  </Box>

                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                          <TableCell sx={{ fontWeight: 'bold' }}>Raw Material Code</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Raw Material Name</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Quantity Used (kg)</TableCell>
                          <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {rawMaterialRows.map((row, index) => (
                          <TableRow key={index}>
                            <TableCell>
                              <FormControl fullWidth required>
                                <Select
                                  value={row.raw_material_code}
                                  onChange={(e) => handleRawMaterialChange(index, 'raw_material_code', e.target.value)}
                                  displayEmpty
                                  disabled={!hasCreateProduction}
                                >
                                  <MenuItem value="">Select Raw Material Code</MenuItem>
                                  {rawMaterials.map(material => (
                                    <MenuItem key={material.raw_material_code} value={material.raw_material_code}>
                                      {material.raw_material_code}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </TableCell>
                            <TableCell>
                              <TextField
                                fullWidth
                                value={row.raw_material_name}
                                placeholder="e.g., HDPE Granules"
                                InputProps={{ readOnly: true }}
                                required
                              />
                            </TableCell>
                            <TableCell>
                              <TextField
                                fullWidth
                                type="number"
                                value={row.qty_used || ''}
                                onChange={(e) => handleRawMaterialChange(index, 'qty_used', parseFloat(e.target.value) || 0)}
                                placeholder="e.g., 1.5"
                                inputProps={{ step: 0.01 }}
                                disabled={!hasCreateProduction}
                                required
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton
                                color="error"
                                onClick={() => removeRawMaterialRow(index)}
                                disabled={!hasCreateProduction || rawMaterialRows.length === 1}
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

                <Box sx={{ textAlign: 'center' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={!hasCreateProduction || products.length === 0 || loading}
                    sx={{ mr: 2 }}
                  >
                    Save Usage
                  </Button>
                  <Button
                    type="button"
                    variant="outlined"
                    size="large"
                    onClick={resetProductForm}
                    disabled={!hasCreateProduction || products.length === 0}
                  >
                    Reset Form
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>

          {/* Product Usage Table */}
          <Card sx={{ boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Recorded Material Usage
              </Typography>

              <TextField
                fullWidth
                placeholder="Search material usage records..."
                value={productUsageSearch}
                onChange={(e) => setProductUsageSearch(e.target.value)}
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  )
                }}
              />

              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#1976d2' }}>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Product Code</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Product Name</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Raw Materials Used</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Sell Price</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Remarks</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredProductUsage.length > 0 ? filteredProductUsage.map((usage, index) => (
                      <TableRow key={usage.id} hover sx={{ backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white' }}>
                        <TableCell>{usage.product_code}</TableCell>
                        <TableCell>{usage.product_name}</TableCell>
                        <TableCell>
                          <div dangerouslySetInnerHTML={{ __html: usage.raw_materials_used }} />
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold' }}>
                          ₹{usage.sell_price.toFixed(2)}
                        </TableCell>
                        <TableCell>{usage.remarks}</TableCell>
                        <TableCell>
                          {hasEditProduction && (
                            <Button
                              variant="outlined"
                              color="warning"
                              size="small"
                              sx={{ mr: 1, minWidth: 60 }}
                              onClick={() => {/* Edit functionality */}}
                            >
                              Edit
                            </Button>
                          )}
                          {hasDeleteProduction && (
                            <Button
                              variant="outlined"
                              color="error"
                              size="small"
                              sx={{ minWidth: 60 }}
                              onClick={() => deleteProductUsage(usage.id)}
                            >
                              Delete
                            </Button>
                          )}
                          {!hasEditProduction && !hasDeleteProduction && (
                            <Typography variant="body2" color="text.secondary">
                              View Only
                            </Typography>
                          )}
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                          <Typography color="text.secondary">
                            {productUsageSearch ? 'No matching records found' : 'No product usage data found'}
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
      )}

      {/* Categories Tab */}
      {activeTab === 1 && (
        <Box>
          {/* Raw Material Categories Form */}
          <Card sx={{ mb: 4, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                <CategoryIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Enter Raw Material Categories
              </Typography>

              {!hasManageProduction && (
                <Alert severity="warning" sx={{ mb: 3 }} icon={<WarningIcon />}>
                  <strong>Limited Access:</strong> You need management permissions to create categories.
                </Alert>
              )}

              <form onSubmit={handleRawCategorySubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Category Code"
                      value={rawCategoryForm.categoryCode}
                      onChange={(e) => setRawCategoryForm({...rawCategoryForm, categoryCode: e.target.value})}
                      placeholder="e.g., CAT01"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Category Name"
                      value={rawCategoryForm.categoryName}
                      onChange={(e) => setRawCategoryForm({...rawCategoryForm, categoryName: e.target.value})}
                      placeholder="e.g., Plastic"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Subcategory Code"
                      value={rawCategoryForm.subcategoryCode}
                      onChange={(e) => setRawCategoryForm({...rawCategoryForm, subcategoryCode: e.target.value})}
                      placeholder="e.g., SUB01"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Subcategory"
                      value={rawCategoryForm.subcategory}
                      onChange={(e) => setRawCategoryForm({...rawCategoryForm, subcategory: e.target.value})}
                      placeholder="e.g., HDPE"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                </Grid>
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={!hasManageProduction || loading}
                  >
                    Save Material
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>

          {/* Product Categories Form */}
          <Card sx={{ mb: 4, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Enter Product Categories
              </Typography>

              <form onSubmit={handleProductCategorySubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Category Code"
                      value={productCategoryForm.categoryCode}
                      onChange={(e) => setProductCategoryForm({...productCategoryForm, categoryCode: e.target.value})}
                      placeholder="e.g., PCAT01"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Category Name"
                      value={productCategoryForm.categoryName}
                      onChange={(e) => setProductCategoryForm({...productCategoryForm, categoryName: e.target.value})}
                      placeholder="e.g., Bottle"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Subcategory Code"
                      value={productCategoryForm.subcategoryCode}
                      onChange={(e) => setProductCategoryForm({...productCategoryForm, subcategoryCode: e.target.value})}
                      placeholder="e.g., PSUB01"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Subcategory"
                      value={productCategoryForm.subcategory}
                      onChange={(e) => setProductCategoryForm({...productCategoryForm, subcategory: e.target.value})}
                      placeholder="e.g., Water Bottle"
                      disabled={!hasManageProduction}
                      required
                    />
                  </Grid>
                </Grid>
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={!hasManageProduction || loading}
                  >
                    Save Category
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>

          {/* Raw Material Categories Table */}
          <Card sx={{ mb: 4, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Recorded Raw Materials Categories
              </Typography>

              <TextField
                fullWidth
                placeholder="Search raw material categories..."
                value={rawCategoriesSearch}
                onChange={(e) => setRawCategoriesSearch(e.target.value)}
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  )
                }}
              />

              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#1976d2' }}>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category Code</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category Name</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Subcategory Code</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Subcategory</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredRawCategories.length > 0 ? filteredRawCategories.map((category, index) => (
                      <TableRow key={category.id} hover sx={{ backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white' }}>
                        <TableCell>{category.category_code}</TableCell>
                        <TableCell>{category.category_name}</TableCell>
                        <TableCell>{category.subcategory_code}</TableCell>
                        <TableCell>{category.subcategory}</TableCell>
                        <TableCell>
                          {hasManageProduction ? (
                            <Button
                              variant="outlined"
                              color="error"
                              size="small"
                              startIcon={<DeleteIcon />}
                              onClick={() => deleteRawCategory(category.id)}
                            >
                              Delete
                            </Button>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              View Only
                            </Typography>
                          )}
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          <Typography color="text.secondary">
                            {rawCategoriesSearch ? 'No matching records found' : 'No raw material categories found'}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          {/* Product Categories Table */}
          <Card sx={{ boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 'bold' }}>
                Recorded Product Categories
              </Typography>

              <TextField
                fullWidth
                placeholder="Search product categories..."
                value={productCategoriesSearch}
                onChange={(e) => setProductCategoriesSearch(e.target.value)}
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  )
                }}
              />

              <TableContainer component={Paper}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#1976d2' }}>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category Code</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Category Name</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Subcategory Code</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Subcategory</TableCell>
                      <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredProductCategories.length > 0 ? filteredProductCategories.map((category, index) => (
                      <TableRow key={category.id} hover sx={{ backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white' }}>
                        <TableCell>{category.category_code}</TableCell>
                        <TableCell>{category.category_name}</TableCell>
                        <TableCell>{category.subcategory_code}</TableCell>
                        <TableCell>{category.subcategory}</TableCell>
                        <TableCell>
                          {hasManageProduction ? (
                            <Button
                              variant="outlined"
                              color="error"
                              size="small"
                              startIcon={<DeleteIcon />}
                              onClick={() => deleteProductCategory(category.id)}
                            >
                              Delete
                            </Button>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              View Only
                            </Typography>
                          )}
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                          <Typography color="text.secondary">
                            {productCategoriesSearch ? 'No matching records found' : 'No product categories found'}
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
      )}
    </Box>
  );
};

export default Production;
