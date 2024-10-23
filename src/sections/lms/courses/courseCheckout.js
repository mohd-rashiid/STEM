import React, { useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  Box,
  Grid,
  Paper,
  Button,
  Divider,
  TextField,
  Typography,
  IconButton,
} from '@mui/material';

import AddAddressModal from './AddAddressModal';

const CheckoutPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addresses, setAddresses] = useState([
    {
      name: 'New User',
      phone: '+91 1234567890',
      address1: 'New Address Line 1',
      address2: 'New Address Line 2',
      city: 'New City',
      postalCode: '123456',
      email: 'newuser@example.com',
    },
  ]);

  const [summary, setSummary] = useState({
    course: 'Mastering the Fundamentals of AI',
    makerKit: 'Maker Kit',
    subtotal: '₹175.79',
    discount: '₹5',
    total: '₹162.02',
  });

  const handleDelete = (index) => {
    const updatedAddresses = addresses.filter((_, i) => i !== index);
    setAddresses(updatedAddresses);
  };

  const handleEdit = (index) => {
    const newAddress = prompt('Enter new address details:');
    const updatedAddresses = [...addresses];
    if (newAddress) {
      updatedAddresses[index].address1 = newAddress;
    }
    setAddresses(updatedAddresses);
  };

  const handleAddNewAddress = () => {
    const newAddress = {
      name: 'New User',
      phone: '+91 1234567890',
      address1: 'New Address Line 1',
      address2: 'New Address Line 2',
      city: 'New City',
      postalCode: '123456',
      email: 'newuser@example.com',
    };
    setAddresses([...addresses, newAddress]);
    setIsModalOpen(false); // Close the modal after adding the new address
  };

  const handleAddAddress = () => {
    setIsModalOpen(true); // Open modal when "Add new address" button is clicked
  };

  const applyDiscount = () => {
    const discountAmount = '₹10'; // Example discount value
    const newTotal = '₹152.02'; // Example new total after discount
    setSummary((prevSummary) => ({
      ...prevSummary,
      discount: discountAmount,
      total: newTotal,
    }));
  };

  return (
    <>
      <Grid container spacing={4} sx={{ padding: '2rem 4rem' }}>
        {/* Checkout Heading */}
        <Grid item xs={12}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Checkout
          </Typography>
        </Grid>

        {/* Billing Address Section (Left Side) */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mt: 3 }} gutterBottom>
            Billing Address
          </Typography>

          <Grid container spacing={2}>
            {addresses.map((address, index) => (
              <Grid item xs={12} md={6} key={index} sx={{ mt: 2 }}>
                <Paper
                  elevation={3}
                  sx={{
                    padding: '1.5rem',
                    borderRadius: '10px',
                    height: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {address.name}
                    </Typography>
                    <Typography>{address.phone}</Typography>
                    <Typography>
                      {address.address1}, {address.address2}
                    </Typography>
                    <Typography>
                      {address.city}, {address.postalCode}
                    </Typography>
                    <Typography>{address.email}</Typography>
                  </Box>
                  <Box>
                    <IconButton color="primary" onClick={() => handleEdit(index)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(index)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Paper>
              </Grid>
            ))}

            {/* Add New Address Button */}
            <Grid item xs={12} md={6} sx={{ mt: 2 }}>
              <Paper
                elevation={3}
                sx={{
                  padding: '1.5rem',
                  borderRadius: '10px',
                  height: '200px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Button
                  onClick={handleAddAddress}
                  sx={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#1A447B',
                  }}
                >
                  <AddIcon fontSize="large" sx={{ mb: 1 }} />
                  <Typography sx={{ color: 'gray', fontWeight: 'bold' }}>
                    Add new address
                  </Typography>
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ padding: '1.5rem', borderRadius: '10px' }}>
            <TextField label="Referral Code" fullWidth sx={{ marginBottom: '1.5rem' }} />
            <Typography variant="h6">Summary</Typography>

            <Box display="flex" justifyContent="space-between" sx={{ mt: 3 }}>
              <Typography variant="body1">{summary.course}</Typography>
              <Typography variant="body2">{summary.subtotal}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body1">{summary.makerKit}</Typography>
              <Typography variant="body2">{summary.subtotal}</Typography>
            </Box>
            <Divider sx={{ marginBottom: '1rem' }} />
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body1">Sub total</Typography>
              <Typography variant="body2">{summary.subtotal}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body1">Discount</Typography>
              <Typography variant="body2" color="green">
                {summary.discount}
              </Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" fontWeight="bold">
              <Typography variant="body1" fontWeight="bold" sx={{ mt: 2 }}>
                Total
              </Typography>
              <Typography variant="body2" fontWeight="bold">
                {summary.total}
              </Typography>
            </Box>
            <Button
              variant="contained"
              sx={{
                width: '100%',
                marginTop: '2rem',
                backgroundColor: '#001B71',
                color: '#fff',
              }}
            >
              Pay {summary.total}
            </Button>
            <Button
              variant="outlined"
              onClick={applyDiscount}
              sx={{ width: '100%', marginTop: '1rem' }}
            >
              Apply Discount
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {/* Modal for adding address */}
      <AddAddressModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        handleAddNewAddress={handleAddNewAddress}
      />
    </>
  );
};

export default CheckoutPage;
