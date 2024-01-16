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
PartnerSchoolSingleViewDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setPartnerSchoolId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function PartnerSchoolSingleViewDialog({
  open,
  setOpen,
  isUpdate,
  setPartnerSchoolId,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setPartnerSchoolId({});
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
    <Stack spacing={1} sx={{ p: 1 }}>
      <Typography sx={{ fontSize: '12px', fontWeight: '400', color: '#00A76F' }}>
        Partnered School Details
      </Typography>

      <Typography sx={{ fontSize: '16px', fontWeight: '600' }}>{isUpdate?.name}</Typography>

      <Typography sx={{ fontSize: '12px', fontWeight: '400', color: '#919EAB' }}>
        {isUpdate?.partner_code}
      </Typography>

      <Stack sx={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: '5px' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#637381' }}>
          Phone
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>{isUpdate?.phone}</Typography>
      </Stack>
      <Stack sx={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: '5px' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: '400', color: '#637381' }}>
          Email
        </Typography>
        <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>{isUpdate?.email}</Typography>
      </Stack>
      <Stack sx={{ marginBottom: '1rem' }}>
        <Typography
          sx={{ fontSize: '14px', fontWeight: '400', color: '#637381', marginBottom: '1rem' }}
        >
          School Address :
        </Typography>
        <div style={{ marginLeft: '5px' }}>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.address_line1}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.address_line2}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.country}, {isUpdate?.address?.pincode}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {' '}
            {isUpdate?.address?.district}, {isUpdate?.address?.state}
          </Typography>
          <Typography sx={{ fontSize: '14px', fontWeight: '400' }}>
            {isUpdate?.address?.country}
          </Typography>
        </div>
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
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{ position: 'absolute', top: 14, left: '18rem' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '350px' }}>
          <FormProvider>{renderSaleDetails}</FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
