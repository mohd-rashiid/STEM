import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import React, { useMemo, useState, useEffect } from 'react';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import { LoadingButton } from '@mui/lab';
import { Box, Grid, Modal, Button, TextField, Typography, Autocomplete } from '@mui/material';

import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

const AddAddressModal = ({ open, handleClose, handleAddNewAddress }) => {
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
    name: Yup.string().required('Title is required'),
    email: Yup.string().email().required('Email is required'),
    address: Yup.string().required('Address is required'),
    state: Yup.string().required('State is required'),
    district: Yup.string().required('District is required'),
    country: Yup.string().required('Country is required'),
  });

  const defaultValues = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',
      partner_code: '',
      address: '',
      state: '',
      district: '',
      country: '',
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(RegisterAcademySchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const registerData = {
      ...data,
      phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
      country_code: selectedCode,
      country: selectedCountry?.value || null,
      state: selectedState?.value || null,
      district: selectedDistrict?.value || null,
    };

    console.log('registerData', registerData);
  });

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

  console.log('selectedcuntrly', selectedCountry?.value);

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

  // district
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

  const handlePhoneInputChange = (value, inputName) => {
    const country_code = getCountryCallingCode(value);
    setSelectedCode(country_code);
  };

  return (
    <Modal open={open} onClose={handleClose} aria-labelledby="add-address-modal">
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
          New Address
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
                <RHFTextField label="Email" name="email" type="text" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <RHFTextField label="Full Name" required name="name" type="text" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <RHFPhoneInput
                  name="phone"
                  label="Phone"
                  placeholder="Enter Phone"
                  required
                  setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
                />
              </Grid>
              <Grid item xs={12}>
                <RHFTextField label="Address Line  " required name="address" />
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
                      required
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
                  // sx={{ width: !UAE_COUNTRY_ID ? '50%' : '100%' }}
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
                  required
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
                Add this Address
              </LoadingButton>
              <Button onClick={handleClose} sx={{ ml: 1, border: '1px solid #919EAB' }}>
                cancel
              </Button>
            </Box>
          </Box>
        </FormProvider>
      </Box>
    </Modal>
  );
};

AddAddressModal.propTypes = {
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleAddNewAddress: PropTypes.func.isRequired,
};

export default AddAddressModal;
