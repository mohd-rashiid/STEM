import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Box, Checkbox, TextField, Autocomplete } from '@mui/material';

import { useResponsive } from 'src/hooks/use-responsive';

import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { registerSchool, CheckPartnerCode } from 'src/server/api/school';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function SchoolRegistrationForm({ openDialog }) {
  const dispatch = useDispatch();
  const mdUp = useResponsive('up', 'md');
  const { enqueueSnackbar } = useSnackbar();
  const location = useLocation();
  const partnerCode = location?.search?.split('?ref_id=')[1];
  // console.log(location);
  // console.log(partnerCode);
  const { loading, countryList, districtList, stateList, partnerCodesCheck } = useSelector(
    (state) => ({
      loading: state.school.loading,
      countryList: state.country.country,
      labModelList: state.labModel.labModel,
      stateList: state.address.state,
      districtList: state.address.district,
      partnerCodesCheck: state.school.checkPartnerCodes,
    })
  );
  // console.log(partnerCodesCheck);

  const [partnerCodeCheck, setPartnerCodeCheck] = useState('');
  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [searchValue, setSearchValue] = useState('');
  // state
  const [selectedState, setSelectedState] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');

  // district
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');
  const [terms, setTerms] = useState(false);

  const UAE_COUNTRY_ID = selectedCountry === '660f7c95ca0f7e05752a3820';

  const RegisterSchoolSchema = Yup.object().shape({
    name: Yup.string().required('Title is required'),
    phone: Yup.string().required('Phone is required'),
    // .min(10, 'Phone must be at least 10 characters')
    // .max(10, 'Phone must not exceed 10 characters'),
    partner_code: Yup.string(),
    email: Yup.string().email().required('Email is required'),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
      pincode: Yup.number(),
      state: Yup.string(),
      district: Yup.string(),
      country: Yup.string(),
    }),
  });

  const defaultValues = useMemo(
    () => ({
      name: '',
      partner_code: '',
      phone: '',
      email: '',
      address: {
        address_line1: '',
        address_line2: '',
        pincode: '',
        state: '',
        district: '',
        country: '',
      },
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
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
        partner_code: partnerCode || partnerCodeCheck,
        address: {
          ...data?.address,
          country: selectedCountry,
          state: selectedState,
          district: selectedDistrict || null,
        },
      },
      reset,
      enqueueSnackbar,
      openDialog,
    };
    dispatch(registerSchool(credentials));
  });
  const handlePartnerCodeChange = (event) => {
    const { value } = event.target;
    console.log('Partner Code Value:', value);
    setPartnerCodeCheck(value); // Update the partner code state
  };

  useEffect(() => {
    if (partnerCode) {
      setPartnerCodeCheck(partnerCode);
    }
  }, [partnerCode]);

  useEffect(() => {
    // Check if partnerCodeCheck state exists and is not undefined
    if (partnerCodeCheck) {
      // Dispatch the action to check the partner code
      dispatch(CheckPartnerCode({ state: { partner_code: partnerCodeCheck } }));
    }
  }, [dispatch, partnerCodeCheck]);

  console.log('Selected Lab Model:', selectedCountry);
  console.log('search Lab Model:', searchValue);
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
    console.log('Credentials:', credentials);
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
    console.log('Credentials:', credentials);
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
    console.log('Credentials:', credentials);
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

  const renderSchoolDetails = (
    <Card sx={{ mb: 5 }}>
      {!mdUp && <CardHeader title="Details" />}

      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack>
          <Typography variant="subtitle2" fontWeight="600">
            School Details
          </Typography>
        </Stack>
        <Stack spacing={1.5}>
          <RHFTextField required name="name" placeholder="School Name" label="School Name" />
        </Stack>
        <Stack>
          <RHFTextField
            name="partner_code"
            placeholder="Partner Code"
            label="Partner Code"
            onChange={handlePartnerCodeChange}
            value={partnerCodeCheck}
            // onChange={(e) => {
            //   setPartnerCode(e.target.value);
            //   dispatch(checkProductName(e.target.value));
            // }}
          />
          {partnerCodeCheck && (
            <>
              {partnerCodesCheck?.is_verify === false && (
                <Typography sx={{ color: 'error.main', fontSize: '10px', fontWeight: '600' }}>
                  Not Valid{' '}
                </Typography>
              )}
              {partnerCodesCheck?.is_verify === true && (
                <Typography
                  sx={{
                    color: 'success.main',
                    fontSize: '10px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  Verified <CheckCircleIcon sx={{ fontSize: '14px', marginLeft: '4px' }} />
                </Typography>
              )}
            </>
          )}
        </Stack>
        <Stack>
          <Typography variant="subtitle2" fontWeight="600">
            School Address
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
            required
            name="address.pincode"
            type="number"
            placeholder="Pincode"
            label="Pincode"
          />
          <Autocomplete
            id="country-select-demo"
            sx={{ width: '100%' }}
            options={optionCountry}
            autoHighlight
            getOptionLabel={(option) => option.label}
            // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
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
              id="country-select-demo"
              sx={{ width: '100%' }}
              options={optionState}
              autoHighlight
              getOptionLabel={(option) => option.label}
              // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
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
              id="country-select-demo"
              sx={{ width: '100%' }}
              options={optionDistrict}
              autoHighlight
              getOptionLabel={(option) => option.label}
              // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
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
        <Stack>
          <Typography variant="subtitle2" fontWeight="600">
            School Admin
          </Typography>
        </Stack>
        <Stack spacing={1.5}>
          {/* <RHFTextField name="phone" type="number" placeholder="Phone" /> */}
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
        {/* <Grid
          xs={12}
          md={8}
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <FormControlLabel
            control={<Checkbox defaultChecked />}
            label="Agree to terms and conditions"
            sx={{ flexGrow: 1, pl: 3 }}
          />

          <LoadingButton
            type="submit"
            variant="contained"
            size="large"
            loading={isSubmitting || loading}
            sx={{ ml: 2, px: 5, backgroundColor: '#F49935' }}
          // color="success"
          >
            Submit Form
          </LoadingButton>
        </Grid> */}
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
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {renderSchoolDetails}
    </FormProvider>
  );
}

SchoolRegistrationForm.propTypes = {
  openDialog: PropTypes.func,
};
