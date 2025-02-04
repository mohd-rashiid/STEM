import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Button, TextField, IconButton, Autocomplete, InputAdornment } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { registerAcademyV2 } from 'src/server/api/auth';
import { getAllCountries } from 'src/server/api/country';
import { CheckPartnerCode } from 'src/server/api/school';
import { getAllGradesPublic } from 'src/server/api/student';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import Iconify from 'src/components/iconify';
import FormProvider, {  RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

import { useDevice } from 'src/sections/landingPage/hooks/useResponsive';

export default function AcademyRegistrationForm({ email, isNewUser }) {
  const dispatch = useDispatch();
  // const mdUp = useResponsive('up', 'md');
  // const { enqueueSnackbar } = useSnackbar();
  const location = useLocation();
  const { isMobile } = useDevice();
  const router = useRouter();

  const password = useBoolean();

  const partnerCode = location?.search?.split('?ref_id=')[1];

  const { loading, countryList, stateList, grades, districtList } = useSelector((state) => ({
    countryList: state.country.country,
    stateList: state.address.state,
    districtList: state.address.district,
    grades: state.student.grades,

  }));

  const [selectedCode, setSelectedCode] = useState('91');

  const [partnerCodeCheck, setPartnerCodeCheck] = useState('');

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

  const [gradeSearchValue, setGradeSearchValue] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');

  const [activeTab, setActiveTab] = useState(1);

  // const [terms, setTerms] = useState(false);

  const UAE_COUNTRY_ID = selectedCountry === '660f7c95ca0f7e05752a3820';

  const RegisterAcademySchema = Yup.object().shape({
    name: Yup.string().required('Title is required'),
    grade: Yup.string(),
    // phone: Yup.required(),
    // .min(10, 'Phone must be at least 10 characters')
    // .max(10, 'Phone must not exceed 10 characters'),
    partner_code: Yup.string(),

    email: Yup.string().email().required('Email is required'),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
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
      grade: '',
      phone: '',
      email,
      password: '',
      address: {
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
    resolver: yupResolver(RegisterAcademySchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  console.log(errors);

  const otherCountry = watch('other_country');
  const otherState = watch('address.other_state');
  const otherDistrict = watch('address.other_district');

  const onSubmit = handleSubmit(async (data) => {
    console.log('submit fucmtions', data);

    const registerData = {
      ...data,
      phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
      country_code: selectedCode,
      address: {
        ...data?.address,
        country: selectedCountry?.value || null,
        state: selectedState?.value || null,
        district: selectedDistrict?.value || null,
        grade:selectedGrade?.value|| null ,
        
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
    dispatch(registerAcademyV2(credentials));
  });

  //   const handlePartnerCodeChange = (event) => {
  //     const { value } = event.target;
  //     setPartnerCodeCheck(value);
  //   };

  useEffect(() => {
    if (partnerCode) {
      setPartnerCodeCheck(partnerCode);
    }
  }, [partnerCode]);

  useEffect(() => {
    if (partnerCodeCheck) {
      dispatch(CheckPartnerCode({ state: { partner_code: partnerCodeCheck } }));
    }
  }, [dispatch, partnerCodeCheck]);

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
    ...((searchValueDistrict && districtList?.districts) || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  // const Grades = [
  //   {
  //     label: 'Grade 1',
  //     value: 'GRADE_1',
  //   },
  //   {
  //     label: 'Grade 2',
  //     value: 'GRADE_2',
  //   },
  //   {
  //     label: 'Grade 3',
  //     value: 'GRADE_3',
  //   },
  //   {
  //     label: 'Grade 4',
  //     value: 'GRADE_4',
  //   },
  //   {
  //     label: 'Grade 5',
  //     value: 'GRADE_5',
  //   },
  //   {
  //     label: 'Grade 6',
  //     value: 'GRADE_6',
  //   },
  //   {
  //     label: 'Grade 7',
  //     value: 'GRADE_7',
  //   },
  //   {
  //     label: 'Grade 8',
  //     value: 'GRADE_8',
  //   },
  //   {
  //     label: 'Grade 9',
  //     value: 'GRADE_9',
  //   },
  //   {
  //     label: 'Grade 10',
  //     value: 'GRADE_10',
  //   },
  //   {
  //     label: 'Grade 11',
  //     value: 'GRADE_11',
  //   },
  //   {
  //     label: 'Grade 12',
  //     value: 'GRADE_12',
  //   },
  //   {
  //     label: 'Graduate',
  //     value: 'GRADUATE',
  //   },
  // ];

    useEffect(() => {
      const credentials = {
        search: gradeSearchValue,
        dispatch,
      };
      dispatch(getAllGradesPublic(credentials));
    }, [dispatch, gradeSearchValue]);

    const optionGrades = [
      ...(grades?.grades || []).map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    ];
  
    const handleAutocompleteChangeGrade = (newValue) => {
      setSelectedGrade(newValue || '');
      methods.setValue('grade', newValue?.value || '');
    };
  
    const handleTextFieldChangeGrade = (event) => {
      setGradeSearchValue(event.target.value);
    };
  
  const renderProfile = (
    <Card sx={{ mb: 5, minWidth: isMobile ? 400 : 450 }}>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack>
          <Typography variant="subtitle1" fontWeight={900}>
            Add your details
          </Typography>
        </Stack>
        <Stack container>
          <RHFTextField required name="name" placeholder="School Name" label="School Name" />
        </Stack>
        <Stack spacing={2} direction="row" mt="30px" mb="24px">
        <Autocomplete
            id="grade-select"
            sx={{ width: '100%' }}
            options={optionGrades}
            autoHighlight
            getOptionLabel={(option) => option.label}
            onChange={(event, newValue) => handleAutocompleteChangeGrade(newValue)}
            renderOption={(props, option) => (
              <Box component="li" {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Grades"
                name="grade"

                onChange={handleTextFieldChangeGrade}
                error={!!errors.grade}
                helperText={errors.grade?.message}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack>

        <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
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
            {selectedCountry?.value && (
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
                    required={!otherState}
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
                    required={!UAE_COUNTRY_ID && !otherDistrict}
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
            {(selectedCountry?.label === 'Other' || selectedState?.label === 'Other') && (
              <RHFTextField
                label="Other State"
                required={!selectedState?.value}
                name="address.other_state"
                type="text"
                placeholder="Other State"
                sx={{ width: '50%' }}
              />
            )}
          </Stack>
        )}
        {selectedCountry?.label === 'Other' && (
          <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
            {selectedCountry?.label === 'Other' && (
              <RHFTextField
                label="Other Country"
                required={!selectedCountry?.value}
                name="address.other_country"
                type="text"
                placeholder="Other Country"
              />
            )}
            {(selectedCountry?.label === 'Other' || selectedState?.label === 'Other') && (
              <RHFTextField
                label="Other State"
                required={!selectedState?.value}
                name="address.other_state"
                type="text"
                placeholder="Other State"
              />
            )}
          </Stack>
        )}
        {!UAE_COUNTRY_ID &&
          (selectedCountry?.label === 'Other' ||
            selectedState?.label === 'Other' ||
            selectedDistrict?.label === 'Other') && (
            <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
              <RHFTextField
                label="Other District"
                required={!selectedDistrict?.value}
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
            backgroundColor: '#1A447B',
            color: 'white',
            '&:hover': { backgroundColor: '#1A447B', color: 'white' },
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
              backgroundColor: '#1A447B',
              color: 'white',
              '&:hover': { backgroundColor: '#1A447B', color: 'white' },
            }}
          >
            Complete Registration
          </LoadingButton>
          <Button sx={{ marginTop: 2 }} onClick={() => setActiveTab(1)}>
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

AcademyRegistrationForm.propTypes = {
  email: PropTypes.string.isRequired,
  isNewUser: PropTypes.bool.isRequired,
};
