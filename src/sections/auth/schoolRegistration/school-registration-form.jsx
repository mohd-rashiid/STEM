import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
// eslint-disable-next-line import/no-extraneous-dependencies
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
// import FormControlLabel from '@mui/material/FormControlLabel';
import DoneIcon from '@mui/icons-material/Done';
// import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import {
  Box,
  Alert,
  Button,
  TextField,
  IconButton,
  Autocomplete,
  InputAdornment,
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { registerSchoolV2, CheckPartnerCode } from 'src/server/api/school';

import Iconify from 'src/components/iconify';
// import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';

// ----------------------------------------------------------------------

export default function SchoolRegistrationForm({ openDialog, email, isNewUser }) {
  const dispatch = useDispatch();
  // const mdUp = useResponsive('up', 'md');
  // const { enqueueSnackbar } = useSnackbar();
  const location = useLocation();
  const { isMobile } = useDevice();
  const router = useRouter();

  const password = useBoolean();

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

  const [selectedCode, setSelectedCode] = useState('91');

  // country
  const [selectedCountry, setSelectedCountry] = useState({
    label: '',
    value: '',
  });
  const [searchValue, setSearchValue] = useState('');
  // state
  const [selectedState, setSelectedState] = useState({
    label: '',
    value: '',
  });
  const [searchValueState, setSearchValueSate] = useState('');

  // district
  const [selectedDistrict, setSelectedDistrict] = useState({
    label: '',
    value: '',
  });
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  const [activeTab, setActiveTab] = useState(1);

  // const [terms, setTerms] = useState(false);

  const UAE_COUNTRY_ID = selectedCountry === '660f7c95ca0f7e05752a3820';

  const RegisterSchoolSchema = Yup.object().shape({
    name: Yup.string().required('Title is required'),
    // phone: Yup.required(),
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
      other_country: Yup.string(),
      other_state: Yup.string(),
      other_district: Yup.string(),
    }),
  });

  const defaultValues = useMemo(
    () => ({
      name: '',
      partner_code: '',
      phone: '',
      email,
      password: '',
      address: {
        address_line1: '',
        pincode: '',
        state: '',
        district: '',
        country: '',
        other_country: '',
        other_state: '',
        other_district: '',
      },
    }),
    [email]
  );

  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors },
  } = methods;

  const otherCountry = watch('address.other_country');
  const partnerCodeValue = watch('partner_code');

  const isValidateCountry = selectedCountry?.value || otherCountry;

  const onSubmit = handleSubmit(async (data) => {
    const registerData = {
      ...data,
      phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
      country_code: selectedCode,
      address: {
        ...data?.address,
        country: selectedCountry?.label === 'Other' ? null : selectedCountry?.value || null,
        state: selectedCountry?.label === 'Other' ? null : selectedState?.value || null,
        district: selectedCountry?.label === 'Other' ? null : selectedDistrict?.value || null,
        other_country: selectedCountry?.value ? '' : data?.address?.other_country,
        other_state: selectedCountry?.value ? '' : data?.address?.other_state,
        other_district: selectedCountry?.value ? '' : data?.address?.other_district,
      },
    };

    if (isNewUser) {
      ['confirmNewPassword']?.forEach((key) => {
        delete registerData[key];
      });
    } else {
      ['password', 'confirmNewPassword']?.forEach((key) => {
        delete registerData[key];
      });
    }
    const credentials = {
      state: registerData,
      reset,
      dispatch,
      router,
    };
    // console.log('credentials', credentials);
    dispatch(registerSchoolV2(credentials));
  });

  // const handlePartnerCodeChange = (event) => {
  //   const { value } = event.target;
  //   setPartnerCodeCheck(value);
  // };

  useEffect(() => {
    if (partnerCode) {
      setValue('partner_code', partnerCode);
    }
  }, [partnerCode, setValue]);

  useEffect(() => {
    // Check if partnerCodeCheck state exists and is not undefined
    if (partnerCodeValue?.length >= 6) {
      // Dispatch the action to check the partner code
      dispatch(CheckPartnerCode({ state: { partner_code: partnerCodeValue } }));
    }
  }, [dispatch, partnerCodeValue]);

  const optionCountry = [
    { label: 'Other', value: '' },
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
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchValue]);

  const handleAutocompleteChange = (_, newValue) => {
    setSelectedCountry({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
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
    { label: 'Other', value: '' },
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
    { label: 'Other', value: '' },
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const renderProfile = (
    <Card sx={{ mb: 5, minWidth: isMobile ? 400 : 450 }}>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack>
          <Typography variant="subtitle1" fontWeight={900}>
            Add your details
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <RHFTextField
            required
            name="name"
            placeholder="School Name"
            label="School Name"
            sx={{ width: '65%' }}
          />
          <Box width="50%">
            <RHFTextField
              name="partner_code"
              placeholder="Partner Code"
              label="Partner Code"
              // onChange={handlePartnerCodeChange}
              // value={partnerCodeCheck}
              // sx={{ width: '35%' }}
            />
            {partnerCodeValue?.length >= 6 && (
              <>
                {partnerCodesCheck?.is_verify ? (
                  <Typography
                    variant="caption"
                    pl={1}
                    display="flex"
                    alignItems="start"
                    color="green"
                    gap={0.3}
                    pt={0.2}
                  >
                    <DoneIcon sx={{ fontSize: 15 }} />
                    Verified
                  </Typography>
                ) : (
                  <Typography
                    variant="caption"
                    pl={1}
                    display="flex"
                    alignItems="start"
                    color="red"
                    gap={0.3}
                    pt={0.2}
                  >
                    <ReportGmailerrorredIcon sx={{ fontSize: 15 }} />
                    Invalid Referral ID
                  </Typography>
                )}
              </>
            )}
          </Box>
        </Stack>
        {/* <Stack spacing={1}>
          <Typography variant="subtitle2">Partner Type</Typography>
          <RHFRadioGroup
            row
            spacing={4}
            id="partner-type-id"
            name="type"
            options={PARTNER_TYPE_OPTIONS}
          />
        </Stack> */}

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
                required={!otherCountry}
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
        {selectedCountry?.value && (
          <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
            <Autocomplete
              id="state-select-demo"
              sx={{ width: !UAE_COUNTRY_ID ? '50%' : '100%' }}
              options={optionState}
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
            {!UAE_COUNTRY_ID && selectedState?.value && (
              <Autocomplete
                id="district-select-demo"
                sx={{ width: '50%' }}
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
            )}
          </Stack>
        )}
        {selectedCountry?.label === 'Other' && (
          <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
            <RHFTextField
              label="Other Country"
              required={!selectedCountry?.value}
              name="address.other_country"
              type="text"
              placeholder="Other Country"
            />
            <RHFTextField
              label="Other State/Emirates/Province"
              name="address.other_state"
              type="text"
              placeholder="Other State/Emirates/Province"
            />
          </Stack>
        )}
        {!UAE_COUNTRY_ID && selectedCountry?.label === 'Other' && (
          <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
            <RHFTextField
              label="Other District"
              name="address.other_district"
              type="text"
              placeholder="Other District"
            />
          </Stack>
        )}
        <Typography variant="caption" display="flex" alignItems="center">
          <Typography color="red" pr={0.5}>
            *
          </Typography>
          Indicate Required fields
        </Typography>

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
          disabled={!isValidateCountry || (partnerCodeValue && !partnerCodesCheck?.is_verify)}
        >
          Continue
        </Button>
      </Stack>
    </Card>
  );

  const renderSecurity = (
    <Card sx={{ mb: 5, minWidth: isMobile ? 400 : 450 }}>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack>
          <Typography variant="subtitle1" fontWeight={900}>
            Finish your registration
          </Typography>
        </Stack>
        {Object.keys(errors).length > 0 && (
          <Alert severity="error" sx={{ mb: 3 }}>
            <Typography variant="caption">
              Fill following required felids before submitting
            </Typography>
            <Stack direction="row">
              {Object.keys(errors).map((fieldName) => (
                <Typography variant="caption" style={{ marginRight: 5 }} key={fieldName}>
                  {fieldName},
                </Typography>
              ))}
            </Stack>
          </Alert>
        )}
        <RHFTextField label="Email" name="email" type="text" placeholder="Email" disabled />
        <RHFPhoneInput
          name="phone"
          label="Phone Number"
          placeholder="Enter Phone Number"
          required
          setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
        />
        {isNewUser && (
          <>
            <RHFTextField
              name="password"
              label="Password"
              required={isNewUser}
              type={password.value ? 'text' : 'password'}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={password.onToggle} edge="end">
                      <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              // helperText={
              //   <Stack component="span" direction="row" alignItems="center">
              //     <Iconify icon="eva:info-fill" width={16} sx={{ mr: 0.5 }} /> Password must be minimum
              //     6+
              //   </Stack>
              // }
            />
            <RHFTextField
              name="confirmNewPassword"
              type={password.value ? 'text' : 'password'}
              label="Confirm Password"
              required={isNewUser}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={password.onToggle} edge="end">
                      <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </>
        )}
        <Stack>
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
          <Button sx={{ mt: 2 }} onClick={() => setActiveTab(1)}>
            Back
          </Button>
          <Typography
            justifyContent="center"
            variant="caption"
            display="flex"
            gap={0.5}
            color="text.disabled"
            pt={1}
          >
            By registering, I agree to{' '}
            <Link to="/terms&condition">
              <Typography variant="caption" color="black" sx={{ textDecoration: 'underline' }}>
                Terms of service
              </Typography>
            </Link>
            and{' '}
            <Link to="/privacy&policy">
              <Typography variant="caption" color="black" sx={{ textDecoration: 'underline' }}>
                Privacy policy
              </Typography>
            </Link>
          </Typography>
        </Stack>
      </Stack>
    </Card>
  );

  const handlePhoneInputChange = (value, inputName) => {
    const country_code = getCountryCallingCode(value);
    setSelectedCode(country_code);
  };

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {activeTab === 1 ? renderProfile : renderSecurity}
    </FormProvider>
  );
}

SchoolRegistrationForm.propTypes = {
  openDialog: PropTypes.func,
  isNewUser: PropTypes.any,
  email: PropTypes.any,
};
