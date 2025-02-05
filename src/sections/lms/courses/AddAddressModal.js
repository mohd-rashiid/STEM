import React from 'react';
import PropType from 'prop-types';

import { Box, Grid, Modal, Button, TextField, Typography } from '@mui/material';

const AddAddressModal = ({ open, handleClose, handleAddNewAddress }) => (
  <Modal open={open} onClose={handleClose} aria-labelledby="add-address-modal">
    <Box
      sx={{
        width: 600,
        padding: 3,
        margin: 'auto',
        mt: '6%',
        bgcolor: 'background.paper',
        borderRadius: 2,
        boxShadow: 24,
      }}
    >
      <Typography variant="h6" mb={2}>
        New Address
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField fullWidth label=" Email " />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label="Full Name" />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField fullWidth label=" Phone Number" />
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
        <Button onClick={handleClose} sx={{ mr: 2, ml: 2, border: 1 }}>
          Cancel
        </Button>
      </Box>
    </Box>
  </Modal>
);

export default AddAddressModal;

AddAddressModal.propTypes = {
  open: PropType.any,
  handleClose: PropType.any,
  handleAddNewAddress: PropType.any,
};
