import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Button, TextField, Autocomplete } from '@mui/material';

import { getAllCountries } from 'src/server/api/country';
import { registerPartner } from 'src/server/api/partner';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField, RHFRadioGroup } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function PartnerRegistrationForm({ openDialog }) {
  const dispatch = useDispatch();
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

  const [activeTab, setActiveTab] = useState(1);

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

  const renderProfile = (
    <Card sx={{ mb: 5, minWidth: 450 }}>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack>
          <Typography variant="subtitle1" fontWeight={900}>
            Add your details
          </Typography>
        </Stack>
        <Stack spacing={1.5}>
          <RHFTextField required name="name" placeholder="Name" label="Name" />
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
            label="Address"
            multiline
            rows={4}
            required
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
          <Typography variant="caption" display="flex" alignItems="center">
            <Typography color="red" pr={0.5}>
              *
            </Typography>
            Indicate Required fields
          </Typography>
        </Stack>
        <Button
          type="button"
          variant="contained"
          size="large"
          fullWidth
          sx={{
            backgroundColor: '#ED672B',
            color: 'white',
            '&:hover': { backgroundColor: '#ED672B', color: 'white' },
          }}
          onClick={() => setActiveTab(2)}
        >
          Continue
        </Button>
      </Stack>
    </Card>
  );

  const renderSecurity = (
    <Card sx={{ mb: 5, minWidth: 450 }}>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack>
          <Typography variant="subtitle1" fontWeight={900}>
            Finish your registration
          </Typography>
        </Stack>
        <RHFTextField label="Email" name="email" type="text" placeholder="Email" />
        <RHFTextField
          label="Password"
          name="password"
          type="text"
          required
          placeholder="Password"
        />
        <RHFTextField
          label="Confirm Password"
          name="confirm_password"
          type="text"
          required
          placeholder="Confirm Password"
        />
        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          loading={isSubmitting || loading}
          sx={{
            backgroundColor: '#ED672B',
            color: 'white',
            '&:hover': { backgroundColor: '#ED672B', color: 'white' },
          }}
        >
          Complete Registration
        </LoadingButton>
      </Stack>
    </Card>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {activeTab === 1 ? renderProfile : renderSecurity}
    </FormProvider>
  );
}

PartnerRegistrationForm.propTypes = {
  openDialog: PropTypes.func,
};
