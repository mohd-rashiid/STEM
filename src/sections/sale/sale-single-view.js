import * as Yup from 'yup';
import { parseInt } from 'lodash';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import MenuItem from '@mui/material/MenuItem';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Dialog,
  Select,
  TextField,
  InputLabel,
  DialogTitle,
  FormControl,
  Autocomplete,
  DialogContent,
  Grid,
  Typography,
} from '@mui/material';
import Label from 'src/components/label';

// components
import { getAllCountries } from 'src/server/api/country';
import { clearEnquiryError } from 'src/server/store/enquiry';
import { getAllPartnerType } from 'src/server/api/partnerType';
import {
  createPartnerCommission,
  updatePartnerCommissionDetails,
} from 'src/server/api/partnerCommission';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import product from 'src/assets/Dashboard/product.png';
SaleSingleViewDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setSaleId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function SaleSingleViewDialog({ open, setOpen, isUpdate, setSaleId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setSaleId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { loading, countryList, partnerTypesList } = useSelector((state) => ({
    loading: state.country.loading,
    countryList: state.country.country,
    error: state.country.error,
    stateList: state.address.state,
    partnerTypesList: state.partnerType.partnerType.response,
  }));
  console.log(partnerTypesList);

  const renderSaleDetails = (
    <Stack spacing={3} sx={{ p: 3 }}>
      <Stack
        sx={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px dotted #ccc',
          paddingBottom: '1.5rem',
        }}
      >
        <Stack sx={{ display: 'flex', flexDirection: 'row' }}>
          <Grid item>
            <img src={product} alt="product" />
          </Grid>
          <Grid item sx={{ display: 'flex', flexDirection: 'column', marginLeft: '1rem' }}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>name</Typography>
            <Typography sx={{ color: '#919EAB', fontSize: '14px', fontWeight: '400' }}>
              product
            </Typography>
          </Grid>
        </Stack>
        <Stack sx={{ flexDirection: 'row' }}>
          <Grid item sx={{ mx: '5rem' }}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>x1</Typography>
          </Grid>
          <Grid item sx={{}}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>$578</Typography>
          </Grid>
        </Stack>
      </Stack>
      <Stack
        sx={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px dotted #ccc',
          paddingBottom: '1.5rem',
        }}
      >
        <Stack sx={{ display: 'flex', flexDirection: 'row' }}>
          <Grid item>
            <img src={product} alt="product" />
          </Grid>
          <Grid item sx={{ display: 'flex', flexDirection: 'column', marginLeft: '1rem' }}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>name</Typography>
            <Typography sx={{ color: '#919EAB', fontSize: '14px', fontWeight: '400' }}>
              product
            </Typography>
          </Grid>
        </Stack>
        <Stack sx={{ flexDirection: 'row' }}>
          <Grid item sx={{ mx: '5rem' }}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>x1</Typography>
          </Grid>
          <Grid item sx={{}}>
            <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>₹578</Typography>
          </Grid>
        </Stack>
      </Stack>
      {/* total */}
      <Stack sx={{ justifyContent: 'space-between' }}>
        <Stack sx={{ flexDirection: 'column', marginLeft: 'auto' }}>
          <Grid
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '8px',
            }}
          >
            <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#919EAB' }}>
                SubTotal
              </Typography>
            </Grid>
            <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
              {' '}
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: 'black' }}>
                ₹5622
              </Typography>
            </Grid>
          </Grid>

          <Grid
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '8px',
            }}
          >
            <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#919EAB' }}>
                Offer Price
              </Typography>
            </Grid>
            <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
              {' '}
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#22C55E' }}>
                ₹68
              </Typography>
            </Grid>
          </Grid>

          <Grid
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '8px',
            }}
          >
            <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#919EAB' }}>
                Taxes
              </Typography>
            </Grid>
            <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
              {' '}
              <Typography sx={{ fontSize: '14px', fontWeight: '400', color: 'black' }}>
                ₹68468
              </Typography>
            </Grid>
          </Grid>

          <Grid
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Grid sx={{ minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
              <Typography sx={{ fontSize: '16px', fontWeight: '600', color: 'black' }}>
                Total
              </Typography>
            </Grid>
            <Grid sx={{ minWidth: '150px', display: 'flex', justifyContent: 'flex-end' }}>
              {' '}
              <Typography sx={{ fontSize: '16px', fontWeight: '600', color: 'black' }}>
                ₹6658
              </Typography>
            </Grid>
          </Grid>
        </Stack>
      </Stack>
    </Stack>
  );
  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          Sale Items Details
          <Label
            variant="soft"
            color={
              (isUpdate?.status === 'approved' && 'success') ||
              (isUpdate?.status === 'processing' && 'warning') ||
              (isUpdate?.status === 'overdue' && 'rejected') ||
              'default'
            }
            sx={{ marginLeft: 2 }}
          >
            {isUpdate?.status}
          </Label>
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{ position: 'absolute', top: 14, left: '31rem' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '550px' }}>
          <FormProvider>{renderSaleDetails}</FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
