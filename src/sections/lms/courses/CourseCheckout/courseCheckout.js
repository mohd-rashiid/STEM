import * as Yup from 'yup';
import { useParams } from 'react-router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import React, { useMemo, useState, useEffect } from 'react';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import { LoadingButton } from '@mui/lab';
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
  Autocomplete,
} from '@mui/material';

import Paytm from 'src/assets/other/Paytm.svg';
import Upilogo from 'src/assets/other/UPI_logo.svg';
import Googlepay from 'src/assets/other/Googlepay.svg';
import MasterCard from 'src/assets/other/Mastercard.svg';
import RazorPayLogo from 'src/assets/other/Razorpay.svg';
import CardVisaLogo from 'src/assets/other/CardVisa.svg';
import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import {
  getAllbillingAddress,
  createBillingAddress,
  deleteBlillingAddress,
  getPublicCourseDetails,
} from 'src/server/api/courses';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

import AddAddressModal from './AddAddressModal';

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const param = useParams();

  const {
    loading,
    countryList,
    stateList,
    districtList,
    billingAddresses,
    studentProfile,
    courseDetails,
  } = useSelector((state) => ({
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
    billingAddresses: state.Course.billingAddresses,
    studentProfile: state.auth.profile,
    courseDetails: state.Course.publicCourseDetails,
  }));

  console.log('courseDetails', courseDetails);
  const { price, offer_price, title } = courseDetails;
  const discountPrice = price - offer_price;
  useEffect(() => {
    const credentials = {
      courseId: param?.id,
      dispatch,
    };
    dispatch(getPublicCourseDetails(credentials));
  }, [dispatch, param?.id]);

  useEffect(() => {
    if (billingAddresses?.billingAddresses) {
      setAddresses(billingAddresses?.billingAddresses);
    }
  }, [billingAddresses?.billingAddresses]);

  const [addresses, setAddresses] = useState([]);
  const [addressForEdit, setAddressEdit] = useState({});
  const [isUpdate, setIsUpdate] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState('91');
  const [selectedCountry, setSelectedCountry] = useState({
    label: '',
    value: '',
  });
  const [searchValue, setSearchValue] = useState('');
  const [selectedState, setSelectedState] = useState({
    label: '',
    value: '',
  });
  const [searchValueState, setSearchValueSate] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState({
    label: '',
    value: '',
  });
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  useEffect(() => {
    dispatch(getAllbillingAddress({ dispatch }));
  }, [dispatch, isModalOpen]);

  const UAE_COUNTRY_ID = selectedCountry === '660f7c95ca0f7e05752a3820';

  const RegisterAcademySchema = Yup.object().shape({
    full_name: Yup.string(),
    email: Yup.string().email().required('Email is required'),
    address: Yup.string(),
    state: Yup.string(),
    district: Yup.string(),
    country: Yup.string(),
    pincode: Yup.string(),
  });

  const defaultValues = useMemo(
    () => ({
      full_name: '',
      phone: '',
      email: studentProfile?.email || '',
      password: '',
      partner_code: '',
      address: '',
      state: '',
      district: '',
      country: '',
    }),
    [studentProfile?.email]
  );

  const methods = useForm({
    resolver: yupResolver(RegisterAcademySchema),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    reset({
      ...defaultValues,
      email: studentProfile?.email,
    });
  }, [reset, defaultValues, studentProfile?.email]);

  const onSubmit = handleSubmit(async (data) => {
    const registerData = {
      ...data,
      phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
      country_code: selectedCode,
      country: selectedCountry?.value || null,
      state: selectedState?.value || null,
      district: selectedDistrict?.value || null,
    };
    const credentials = {
      state: registerData,
      dispatch,
    };
    dispatch(createBillingAddress(credentials));
    reset();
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
    setSearchValueSate(event.target.value);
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

  const handlePhoneInputChange = (value, inputName) => {
    const country_code = getCountryCallingCode(value);
    setSelectedCode(country_code);
  };

  const summary = {
    course: 'Mastering the Fundamentals of AI',
    makerKit: 'Maker Kit',
    subtotal: '₹5.79',
    discount: '₹5',
    total: '₹62.02',
  };

  const handleDelete = (Id) => {
    const credentials = {
      addressId: Id,
      dispatch,
    };
    dispatch(deleteBlillingAddress(credentials));
  };

  const handleEdit = (index) => {
    setIsModalOpen(true);
    const addressEdit = addresses[index];
    setAddressEdit(addressEdit);
    setIsUpdate(true);
  };

  const handleAddNewAddress = (newAddress) => {
    setAddresses([...addresses, newAddress]);
    setIsModalOpen(false);
  };

  const handleAddAddress = () => {
    setIsModalOpen(true);
    setAddressEdit({});
  };
  return (
    <>
      <Grid
        container
        spacing={4}
        sx={{ mt: 1, mb: 5, px: { xs: '1rem', sm: '2rem', md: '4rem', lg: '6rem' } }}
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
                  <AddIcon />
                  <Typography sx={{ fontWeight: 800, fontSize: '14px', color: '#1A447B' }}>
                    New address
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
            {addresses?.length > 0 ? (
              <>
                {addresses.map((address, index) => (
                  <Grid item xs={12} sm={6} md={6} key={index} sx={{ mt: 2 }}>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        paddingTop: '90%',
                      }}
                    >
                      <Paper
                        elevation={3}
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          padding: '1.5rem',
                          borderRadius: '10px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                        }}
                      >
                        <Box>
                          <Typography variant="subtitle1">{address?.full_name}</Typography>
                          <Typography color="gray" mt={2}>
                            +{address?.country_code} {address?.phone}
                          </Typography>
                          <Typography color="gray" mt={1.5}>
                            {address?.address}
                          </Typography>
                          <Typography color="gray">
                            {address?.state?.name},{address?.district?.name} -
                            {address?.pincode}
                          </Typography>
                          <Typography color="gray">{address?.email}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1, mt: 2, mb: 2 }}>
                          <Button
                            variant="text"
                            color="error"
                            onClick={() => handleDelete(address?._id)}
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
                    </Box>
                  </Grid>
                ))}

                {/* Add New Address Button */}
                {addresses.length === 1 && (
                  <Grid item xs={12} sm={6} md={6} sx={{ mt: 2 }}>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        paddingTop: '90%', // Matches address card height
                      }}
                    >
                      <Paper
                        elevation={3}
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          borderRadius: '10px',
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
                    </Box>
                  </Grid>
                )}
              </>
            ) : (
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
                      <RHFPhoneInput
                        name="phone"
                        label="Phone"
                        placeholder="Enter Phone"
                        required
                        setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <RHFTextField label="Address Line  " name="address" />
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
                          <Box
                            component="li"
                            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                            {...props}
                          >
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
                        autoHighlight
                        value={selectedState}
                        getOptionLabel={(option) => option.label}
                        onChange={handleAutocompleteChangeState}
                        renderOption={(props, option) => (
                          <Box
                            component="li"
                            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                            {...props}
                          >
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
                        // required
                        autoHighlight
                        value={selectedDistrict}
                        getOptionLabel={(option) => option.label}
                        onChange={handleAutocompleteChangeDistrict}
                        renderOption={(props, option) => (
                          <Box
                            component="li"
                            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                            {...props}
                          >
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
                  </Box>
                </Box>
              </FormProvider>
            )}
          </Grid>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ padding: '1.5rem', borderRadius: '10px' }}>
            <TextField label="Referral Code" fullWidth sx={{ marginBottom: '1.5rem' }} />
            <Typography variant="h6">Summary</Typography>

            <Box display="flex" justifyContent="space-between" sx={{ mt: 3 }}>
              <Typography variant="body1" color="gray">
                {title}
              </Typography>
              <Typography variant="body2"> ₹{price}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" sx={{ mt: 2 }}>
              <Typography variant="body1" color="gray">
                {summary.makerKit}
              </Typography>
              <Typography variant="body2">0</Typography>
            </Box>
            <Divider sx={{ marginBottom: '1rem', mt: 2 }} />
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body1" color="gray">
                Sub total
              </Typography>
              <Typography variant="body2"> ₹ {price}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" sx={{ mt: 2 }}>
              <Typography variant="body1" fontWeight={400} color="gray">
                Discount
              </Typography>
              <Typography variant="body2" sx={{ color: '#00A76F' }}>
                ₹ {discountPrice?.toFixed(2)}
              </Typography>
            </Box>
            <Box display="flex" justifyContent="space-between">
              <Typography variant="body1" fontWeight="bold" color="black" sx={{ mt: 2 }}>
                Total
              </Typography>
              <Typography variant="body2" fontWeight="bold">
                ₹ {offer_price}
              </Typography>
            </Box>
          </Paper>

          <Grid>
            <Stack>
              <Button
                variant="contained"
                sx={{
                  width: '100%',
                  marginTop: '2rem',
                  padding: '10px',
                  backgroundColor: '#001B71',
                  color: '#fff',
                }}
              >
                Pay {offer_price}
              </Button>
            </Stack>
            <Stack direction="row" spacing={3} mt={2} mb={1} justifyContent="center">
              <Box
                component="img"
                src={Googlepay}
                alt="Google Pay"
                sx={{ height: 20, width: 35, mt: '2px' }}
              />
              <Box component="img" src={Paytm} alt="Paytm" sx={{ height: 25, width: 40 }} />

              <Box component="img" src={CardVisaLogo} alt="Visa" sx={{ height: 25, width: 40 }} />
              <Box
                component="img"
                src={MasterCard}
                alt="MasterCard"
                sx={{ height: 20, width: 40 }}
              />

              <Box component="img" src={Upilogo} alt="UPI" sx={{ height: 25, width: 40 }} />
              <Box
                component="img"
                src={RazorPayLogo}
                alt="Razorpay"
                sx={{ height: 25, width: 40 }}
              />
            </Stack>
          </Grid>
        </Grid>
      </Grid>

      <AddAddressModal
        open={isModalOpen}
        isUpdate={isUpdate}
        email={studentProfile?.email}
        addressForEdit={addressForEdit}
        handleClose={() => setIsModalOpen(false)}
        handleAddNewAddress={handleAddNewAddress}
      />
    </>
  );
};

export default CheckoutPage;
