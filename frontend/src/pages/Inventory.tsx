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
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Alert,
  IconButton,
  Breadcrumbs,
  Link,
  InputAdornment
} from '@mui/material';

interface Product {
  id: number;
  categoryCode: string;
  subcategoryCode: string;
  productCode: string;
  productName: string;
}

interface RawMaterial {
  id: number;
  categoryCode: string;
  subcategoryCode: string;
  rawMaterialCode: string;
  rawMaterialName: string;
  supplier: string;
}

interface Supplier {
  id: string;
  name: string;
  business: string;
  address: string;
  contact: string;
  stateCode: string;
  gstNo: string;
}

const Inventory = () => {
  const [tabValue, setTabValue] = useState(0);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'warning'>('success');
  
  // Product State
  const [products, setProducts] = useState<Product[]>([
    { id: 1, categoryCode: 'CAT001', subcategoryCode: 'SUB001', productCode: 'PD001', productName: 'Plastic Container' },
    { id: 2, categoryCode: 'CAT002', subcategoryCode: 'SUB002', productCode: 'PD002', productName: 'Metal Housing' },
    { id: 3, categoryCode: 'CAT001', subcategoryCode: 'SUB003', productCode: 'PD003', productName: 'Rubber Gasket' }
  ]);
  const [productForm, setProductForm] = useState<Partial<Product>>({});
  const [productSearch, setProductSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<number | null>(null);

  // Raw Material State
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([
    { id: 1, categoryCode: 'RAW001', subcategoryCode: 'RSUB001', rawMaterialCode: 'RM001', rawMaterialName: 'Steel Rod', supplier: 'SUP001' },
    { id: 2, categoryCode: 'RAW002', subcategoryCode: 'RSUB002', rawMaterialCode: 'RM002', rawMaterialName: 'Plastic Pellets', supplier: 'SUP002' },
    { id: 3, categoryCode: 'RAW001', subcategoryCode: 'RSUB001', rawMaterialCode: 'RM003', rawMaterialName: 'Aluminum Sheet', supplier: 'SUP003' }
  ]);
  const [rawMaterialForm, setRawMaterialForm] = useState<Partial<RawMaterial>>({});
  const [rawMaterialSearch, setRawMaterialSearch] = useState('');
  const [editingRawMaterial, setEditingRawMaterial] = useState<number | null>(null);

  // Supplier State
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: 'SUP001', name: 'Steel Corp Ltd', business: 'Steel Corporation Limited', address: 'Industrial Area, Mumbai, 400001', contact: '9876543210', stateCode: '27', gstNo: '27ABCDE1234F1Z5' },
    { id: 'SUP002', name: 'Chemical Industries', business: 'Chemical Industries Pvt Ltd', address: 'Chemical Park, Pune, 411001', contact: '9876543211', stateCode: '27', gstNo: '27FGHIJ5678K2L6' },
    { id: 'SUP003', name: 'Packaging Solutions', business: 'Packaging Solutions Inc', address: 'Industrial Zone, Delhi, 110001', contact: '9876543212', stateCode: '07', gstNo: '07MNOPQ9012R3S7' }
  ]);
  const [supplierForm, setSupplierForm] = useState<Partial<Supplier>>({});
  const [supplierSearch, setSupplierSearch] = useState('');
  const [editingSupplier, setEditingSupplier] = useState<string | null>(null);

  // Auto-generate codes
  const generateProductCode = () => {
    const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
    return `PD${(maxId + 1).toString().padStart(3, '0')}`;
  };

  const generateRawMaterialCode = () => {
    const maxId = rawMaterials.length > 0 ? Math.max(...rawMaterials.map(r => r.id)) : 0;
    return `RM${(maxId + 1).toString().padStart(3, '0')}`;
  };

  const generateSupplierID = () => {
    const maxNum = suppliers.length > 0 ? 
      Math.max(...suppliers.map(s => parseInt(s.id.replace('SUP', '')))) : 0;
    return `SUP${(maxNum + 1).toString().padStart(3, '0')}`;
  };

  // Product Functions
  const handleProductSubmit = () => {
    if (!productForm.categoryCode || !productForm.subcategoryCode || !productForm.productCode || !productForm.productName) {
      setMessage('All fields are required.');
      setMessageType('error');
      return;
    }

    if (editingProduct) {
      setProducts(products.map(p => 
        p.id === editingProduct ? { ...p, ...productForm } as Product : p
      ));
      setMessage('Product updated successfully.');
      setEditingProduct(null);
    } else {
      const newProduct: Product = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        ...productForm
      } as Product;
      setProducts([...products, newProduct]);
      setMessage('Product added successfully.');
    }
    
    setProductForm({});
    setMessageType('success');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEditProduct = (product: Product) => {
    setProductForm(product);
    setEditingProduct(product.id);
  };

  const handleDeleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
      setMessage('Product deleted successfully.');
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  // Raw Material Functions
  const handleRawMaterialSubmit = () => {
    if (!rawMaterialForm.categoryCode || !rawMaterialForm.subcategoryCode || 
        !rawMaterialForm.rawMaterialCode || !rawMaterialForm.rawMaterialName || !rawMaterialForm.supplier) {
      setMessage('All fields are required.');
      setMessageType('error');
      return;
    }

    if (editingRawMaterial) {
      setRawMaterials(rawMaterials.map(r => 
        r.id === editingRawMaterial ? { ...r, ...rawMaterialForm } as RawMaterial : r
      ));
      setMessage('Raw material updated successfully.');
      setEditingRawMaterial(null);
    } else {
      const newRawMaterial: RawMaterial = {
        id: rawMaterials.length > 0 ? Math.max(...rawMaterials.map(r => r.id)) + 1 : 1,
        ...rawMaterialForm
      } as RawMaterial;
      setRawMaterials([...rawMaterials, newRawMaterial]);
      setMessage('Raw material added successfully.');
    }
    
    setRawMaterialForm({});
    setMessageType('success');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEditRawMaterial = (rawMaterial: RawMaterial) => {
    setRawMaterialForm(rawMaterial);
    setEditingRawMaterial(rawMaterial.id);
  };

  const handleDeleteRawMaterial = (id: number) => {
    if (window.confirm('Are you sure you want to delete this raw material?')) {
      setRawMaterials(rawMaterials.filter(r => r.id !== id));
      setMessage('Raw material deleted successfully.');
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  // Supplier Functions
  const handleSupplierSubmit = () => {
    if (!supplierForm.id || !supplierForm.name || !supplierForm.business || 
        !supplierForm.address || !supplierForm.contact || !supplierForm.stateCode || !supplierForm.gstNo) {
      setMessage('All fields are required.');
      setMessageType('error');
      return;
    }

    if (editingSupplier) {
      setSuppliers(suppliers.map(s => 
        s.id === editingSupplier ? { ...s, ...supplierForm } as Supplier : s
      ));
      setMessage('Supplier updated successfully.');
      setEditingSupplier(null);
    } else {
      const newSupplier: Supplier = { ...supplierForm } as Supplier;
      setSuppliers([...suppliers, newSupplier]);
      setMessage('Supplier added successfully.');
    }
    
    setSupplierForm({});
    setMessageType('success');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setSupplierForm(supplier);
    setEditingSupplier(supplier.id);
  };

  const handleDeleteSupplier = (id: string) => {
    if (window.confirm('Are you sure you want to delete this supplier? Note: Deletion will fail if this supplier is referenced in purchases, raw materials, or stock records.')) {
      setSuppliers(suppliers.filter(s => s.id !== id));
      setMessage('Supplier deleted successfully.');
      setMessageType('success');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  // Filter functions
  const filteredProducts = products.filter(product =>
    Object.values(product).some(value =>
      value.toString().toLowerCase().includes(productSearch.toLowerCase())
    )
  );

  const filteredRawMaterials = rawMaterials.filter(rawMaterial =>
    Object.values(rawMaterial).some(value =>
      value.toString().toLowerCase().includes(rawMaterialSearch.toLowerCase())
    )
  );

  const filteredSuppliers = suppliers.filter(supplier =>
    Object.values(supplier).some(value =>
      value.toString().toLowerCase().includes(supplierSearch.toLowerCase())
    )
  );

  // Auto-generate codes when forms are cleared
  useEffect(() => {
    if (!productForm.productCode && tabValue === 0) {
      setProductForm(prev => ({ ...prev, productCode: generateProductCode() }));
    }
  }, [productForm.categoryCode, productForm.subcategoryCode, tabValue]);

  useEffect(() => {
    if (!rawMaterialForm.rawMaterialCode && tabValue === 1) {
      setRawMaterialForm(prev => ({ ...prev, rawMaterialCode: generateRawMaterialCode() }));
    }
  }, [rawMaterialForm.categoryCode, rawMaterialForm.subcategoryCode, tabValue]);

  useEffect(() => {
    if (!supplierForm.id && tabValue === 2) {
      setSupplierForm(prev => ({ ...prev, id: generateSupplierID() }));
    }
  }, [tabValue]);

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Inventory Management
        </Typography>
        <Breadcrumbs aria-label="breadcrumb">
          <Link underline="hover" color="inherit" href="/">
            Home
          </Link>
          <Typography color="text.primary">Inventory</Typography>
        </Breadcrumbs>
      </Box>

      {/* Success/Error Messages */}
      {message && (
        <Alert severity={messageType} onClose={() => setMessage('')} sx={{ mb: 3 }}>
          {message}
        </Alert>
      )}

      {/* Tab Navigation */}
      <Paper elevation={3} sx={{ mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={(e, newValue) => setTabValue(newValue)}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Product" />
          <Tab label="Raw Material" />
          <Tab label="Supplier" />
        </Tabs>

        {/* Product Tab */}
        {tabValue === 0 && (
          <Box sx={{ p: 3 }}>
            {/* Product Form */}
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {editingProduct ? 'Edit Product' : 'Add Product'}
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Category Code"
                      value={productForm.categoryCode || ''}
                      onChange={(e) => setProductForm({...productForm, categoryCode: e.target.value})}
                      placeholder="CAT001"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Subcategory Code"
                      value={productForm.subcategoryCode || ''}
                      onChange={(e) => setProductForm({...productForm, subcategoryCode: e.target.value})}
                      placeholder="SUB001"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Product Code"
                      value={productForm.productCode || ''}
                      onChange={(e) => setProductForm({...productForm, productCode: e.target.value})}
                      placeholder="PD001"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Product Name"
                      value={productForm.productName || ''}
                      onChange={(e) => setProductForm({...productForm, productName: e.target.value})}
                      placeholder="Product Name"
                    />
                  </Grid>
                </Grid>
                <Box sx={{ mt: 3, textAlign: 'center' }}>
                  <Button 
                    variant="contained" 
                    onClick={handleProductSubmit}
                    sx={{ mr: 2 }}
                  >
                    {editingProduct ? 'Update' : 'Save'}
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={() => {
                      setProductForm({});
                      setEditingProduct(null);
                    }}
                  >
                    Reset
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Product Table */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Product Lists</Typography>
                <TextField
                  fullWidth
                  label="Search products..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  sx={{ mb: 3 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">🔍</InputAdornment>
                    ),
                  }}
                />
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableCell><strong>#</strong></TableCell>
                        <TableCell><strong>Category Code</strong></TableCell>
                        <TableCell><strong>Subcategory Code</strong></TableCell>
                        <TableCell><strong>Product Code</strong></TableCell>
                        <TableCell><strong>Product Name</strong></TableCell>
                        <TableCell><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredProducts.map((product, index) => (
                        <TableRow key={product.id} hover>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{product.categoryCode}</TableCell>
                          <TableCell>{product.subcategoryCode}</TableCell>
                          <TableCell>{product.productCode}</TableCell>
                          <TableCell>{product.productName}</TableCell>
                          <TableCell>
                            <Button 
                              size="small" 
                              variant="outlined" 
                              onClick={() => handleEditProduct(product)}
                              sx={{ mr: 1 }}
                            >
                              Edit
                            </Button>
                            <Button 
                              size="small" 
                              variant="outlined" 
                              color="error"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              Delete
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredProducts.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} align="center">
                            No products found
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

        {/* Raw Material Tab */}
        {tabValue === 1 && (
          <Box sx={{ p: 3 }}>
            {/* Raw Material Form */}
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {editingRawMaterial ? 'Edit Raw Material' : 'Add Raw Material'}
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Category Code"
                      value={rawMaterialForm.categoryCode || ''}
                      onChange={(e) => setRawMaterialForm({...rawMaterialForm, categoryCode: e.target.value})}
                      placeholder="RAW001"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Subcategory Code"
                      value={rawMaterialForm.subcategoryCode || ''}
                      onChange={(e) => setRawMaterialForm({...rawMaterialForm, subcategoryCode: e.target.value})}
                      placeholder="RSUB001"
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <TextField
                      fullWidth
                      label="Material Code"
                      value={rawMaterialForm.rawMaterialCode || ''}
                      onChange={(e) => setRawMaterialForm({...rawMaterialForm, rawMaterialCode: e.target.value})}
                      placeholder="RM001"
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <TextField
                      fullWidth
                      label="Material Name"
                      value={rawMaterialForm.rawMaterialName || ''}
                      onChange={(e) => setRawMaterialForm({...rawMaterialForm, rawMaterialName: e.target.value})}
                      placeholder="Material Name"
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <TextField
                      fullWidth
                      label="Supplier"
                      value={rawMaterialForm.supplier || ''}
                      onChange={(e) => setRawMaterialForm({...rawMaterialForm, supplier: e.target.value})}
                      placeholder="SUP001"
                    />
                  </Grid>
                </Grid>
                <Box sx={{ mt: 3, textAlign: 'center' }}>
                  <Button 
                    variant="contained" 
                    onClick={handleRawMaterialSubmit}
                    sx={{ mr: 2 }}
                  >
                    {editingRawMaterial ? 'Update' : 'Save'}
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={() => {
                      setRawMaterialForm({});
                      setEditingRawMaterial(null);
                    }}
                  >
                    Reset
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Raw Material Table */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Raw Material List</Typography>
                <TextField
                  fullWidth
                  label="Search raw materials..."
                  value={rawMaterialSearch}
                  onChange={(e) => setRawMaterialSearch(e.target.value)}
                  sx={{ mb: 3 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">🔍</InputAdornment>
                    ),
                  }}
                />
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableCell><strong>#</strong></TableCell>
                        <TableCell><strong>Category Code</strong></TableCell>
                        <TableCell><strong>Subcategory Code</strong></TableCell>
                        <TableCell><strong>Material Code</strong></TableCell>
                        <TableCell><strong>Material Name</strong></TableCell>
                        <TableCell><strong>Supplier</strong></TableCell>
                        <TableCell><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredRawMaterials.map((rawMaterial, index) => (
                        <TableRow key={rawMaterial.id} hover>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{rawMaterial.categoryCode}</TableCell>
                          <TableCell>{rawMaterial.subcategoryCode}</TableCell>
                          <TableCell>{rawMaterial.rawMaterialCode}</TableCell>
                          <TableCell>{rawMaterial.rawMaterialName}</TableCell>
                          <TableCell>{rawMaterial.supplier}</TableCell>
                          <TableCell>
                            <Button 
                              size="small" 
                              variant="outlined" 
                              onClick={() => handleEditRawMaterial(rawMaterial)}
                              sx={{ mr: 1 }}
                            >
                              Edit
                            </Button>
                            <Button 
                              size="small" 
                              variant="outlined" 
                              color="error"
                              onClick={() => handleDeleteRawMaterial(rawMaterial.id)}
                            >
                              Delete
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredRawMaterials.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={7} align="center">
                            No raw materials found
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

        {/* Supplier Tab */}
        {tabValue === 2 && (
          <Box sx={{ p: 3 }}>
            {/* Supplier Form */}
            <Card sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {editingSupplier ? 'Edit Supplier' : 'Add Supplier'}
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={2}>
                    <TextField
                      fullWidth
                      label="Supplier ID"
                      value={supplierForm.id || ''}
                      onChange={(e) => setSupplierForm({...supplierForm, id: e.target.value})}
                      placeholder="SUP001"
                      disabled={!!editingSupplier}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Name"
                      value={supplierForm.name || ''}
                      onChange={(e) => setSupplierForm({...supplierForm, name: e.target.value})}
                      placeholder="Supplier Name"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Business Name"
                      value={supplierForm.business || ''}
                      onChange={(e) => setSupplierForm({...supplierForm, business: e.target.value})}
                      placeholder="Business/Legal Name"
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Address"
                      value={supplierForm.address || ''}
                      onChange={(e) => setSupplierForm({...supplierForm, address: e.target.value})}
                      placeholder="Address & Pincode"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="Contact No"
                      value={supplierForm.contact || ''}
                      onChange={(e) => setSupplierForm({...supplierForm, contact: e.target.value})}
                      placeholder="Contact Number"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="GST State Code"
                      value={supplierForm.stateCode || ''}
                      onChange={(e) => setSupplierForm({...supplierForm, stateCode: e.target.value})}
                      placeholder="State Code"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      label="GST No"
                      value={supplierForm.gstNo || ''}
                      onChange={(e) => setSupplierForm({...supplierForm, gstNo: e.target.value})}
                      placeholder="GST Number"
                    />
                  </Grid>
                </Grid>
                <Box sx={{ mt: 3, textAlign: 'center' }}>
                  <Button 
                    variant="contained" 
                    onClick={handleSupplierSubmit}
                    sx={{ mr: 2 }}
                  >
                    {editingSupplier ? 'Update' : 'Save'}
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={() => {
                      setSupplierForm({});
                      setEditingSupplier(null);
                    }}
                  >
                    Reset
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Supplier Table */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Supplier List</Typography>
                <TextField
                  fullWidth
                  label="Search suppliers..."
                  value={supplierSearch}
                  onChange={(e) => setSupplierSearch(e.target.value)}
                  sx={{ mb: 3 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">🔍</InputAdornment>
                    ),
                  }}
                />
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableCell><strong>Supplier ID</strong></TableCell>
                        <TableCell><strong>Name</strong></TableCell>
                        <TableCell><strong>Business Name</strong></TableCell>
                        <TableCell><strong>Address</strong></TableCell>
                        <TableCell><strong>Contact</strong></TableCell>
                        <TableCell><strong>State Code</strong></TableCell>
                        <TableCell><strong>GST No</strong></TableCell>
                        <TableCell><strong>Actions</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredSuppliers.map((supplier) => (
                        <TableRow key={supplier.id} hover>
                          <TableCell>{supplier.id}</TableCell>
                          <TableCell>{supplier.name}</TableCell>
                          <TableCell>{supplier.business}</TableCell>
                          <TableCell>{supplier.address}</TableCell>
                          <TableCell>{supplier.contact}</TableCell>
                          <TableCell>{supplier.stateCode}</TableCell>
                          <TableCell>{supplier.gstNo}</TableCell>
                          <TableCell>
                            <Button 
                              size="small" 
                              variant="outlined" 
                              onClick={() => handleEditSupplier(supplier)}
                              sx={{ mr: 1 }}
                            >
                              Edit
                            </Button>
                            <Button 
                              size="small" 
                              variant="outlined" 
                              color="error"
                              onClick={() => handleDeleteSupplier(supplier.id)}
                            >
                              Delete
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredSuppliers.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={8} align="center">
                            No suppliers found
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
      </Paper>
    </Box>
  );
};

export default Inventory;
