import React, { useState } from 'react';

import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Grid,
  Paper,
  Stack,
  Button,
  Divider,
  TextField,
  Typography,
} from '@mui/material';

import AddAddressModal from './AddAddressModal';

const CheckoutPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addresses, setAddresses] = useState([]);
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

  const handleAddNewAddress = (newAddress) => {
    setAddresses([...addresses, newAddress]);
    setIsModalOpen(false);
  };

  const handleAddAddress = () => {
    setIsModalOpen(true);
  };

  const applyDiscount = () => {
    const discountAmount = '₹10';
    const newTotal = '₹152.02';
    setSummary((prevSummary) => ({
      ...prevSummary,
      discount: discountAmount,
      total: newTotal,
    }));
  };

  return (
    <>
      <Grid
        container
        spacing={4}
        sx={{ mt: 1, px: { xs: '1rem', sm: '2rem', md: '4rem', lg: '6rem' } }}
      >
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: 800, fontSize: '28px' }}>Checkout</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          {addresses.length > 0 ? (
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              sx={{ mt: 2 }}
            >
              <Typography variant="h5">Billing Address</Typography>
              {addresses.length > 1 && (
                <Button
                  onClick={handleAddAddress}
                  sx={{
                    height: '100%',
                    color: '#1A447B',
                  }}
                >
                  <AddIcon fontSize="large" />
                  <Typography sx={{ fontWeight: 'bold', color: '#1A447B' }}>
                    Add new address
                  </Typography>
                </Button>
              )}
            </Stack>
          ) : (
            <Typography variant="h5" sx={{ mt: 2 }} gutterBottom>
              Add Address
            </Typography>
          )}

          <Grid container spacing={2}>
            {addresses.length > 0 ? (
              <>
                {addresses.map((address, index) => (
                  <Grid item xs={12} sm={6} md={6} key={index} sx={{ mt: 2 }}>
                    <Paper
                      elevation={3}
                      sx={{
                        padding: '1.5rem',
                        borderRadius: '10px',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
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
                      <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                        <Button
                          variant="text"
                          color="error"
                          onClick={() => handleDelete(index)}
                          sx={{ textTransform: 'none', fontWeight: 'bold' }}
                        >
                          Delete
                        </Button>
                        <Button
                          variant="outlined"
                          onClick={() => handleEdit(index)}
                          sx={{ textTransform: 'none', fontWeight: 'bold' }}
                        >
                          Edit
                        </Button>
                      </Box>
                    </Paper>
                  </Grid>
                ))}

                {/* Add New Address Button */}
                {addresses.length === 1 && (
                  <Grid item xs={12} sm={6} md={6} sx={{ mt: 2 }}>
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
                )}
              </>
            ) : (
              <Box
                sx={{
                  width: 600,
                  padding: 2,
                }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Email" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Full Name" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Phone Number" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Address Line 1" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Address Line 2" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="City" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="State" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="District" />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Postal Code" />
                  </Grid>
                </Grid>
                <Box display="flex" justifyContent="flex-end" mt={3}>
                  <Button
                    sx={{
                      backgroundColor: '#1A447B',
                      color: 'white',
                      px: 2,
                      '&:hover': {
                        backgroundColor: '#336699',
                      },
                    }}
                    onClick={handleAddNewAddress}
                  >
                    Add this Address
                  </Button>
                </Box>
              </Box>
            )}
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
            <Box display="flex" justifyContent="space-between" sx={{ mt: 2 }}>
              <Typography variant="body1">{summary.makerKit}</Typography>
              <Typography variant="body2">{summary.subtotal}</Typography>
            </Box>
            <Divider sx={{ marginBottom: '1rem', mt: 2 }} />
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body1">Sub total</Typography>
              <Typography variant="body2">{summary.subtotal}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" sx={{ mt: 2 }}>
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

      <AddAddressModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        handleAddNewAddress={handleAddNewAddress}
      />
    </>
  );
};

export default CheckoutPage;
