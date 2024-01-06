import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import { orange } from '@mui/material/colors';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Box, TextField, Autocomplete } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useResponsive } from 'src/hooks/use-responsive';

import { registerSchool } from 'src/server/api/school';
import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function SchoolRegistrationForm({ openDialog }) {
  const dispatch = useDispatch();
  const mdUp = useResponsive('up', 'md');
  const { enqueueSnackbar } = useSnackbar();

  const { error, loading, countryList, districtList, stateList } = useSelector((state) => ({
    error: state.partner.error,
    loading: state.partner.loading,
    countryList: state.country.country,
    labModelList: state.labModel.labModel,
    stateList: state.address.state,
    districtList: state.address.district,
  }));
  console.log(stateList);
  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [searchValue, setSearchValue] = useState('');
  // state
  const [selectedState, setSelectedState] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');

  // district
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  const RegisterSchoolSchema = Yup.object().shape({
    name: Yup.string().required('Title is required'),
    phone: Yup.string(),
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
    control,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const credentials = {
      state: {
        ...data,
        address: {
          ...data?.address,
          country: selectedCountry,
          state: selectedState,
          district: selectedDistrict,
        },
      },
      reset,
      enqueueSnackbar,
      openDialog,
    };
    dispatch(registerSchool(credentials));
  });

  const renderProfile = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            School Admin
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Please provide the contact information for your school administrator so that we can keep
            you updated with our latest information.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Phone</Typography>
              <RHFTextField name="phone" type="number" placeholder="Enter your phone number" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">
                Email <span className="color-danger">*</span>
              </Typography>
              <RHFTextField
                required
                name="email"
                type="email"
                placeholder="Enter your email address"
              />
            </Stack>

            {/* <Stack spacing={1.5}>
              <Typography variant="subtitle2">Content</Typography>
              <RHFEditor simple name="content" />
            </Stack> */}
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderSchoolDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            School Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            provide your school information in this section.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">
                School Name <span className="color-danger">*</span>
              </Typography>
              <RHFTextField required name="name" placeholder="Enter your full name" />
            </Stack>

            {/* <Stack spacing={1.5}>
              <Typography variant="subtitle2">Content</Typography>
              <RHFEditor simple name="content" />
            </Stack> */}
          </Stack>
        </Card>
      </Grid>
    </>
  );
  console.log('Selected Lab Model:', selectedCountry);
  console.log('search Lab Model:', searchValue);
  const optionCountry = [
    { label: 'All', value: '' },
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
    { label: 'All', value: '' },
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
    { label: 'All', value: '' },
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  const renderAddress = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            Address
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Please provide your school address details in the designated fields in order for us to
            gather information about you.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line 1</Typography>
              <RHFTextField
                name="address.address_line1"
                placeholder="Enter your address"
                type="textarea"
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line 2</Typography>
              <RHFTextField
                name="address.address_line2"
                type="textarea"
                placeholder="Enter your address"
              />
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Pincode</Typography>
              <RHFTextField
                required
                name="address.pincode"
                type="number"
                placeholder="Enter your pincode"
              />
            </Stack>
            <Stack>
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
                    label="Choose a Country"
                    onChange={handleTextFieldChange}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            </Stack>
            <Stack>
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
                    label="Choose a State"
                    onChange={handleTextFieldChangeState}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            </Stack>

            <Stack>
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
                    label="Choose a District"
                    onChange={handleTextFieldChangeDistrict}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderActions = (
    <>
      {mdUp && <Grid md={4} />}
      <Grid xs={12} md={8} sx={{ display: 'flex', alignItems: 'center' }}>
        <FormControlLabel
          control={<Switch defaultChecked />}
          label="Agree to terms and conditions"
          sx={{ flexGrow: 1, pl: 3 }}
        />

        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting || loading}
          sx={{ ml: 2, px: 10 }}
          color="success"
        >
          Submit
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3} sx={{ mb: 10 }}>
        {renderSchoolDetails}
        {renderAddress}

        {renderProfile}

        {renderActions}
      </Grid>
    </FormProvider>
  );
}

SchoolRegistrationForm.propTypes = {
  openDialog: PropTypes.func,
};
