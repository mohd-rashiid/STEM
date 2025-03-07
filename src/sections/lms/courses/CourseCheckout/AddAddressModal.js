import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import React, { useMemo, useState, useEffect } from 'react';

import { LoadingButton } from '@mui/lab';
import { Box, Modal, Button, Typography } from '@mui/material';

import { createBillingAddress, updateBillingAddress } from 'src/server/api/courses';

import FormProvider from 'src/components/hook-form';

import AddressForm from './AddressForm';
// eslint-disable-next-line import/no-cycle
import { RegisterAcademySchema } from './courseCheckout';

const AddAddressModal = ({ open, handleClose, addressForEdit, email }) => {
  const dispatch = useDispatch();

  const { addressLoading } = useSelector((state) => ({
    addressLoading: state.Course.addressLoading,
  }));

  const [countryCode, setCountryCode] = useState('91');

  const defaultValues = useMemo(
    () => ({
      full_name: addressForEdit?.full_name || '',
      phone: addressForEdit?.phone || '',
      email,
      partner_code: addressForEdit?.partner_code || '',
      address: addressForEdit?.address || '',
      state: {
        label: addressForEdit?.state?.name || '',
        value: addressForEdit?.state?._id || '',
      },
      district: {
        label: addressForEdit?.district?.name || '',
        value: addressForEdit?.district?._id || '',
      },
      country: {
        label: addressForEdit?.country?.name || '',
        value: addressForEdit?.country?._id || '',
      },
      pincode: addressForEdit?.pincode || '',
    }),
    [addressForEdit, email]
  );

  const methods = useForm({
    resolver: yupResolver(RegisterAcademySchema(null)),
    defaultValues,
  });

  const {
    handleSubmit,
    control,
    watch,
    formState: { isSubmitting },
    reset,
  } = methods;

  const handleModalClose = () => {
    handleClose();
  };

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);

    const registerData = {
      ...data,
      phone: String(data.phone),
      country_code: countryCode,
      state: data?.state?.value || null,
      country: data?.country?.value || null,
      district: data?.district?.value || null,
    };
    console.log('registerData modal', registerData);

    const credentials = {
      state: registerData,
      dispatch,
      handleModalClose,
    };
    const credentialsUpdate = {
      state: registerData,
      addressId: addressForEdit?._id,
      dispatch,
      handleModalClose,
    };
    if (addressForEdit?._id) {
      dispatch(updateBillingAddress(credentialsUpdate));
    } else {
      console.log(credentials);

      dispatch(createBillingAddress(credentials));
    }
  });

  useEffect(() => {
    reset(defaultValues);
  }, [addressForEdit, email, reset, defaultValues]);

  return (
    <Modal open={open} onClose={handleModalClose} aria-labelledby="add-address-modal">
      <Box
        sx={{
          width: 630,
          padding: 2,
          margin: 'auto',
          mt: '6%',
          bgcolor: 'background.paper',
          borderRadius: 2,
          boxShadow: 24,
        }}
      >
        <Typography variant="h6" ml={2} mb={1}>
          {addressForEdit?._id ? 'Edit Address' : 'New Address'}
        </Typography>
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Box
            sx={{
              width: 600,
              padding: 2,
            }}
          >
            <AddressForm
              control={control}
              watch={watch}
              countryCode={countryCode}
              setCountryCode={setCountryCode}
            />
            <Box display="flex" justifyContent="flex-end" mt={3}>
              <LoadingButton
                type="submit"
                variant="contained"
                loading={isSubmitting || addressLoading}
                sx={{
                  backgroundColor: '#1A447B',
                  color: 'white',
                  '&:hover': { backgroundColor: '#1A447B', color: 'white' },
                }}
              >
                {addressForEdit?._id ? 'Update Address' : 'Add this Address'}
              </LoadingButton>
              <Button onClick={handleModalClose} sx={{ ml: 1, border: '1px solid #919EAB' }}>
                Cancel
              </Button>
            </Box>
          </Box>
        </FormProvider>
      </Box>
    </Modal>
  );
};

AddAddressModal.propTypes = {
  open: PropTypes.any,
  handleClose: PropTypes.any,
  addressForEdit: PropTypes.any,
  email: PropTypes.any,
};

export default AddAddressModal;
