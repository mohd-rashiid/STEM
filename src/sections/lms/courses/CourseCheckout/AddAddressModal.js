import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import React, { useMemo, useState, useEffect } from 'react';
// import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import { LoadingButton } from '@mui/lab';
import { Box, Grid, Modal, Button, TextField, Typography, Autocomplete } from '@mui/material';

import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { createBillingAddress, updateBillingAddress } from 'src/server/api/courses';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
// import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';
import RHFPhoneField from 'src/components/hook-form/phone-input-custom-new';

const AddAddressModal = ({ open, handleClose, addressForEdit, email, isUpdate }) => {
  const dispatch = useDispatch();

  const { loading, countryList, stateList, districtList } = useSelector((state) => ({
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
  }));

  const [selectedCode, setSelectedCode] = useState('91');
  const [selectedCountry, setSelectedCountry] = useState({ label: '', value: '' });
  const [searchValue, setSearchValue] = useState('');
  const [selectedState, setSelectedState] = useState({ label: '', value: '' });
  const [searchValueState, setSearchValueState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState({ label: '', value: '' });
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  const UAE_COUNTRY_ID = selectedCountry.value === '660f7c95ca0f7e05752a3820';

  const RegisterAcademySchema = Yup.object().shape({
    full_name: Yup.string().required('Title is required'),
    email: Yup.string().email().required('Email is required'),
    address: Yup.string(),
    state: Yup.string(),
    district: Yup.string(),
    country: Yup.string(),
    pincode: Yup.string(),
  });

  const defaultValues = useMemo(
    () => ({
      full_name: addressForEdit?._id ? addressForEdit?.full_name : '',
      phone: addressForEdit?._id ? addressForEdit?.phone : '',
      email: email || '',
      partner_code: addressForEdit?._id ? addressForEdit?.partner_code : '',
      address: addressForEdit?._id ? addressForEdit?.address : '',
      state: addressForEdit?._id ? addressForEdit?.state?.name : '',
      district: addressForEdit?._id ? addressForEdit?.district?.name : '',
      country: addressForEdit?._id ? addressForEdit?.country?.name : '',
      pincode: addressForEdit?._id ? addressForEdit?.pincode : '',
    }),
    [addressForEdit, email]
  );

  const methods = useForm({
    resolver: yupResolver(RegisterAcademySchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = methods;

  useEffect(() => {
    if (isUpdate && addressForEdit?._id) {
      reset(defaultValues);
      setSelectedCountry({
        label: addressForEdit?.country?.name || '',
        value: addressForEdit?.country?._id || '',
      });
      setSelectedState({
        label: addressForEdit?.state?.name || '',
        value: addressForEdit?.state?._id || '',
      });
      setSelectedDistrict({
        label: addressForEdit?.district?.name || '',
        value: addressForEdit?.district?._id || '',
      });
      setSelectedCode(addressForEdit?.country_code || '91');
    }
  }, [addressForEdit, isUpdate, reset, defaultValues]);

  const handleModalClose = () => {
    // Reset all fields except email
    reset({
      email: email || '',
    });
    setSelectedCountry({ label: '', value: '' });
    setSelectedState({ label: '', value: '' });
    setSelectedDistrict({ label: '', value: '' });
    setSelectedCode('91');
    handleClose();
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValue,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchValue]);

  const optionCountry = [
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (_, newValue) => {
    setSelectedCountry({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };

  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueState,
      limit: 10,
      dispatch,
      countryId: selectedCountry?.value,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, searchValueState, selectedCountry?.value]);

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedState({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };

  const handleTextFieldChangeState = (event) => {
    setSearchValueState(event.target.value);
  };

  const optionState = [
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueDistrict,
      limit: 10,
      dispatch,
      stateId: selectedState?.value,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedState?.value]);

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrict({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };

  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  const optionDistrict = [
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  // const handlePhoneInputChange = (value, inputName) => {
  //   const country_code = getCountryCallingCode(value);
  //   setSelectedCode(country_code);
  // };

  const onSubmit = handleSubmit(async (data) => {
    const registerData = {
      ...data,
      phone: data?.phone,
      country_code: selectedCode,
      country: selectedCountry?.value || null,
      state: selectedState?.value || null,
      district: selectedDistrict?.value || null,
    };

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
      dispatch(createBillingAddress(credentials));
    }
  });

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
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <RHFTextField label="Email" name="email" type="text" disabled />
              </Grid>
              <Grid item xs={12} sm={6}>
                <RHFTextField label="Full Name" required name="full_name" type="text" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <RHFPhoneField
                  name="phone"
                  label="Phone"
                  // required={input?.is_required}
                  countryCode={selectedCode}
                  setCountryCode={setSelectedCode}
                />

                {/* <RHFPhoneInput
                  name="phone"
                  label="Phone"
                  placeholder="Enter Phone"
                  required
                  value={addressForEdit?._id ? addressForEdit?.phone : ''}
                  setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
                /> */}
              </Grid>
              <Grid item xs={12}>
                <RHFTextField label="Address Line" required name="address" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  id="country-select-demo"
                  sx={{ width: '100%' }}
                  options={optionCountry}
                  autoHighlight
                  value={selectedCountry}
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChange}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Country"
                      name="country"
                      value={selectedCountry}
                      onChange={handleTextFieldChange}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password', // disable autocomplete and autofill
                      }}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  id="state-select-demo"
                  options={optionState}
                  required
                  autoHighlight
                  value={selectedState}
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChangeState}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="State/Emirates/Province"
                      required={selectedCountry?.value && !UAE_COUNTRY_ID}
                      name="address.state"
                      onChange={handleTextFieldChangeState}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password', // disable autocomplete and autofill
                      }}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Autocomplete
                  id="district-select-demo"
                  options={optionDistrict}
                  autoHighlight
                  value={selectedDistrict}
                  getOptionLabel={(option) => option.label}
                  onChange={handleAutocompleteChangeDistrict}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="District"
                      required={selectedCountry?.value && !UAE_COUNTRY_ID}
                      name="address.district"
                      onChange={handleTextFieldChangeDistrict}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password', // disable autocomplete and autofill
                      }}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <RHFTextField label="Pin code" name="pincode" />
              </Grid>
            </Grid>
            <Box display="flex" justifyContent="flex-end" mt={3}>
              <LoadingButton
                type="submit"
                variant="contained"
                loading={isSubmitting || loading}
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
  handleAddNewAddress: PropTypes.any,
  addressForEdit: PropTypes.any,
  email: PropTypes.any,
  isUpdate: PropTypes.any,
};

export default AddAddressModal;
