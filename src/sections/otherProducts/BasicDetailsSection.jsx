import PropTypes from 'prop-types';
import React, { useEffect } from 'react';

import { Box, Grid, Stack, Button, Typography } from '@mui/material';

import { RHFEditor, RHFSwitch, RHFTextField } from 'src/components/hook-form';

BasicDetailsSection.propTypes = {
  isPaymentRequired: PropTypes.any,
  selectedCategory: PropTypes.any,
  setSelectedCategory: PropTypes.any,
  watch: PropTypes.any,
  setValue: PropTypes.any,
};

export default function BasicDetailsSection({
  isPaymentRequired,
  selectedCategory,
  setSelectedCategory,
  watch,
  setValue,
}) {
  const price = watch('price');
  const offerPrice = watch('offer_price');
  const percentage = watch('partner_commission_percentage');
  const percentageAmountValue = watch('partner_commission_amount');

  useEffect(() => {
    const percentageAmount = offerPrice
      ? (percentage / 100) * offerPrice
      : (percentage / 100) * price;
    setValue('partner_commission_amount', percentageAmount || 0);
  }, [offerPrice, percentage, price, setValue]);

  useEffect(() => {
    const commisionPercentage = offerPrice
      ? (percentageAmountValue / offerPrice) * 100
      : (percentageAmountValue / price) * 100;
    setValue('partner_commission_percentage', commisionPercentage || 0);
  }, [offerPrice, percentageAmountValue, price, setValue]);

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={2}>
        <Stack mb={3} width="50%">
          <RHFTextField name="title" type="text" label="Title" required />
        </Stack>
        <Stack mb={3} width="50%" direction="row" alignItems="center">
          <RHFSwitch name="is_show_title" color="success" sx={{ mr: 0 }} />
          <Typography variant="subtitle2">Show Title</Typography>
        </Stack>
      </Stack>

      <Stack mb={3}>
        <Typography variant="subtitle2" pb={1}>
          Description
        </Typography>
        <RHFEditor name="description" />
      </Stack>

      <Stack mb={3}>
        <Typography variant="subtitle2" pb={1}>
          Category
        </Typography>
        <Box display="flex" gap={4}>
          <Stack direction="row">
            <Button
              onClick={() => setSelectedCategory('PARTNER')}
              sx={{
                backgroundColor: selectedCategory === 'PARTNER' ? '#007867' : 'white',
                color: selectedCategory === 'PARTNER' ? 'white' : 'black',
                borderRadius: '8px 0 0 8px',
                border: selectedCategory === 'PARTNER' ? 'none' : '1px solid gray',
                width: '120px',
                '&:hover': {
                  backgroundColor: '#005d50',
                  color: 'white',
                },
              }}
            >
              Partner
            </Button>
            <Button
              onClick={() => setSelectedCategory('OTHER')}
              sx={{
                backgroundColor: selectedCategory === 'OTHER' ? '#007867' : 'white',
                color: selectedCategory === 'OTHER' ? 'white' : 'black',
                borderRadius: '0 8px 8px 0',
                border: selectedCategory === 'OTHER' ? 'none' : '1px solid gray',
                width: '120px',
                '&:hover': {
                  backgroundColor: '#005d50',
                  color: 'white',
                },
              }}
            >
              Other
            </Button>
          </Stack>
          <Stack direction="row" alignItems="center">
            <RHFSwitch name="is_payment_required" color="success" sx={{ mr: 0 }} />
            <Typography variant="subtitle2">Payment Required</Typography>
          </Stack>
        </Box>
      </Stack>

      {isPaymentRequired && (
        <Stack spacing={2}>
          <Grid container spacing={2}>
            {/* First row */}
            <Grid item md={4}>
              <RHFTextField name="base_price" type="number" label="Country Partner Base Price" />
            </Grid>
            <Grid item md={4}>
              <RHFTextField name="price" type="number" label="MRP for User" />
            </Grid>
            <Grid item md={4}>
              <RHFTextField name="offer_price" type="number" label="Offer Price for User" />
            </Grid>

            {/* Second row */}
            {/* <Grid item md={4}>
              <RHFTextField
                name="partner_commission_percentage"
                type="number"
                label="Partner Commission Percentage"
              />
            </Grid>
            <Grid item md={4}>
              <RHFTextField
                name="partner_commission_amount"
                type="number"
                label="Partner Commission Amount"
              />
            </Grid> */}
          </Grid>
        </Stack>
      )}
    </Box>
  );
}
