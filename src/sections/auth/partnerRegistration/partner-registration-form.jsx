import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Checkbox, TextField, Autocomplete } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { getAllCountries } from 'src/server/api/country';
import { registerPartner } from 'src/server/api/partner';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField, RHFRadioGroup } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function PartnerRegistrationForm({ openDialog }) {
  const dispatch = useDispatch();
  const mdUp = useResponsive('up', 'md');
  const { enqueueSnackbar } = useSnackbar();

  const { loading, countryList, stateList, districtList } = useSelector((state) => ({
    error: state.partner.error,
    loading: state.partner.loading,
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
  }));

  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [searchValue, setSearchValue] = useState('');
  // state
  const [selectedState, setSelectedState] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');

  // district
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  const UAE_COUNTRY_ID = selectedCountry === '660f7c95ca0f7e05752a3820';

  const RegisterPartnerSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.string().required('Phone required'),
    // .min(10, 'Phone must be at least 10 characters')
    // .max(10, 'Phone must not exceed 10 characters'),
    email: Yup.string().email().required('Email is required'),
    qualification: Yup.string(),
    type: Yup.string(),
    country: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string().required('address is required'),
      address_line2: Yup.string(),
      pincode: Yup.number().required('Pincode is required'),
      state: Yup.string(),
      district: Yup.string(),
    }),
  });

  const defaultValues = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',
      qualification: '',
      type: 'affiliate',
      // country: {
      //   value: '',
      //   label: '',
      // },
      country: '',

      address: {
        address_line1: '',
        address_line2: '',
        pincode: '',
        state: '',
        district: '',
      },
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(RegisterPartnerSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const credentials = {
      state: {
        ...data,
        country: selectedCountry || null,
        address: {
          ...data?.address,
          state: selectedState || null,
          district: selectedDistrict || null,
        },
      },
      reset,
      enqueueSnackbar,
      openDialog,
    };
    dispatch(registerPartner(credentials));
  });

  const PARTNER_TYPE_OPTIONS = [
    { value: 'affiliate', label: 'Affiliate' },
    { value: 'franchise', label: 'Learning Center' },
    { value: 'country_head', label: 'Partner' },
  ];

  const optionCountry = [
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValue,
      dispatch,
      limit: 10,
    };
    // console.log('Credentials:', credentials);
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchValue]);

  const handleAutocompleteChange = (_, newValue) => {
    setSelectedCountry(newValue?.value || '');
  };
  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
  };

  // state
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueState,
      limit: 10,
      dispatch,
      countryId: selectedCountry,
    };
    // console.log('Credentials:', credentials);
    dispatch(getAllState(credentials));
  }, [dispatch, searchValueState, selectedCountry]);

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedState(newValue?.value || '');
  };
  const handleTextFieldChangeState = (event) => {
    setSearchValueSate(event.target.value);
  };
  const optionState = [
    ...((searchValueState && stateList?.states) || []).map((results) => ({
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
      stateId: selectedState,
    };
    // console.log('Credentials:', credentials);
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedState]);

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrict(newValue?.value || '');
  };
  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  const optionDistrict = [
    ...((searchValueDistrict && districtList?.districts) || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const [terms, setTerms] = useState(false);

  const renderProfile = (
    <>
      {/* {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            Profile
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            To become a partner,
            <br /> kindly fill out the provided form
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            provide profile information in this section.
          </Typography>
        </Grid>
      )} */}

      {/* <Grid xs={12} md={8} sx={{display:'flex',justifyContent:'center'}}> */}
      <Card sx={{ mb: 5 }}>
        {!mdUp && <CardHeader title="Details" />}

        <Stack spacing={3} sx={{ p: 3 }}>
          <Stack>
            <Typography variant="subtitle2" fontWeight="600">
              Profile
            </Typography>
          </Stack>
          <Stack spacing={1.5}>
            <RHFTextField required name="name" placeholder="Name" label="Name" />
          </Stack>
          <Stack spacing={1.5}>
            <RHFTextField
              required
              name="phone"
              type="number"
              placeholder="Phone"
              label="Phone"
              // onInput={(e) => {
              //   // Remove non-numeric characters
              //   const input = e.target.value.replace(/\D/g, '');

              //   // Limit to 10 digits
              //   const limitedInput = input.slice(0, 10);

              //   // Update the input field value
              //   e.target.value = limitedInput;
              // }}
            />
          </Stack>
          <Stack spacing={1.5}>
            <RHFTextField required name="email" type="email" placeholder="Email" label="Email" />
          </Stack>
          <Stack spacing={1.5}>
            <RHFTextField
              label="Qualifications"
              name="qualification"
              type="text"
              placeholder="Qualifications"
            />
          </Stack>
          <Stack spacing={1}>
            <Typography variant="subtitle2">Partner Type</Typography>
            <RHFRadioGroup
              row
              spacing={4}
              id="partner-type-id"
              name="type"
              options={PARTNER_TYPE_OPTIONS}
            />
          </Stack>

          <Stack>
            <Typography variant="subtitle2" fontWeight="600">
              Address
            </Typography>
          </Stack>
          <Stack spacing={1.5}>
            <RHFTextField
              name="address.address_line1"
              placeholder="Address Line 1"
              type="textarea"
              label="Address Line 1"
              required
            />
          </Stack>
          <Stack spacing={1.5}>
            <RHFTextField
              name="address.address_line2"
              type="textarea"
              placeholder="Address Line 2"
              label="Address Line 2"
            />
          </Stack>

          <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
            <RHFTextField
              label="Pincode"
              required
              name="address.pincode"
              type="number"
              placeholder="Pincode"
            />
            <Autocomplete
              id="country-select-demo"
              sx={{ width: '100%' }}
              options={optionCountry}
              autoHighlight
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
                  required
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
          </Stack>
          <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
            {selectedCountry && (
              <Autocomplete
                id="state-select-demo"
                sx={{ width: !UAE_COUNTRY_ID ? '50%' : '100%' }}
                options={optionState}
                autoHighlight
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
                    required
                    name="address.state"
                    onChange={handleTextFieldChangeState}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            )}
            {!UAE_COUNTRY_ID && selectedState && (
              <Autocomplete
                id="district-select-demo"
                sx={{ width: '50%' }}
                options={optionDistrict}
                autoHighlight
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
                    required={!UAE_COUNTRY_ID}
                    name="address.district"
                    onChange={handleTextFieldChangeDistrict}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            )}
          </Stack>

          {/* <Stack spacing={1.5}>
              <Typography variant="subtitle2">Content</Typography>
              <RHFEditor simple name="content" />
            </Stack> */}
          {mdUp && <Grid md={4} />}
          <Grid
            xs={12}
            md={8}
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Stack flexDirection="column" alignItems="center">
              <FormControlLabel
                control={
                  <Checkbox
                    defaultChecked
                    checked={terms}
                    onChange={(e) => setTerms(e.target.checked)}
                  />
                }
                label="Agree to terms and conditions"
                sx={{ flexGrow: 1, pl: 3 }}
              />
              <Typography variant="caption" display="flex" alignItems="center" sx={{ ml: -2 }}>
                <Typography color="red" pr={0.5}>
                  *
                </Typography>
                Required field
              </Typography>
            </Stack>
            <Grid>
              <LoadingButton
                type="submit"
                variant="contained"
                size="large"
                loading={isSubmitting || loading}
                sx={{
                  ml: mdUp ? 2 : 2,
                  px: mdUp ? 5 : 3,
                  mr: mdUp ? 2 : 5,
                  backgroundColor: '#F49935',
                  fontSize: mdUp ? '16px' : '12px',
                  color: 'white',
                }}
                disabled={!terms}
              >
                Register
              </LoadingButton>
            </Grid>
          </Grid>
        </Stack>
      </Card>
      {/* </Grid> */}
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {renderProfile}
    </FormProvider>
  );
}

PartnerRegistrationForm.propTypes = {
  openDialog: PropTypes.func,
};
