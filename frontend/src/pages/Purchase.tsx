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
  IconButton
} from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

interface Supplier {
  id: string;
  name: string;
}

interface Material {
  raw_material_code: string;
  raw_material_name: string;
}

interface SelectedMaterial {
  id: number;
  code: string;
  name: string;
  quantity: number;
  amount: number;
}

interface PurchaseRecord {
  id: number;
  supplier_id: string;
  supplier_name: string;
  invoice_number: string;
  purchase_date: string;
  material_code: string;
  material_name: string;
  quantity: number;
  purchase_amount: number;
}

const initialSuppliers: Supplier[] = [
  { id: 'SUP001', name: 'ABC Raw Materials Ltd' },
  { id: 'SUP002', name: 'XYZ Chemical Supplies' },
  { id: 'SUP003', name: 'Premium Plastics Supply' },
  { id: 'SUP004', name: 'Industrial Materials Corp' }
];

const initialMaterials: Material[] = [
  { raw_material_code: 'RM001', raw_material_name: 'Polypropylene Granules' },
  { raw_material_code: 'RM002', raw_material_name: 'HDPE Resin' },
  { raw_material_code: 'RM003', raw_material_name: 'PVC Powder' },
  { raw_material_code: 'RM004', raw_material_name: 'Calcium Carbonate' },
  { raw_material_code: 'RM005', raw_material_name: 'Titanium Dioxide' },
  { raw_material_code: 'RM006', raw_material_name: 'UV Stabilizer' }
];

const initialPurchaseRecords: PurchaseRecord[] = [
  {
    id: 1,
    supplier_id: 'SUP001',
    supplier_name: 'ABC Raw Materials Ltd',
    invoice_number: 'INV-2025-001',
    purchase_date: '2025-08-01',
    material_code: 'RM001',
    material_name: 'Polypropylene Granules',
    quantity: 100,
    purchase_amount: 15000
  },
  {
    id: 2,
    supplier_id: 'SUP001',
    supplier_name: 'ABC Raw Materials Ltd',
    invoice_number: 'INV-2025-001',
    purchase_date: '2025-08-01',
    material_code: 'RM004',
    material_name: 'Calcium Carbonate',
    quantity: 50,
    purchase_amount: 5000
  },
  {
    id: 3,
    supplier_id: 'SUP002',
    supplier_name: 'XYZ Chemical Supplies',
    invoice_number: 'INV-2025-002',
    purchase_date: '2025-08-02',
    material_code: 'RM002',
    material_name: 'HDPE Resin',
    quantity: 75,
    purchase_amount: 12000
  }
];

const Purchase = () => {
  const [purchaseRecords, setPurchaseRecords] = useState<PurchaseRecord[]>(initialPurchaseRecords);
  const [selectedMaterials, setSelectedMaterials] = useState<SelectedMaterial[]>([]);
  const [materialCounter, setMaterialCounter] = useState(0);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  const [form, setForm] = useState({
    supplierId: '',
    supplierName: '',
    invoiceNumber: '',
    purchaseDate: new Date().toISOString().split('T')[0]
  });

  const [materialForm, setMaterialForm] = useState({
    materialCode: '',
    materialName: '',
    quantity: '1',
    amount: '',
    totalAmount: '0'
  });

  const [search, setSearch] = useState('');

  // Calculate total amount when quantity or amount changes
  useEffect(() => {
    const qty = parseFloat(materialForm.quantity) || 0;
    const amount = parseFloat(materialForm.amount) || 0;
    const total = (qty * amount).toFixed(2);
    setMaterialForm(prev => ({ ...prev, totalAmount: total }));
  }, [materialForm.quantity, materialForm.amount]);

  // Auto-hide messages
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name as string]: value }));

    // Auto-fill supplier name when supplier is selected
    if (name === 'supplierId') {
      const supplier = initialSuppliers.find(s => s.id === value);
      if (supplier) {
        setForm(prev => ({ ...prev, supplierName: supplier.name }));
      }
    }
  };

  const handleMaterialFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setMaterialForm(prev => ({ ...prev, [name]: value }));
  };

  const handleMaterialSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    
    if (name === 'materialCode') {
      const material = initialMaterials.find(m => m.raw_material_code === value);
      setMaterialForm(prev => ({
        ...prev,
        materialCode: value,
        materialName: material ? material.raw_material_name : ''
      }));
    }
  };

  const addMaterialToTable = () => {
    const { materialCode, materialName, quantity, amount } = materialForm;
    
    if (!materialCode) {
      setErrorMessage('Please select a material');
      return;
    }
    if (!quantity || parseFloat(quantity) <= 0) {
      setErrorMessage('Please enter a valid quantity');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      setErrorMessage('Please enter a valid amount');
      return;
    }

    // Check if material already exists
    const existingIndex = selectedMaterials.findIndex(item => item.code === materialCode);
    
    if (existingIndex !== -1) {
      // Update existing material
      const updatedMaterials = [...selectedMaterials];
      updatedMaterials[existingIndex] = {
        ...updatedMaterials[existingIndex],
        quantity: parseFloat(quantity),
        amount: parseFloat(amount)
      };
      setSelectedMaterials(updatedMaterials);
    } else {
      // Add new material
      const newMaterial: SelectedMaterial = {
        id: materialCounter,
        code: materialCode,
        name: materialName,
        quantity: parseFloat(quantity),
        amount: parseFloat(amount)
      };
      setSelectedMaterials([...selectedMaterials, newMaterial]);
      setMaterialCounter(prev => prev + 1);
    }

    // Clear material form
    setMaterialForm({
      materialCode: '',
      materialName: '',
      quantity: '1',
      amount: '',
      totalAmount: '0'
    });
    setErrorMessage('');
  };

  const removeMaterial = (materialId: number) => {
    setSelectedMaterials(selectedMaterials.filter(material => material.id !== materialId));
  };

  const calculateTotals = () => {
    let totalItems = 0;
    let totalAmount = 0;

    selectedMaterials.forEach(material => {
      totalItems += material.quantity;
      totalAmount += material.quantity * material.amount;
    });

    return {
      totalItems: totalItems.toFixed(2),
      totalAmount: totalAmount.toFixed(2)
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validation
    if (!form.supplierId) {
      setErrorMessage('Supplier ID is required');
      return;
    }
    if (!form.invoiceNumber) {
      setErrorMessage('Invoice number is required');
      return;
    }
    if (!form.purchaseDate) {
      setErrorMessage('Purchase date is required');
      return;
    }
    if (selectedMaterials.length === 0) {
      setErrorMessage('Please add at least one material');
      return;
    }

    // Create purchase records for each material
    const newRecords: PurchaseRecord[] = selectedMaterials.map((material, index) => ({
      id: Math.max(...purchaseRecords.map(r => r.id), 0) + index + 1,
      supplier_id: form.supplierId,
      supplier_name: form.supplierName,
      invoice_number: form.invoiceNumber,
      purchase_date: form.purchaseDate,
      material_code: material.code,
      material_name: material.name,
      quantity: material.quantity,
      purchase_amount: material.amount
    }));

    setPurchaseRecords([...newRecords, ...purchaseRecords]);
    setSuccessMessage(`Successfully saved ${selectedMaterials.length} purchase entries!`);

    // Reset form
    setForm({
      supplierId: '',
      supplierName: '',
      invoiceNumber: '',
      purchaseDate: new Date().toISOString().split('T')[0]
    });
    setSelectedMaterials([]);
  };

  const filteredRecords = purchaseRecords.filter(record =>
    Object.values(record).some(val =>
      val.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  const totals = calculateTotals();

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Purchase Entry
        </Typography>
        <Box sx={{ mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            <strong>Home</strong> / Purchase Entry
          </Typography>
        </Box>
      </Box>

      {/* Success Message */}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      )}

      {/* Error Message */}
      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErrorMessage('')}>
          {errorMessage}
        </Alert>
      )}

      {/* Purchase Form */}
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth required>
                <InputLabel>Supplier ID</InputLabel>
                <Select
                  name="supplierId"
                  value={form.supplierId}
                  label="Supplier ID"
                  onChange={handleFormSelectChange}
                >
                  <MenuItem value="">Select Supplier</MenuItem>
                  {initialSuppliers.map((supplier) => (
                    <MenuItem key={supplier.id} value={supplier.id}>
                      {supplier.id} - {supplier.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Supplier Name"
                name="supplierName"
                value={form.supplierName}
                InputProps={{ readOnly: true }}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Invoice Number"
                name="invoiceNumber"
                value={form.invoiceNumber}
                onChange={handleFormChange}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Purchase Date"
                name="purchaseDate"
                type="date"
                value={form.purchaseDate}
                onChange={handleFormChange}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
          </Grid>

          {/* Add Raw Materials Section */}
          <Box sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Add Raw Materials</Typography>
            <Card sx={{ p: 2, backgroundColor: '#f8f9fa' }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Raw Material</InputLabel>
                    <Select
                      name="materialCode"
                      value={materialForm.materialCode}
                      label="Raw Material"
                      onChange={handleMaterialSelectChange}
                    >
                      <MenuItem value="">Select Material</MenuItem>
                      {initialMaterials.map((material) => (
                        <MenuItem key={material.raw_material_code} value={material.raw_material_code}>
                          {material.raw_material_code} - {material.raw_material_name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <TextField
                    fullWidth
                    label="Quantity"
                    name="quantity"
                    type="number"
                    value={materialForm.quantity}
                    onChange={handleMaterialFormChange}
                    inputProps={{ min: 0.01, step: 0.01 }}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <TextField
                    fullWidth
                    label="Amount (Unit Price)"
                    name="amount"
                    type="number"
                    value={materialForm.amount}
                    onChange={handleMaterialFormChange}
                    InputProps={{ 
                      startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                      inputProps: { min: 0.01, step: 0.01 }
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  <TextField
                    fullWidth
                    label="Total Amount"
                    value={materialForm.totalAmount}
                    InputProps={{ 
                      readOnly: true,
                      startAdornment: <InputAdornment position="start">₹</InputAdornment>
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={2}>
                  <Button
                    variant="contained"
                    onClick={addMaterialToTable}
                    fullWidth
                  >
                    ➕ Add
                  </Button>
                </Grid>
              </Grid>
            </Card>
          </Box>

          {/* Materials Table */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Selected Raw Materials</Typography>
            <TableContainer component={Paper} elevation={1}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                    <TableCell sx={{ fontWeight: 600 }}>Material Code</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Material Name</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Quantity</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Amount (₹)</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedMaterials.length > 0 ? selectedMaterials.map((material) => (
                    <TableRow key={material.id}>
                      <TableCell>{material.code}</TableCell>
                      <TableCell>{material.name}</TableCell>
                      <TableCell>{material.quantity}</TableCell>
                      <TableCell>₹{material.amount.toFixed(2)}</TableCell>
                      <TableCell>
                        <Button
                          color="error"
                          variant="outlined"
                          onClick={() => removeMaterial(material.id)}
                          size="small"
                        >
                          🗑️ Remove
                        </Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ color: 'text.secondary' }}>
                        No materials added yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Totals */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Grand Total Amount"
                value={`₹${totals.totalAmount}`}
                InputProps={{ readOnly: true }}
                sx={{ 
                  '& .MuiInputBase-input': { 
                    fontWeight: 'bold', 
                    fontSize: '1.1em',
                    backgroundColor: '#f8f9fa',
                    border: '2px solid #28a745'
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Total Items"
                value={totals.totalItems}
                InputProps={{ readOnly: true }}
                sx={{ 
                  '& .MuiInputBase-input': { 
                    fontWeight: 'bold', 
                    fontSize: '1.1em',
                    backgroundColor: '#f8f9fa',
                    border: '2px solid #28a745'
                  }
                }}
              />
            </Grid>
          </Grid>

          <Box sx={{ textAlign: 'center' }}>
            <Button type="submit" variant="contained" sx={{ mr: 2 }}>
              Generate & Save Purchase
            </Button>
            <Button 
              type="button" 
              variant="outlined" 
              onClick={() => {
                setForm({
                  supplierId: '',
                  supplierName: '',
                  invoiceNumber: '',
                  purchaseDate: new Date().toISOString().split('T')[0]
                });
                setSelectedMaterials([]);
              }}
            >
              Reset
            </Button>
          </Box>
        </form>
      </Paper>

      {/* Purchase Records */}
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Purchase Records</Typography>
        <TextField
          fullWidth
          label="Search purchase records..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          sx={{ mb: 3 }}
          InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }}
        />
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#1976d2' }}>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>ID</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Supplier ID</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Supplier Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Invoice Number</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Purchase Date</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Material Code</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Material Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Quantity</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 600 }}>Purchase Amount (₹)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRecords.length > 0 ? filteredRecords.map((record, idx) => (
                <TableRow 
                  key={record.id} 
                  hover 
                  sx={{ 
                    backgroundColor: idx % 2 === 0 ? '#f8f9fa' : 'white', 
                    '&:hover': { backgroundColor: '#e9ecef' } 
                  }}
                >
                  <TableCell>{record.id}</TableCell>
                  <TableCell>{record.supplier_id}</TableCell>
                  <TableCell>{record.supplier_name}</TableCell>
                  <TableCell>{record.invoice_number}</TableCell>
                  <TableCell>{record.purchase_date}</TableCell>
                  <TableCell>{record.material_code}</TableCell>
                  <TableCell>{record.material_name}</TableCell>
                  <TableCell>{record.quantity}</TableCell>
                  <TableCell>₹{record.purchase_amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    No purchase records found.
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

export default Purchase;
