import * as yup from 'yup';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, FormProvider } from 'react-hook-form';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import { LoadingButton } from '@mui/lab';
import IconButton from '@mui/material/IconButton';
import { Box, Stack, TextField, Typography, Autocomplete, InputAdornment } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { getAllGradesPublic } from 'src/server/api/student';
import { quickRegisterAcademyV2 } from 'src/server/api/auth';

import Iconify from 'src/components/iconify';
import { RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

// Define the schema for form validation
const schema = yup.object().shape({
  name: yup.string().required('Full name is required'),
  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^\+?[0-9\s\-()]{7,15}$/, 'Invalid phone number format'),

  grade: yup.string().required('Grade is required'),
  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters'),
  confirmPassword: yup
    .string()
    .required('Confirm password is required')
    .oneOf([yup.ref('password'), null], 'Passwords must match'),
});

// Default values for the form
const defaultValues = {
  name: '',
  phone: '',
  grade: '',
  password: '',
  confirmPassword: '',
};

export default function QuickRegisterForm({ email, courseId, courseType, title }) {
  const { grades, loading } = useSelector((state) => ({
    grades: state.student.grades,
    loading: state.student.loading,
  }));

  const password = useBoolean();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const router = useRouter();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedCode, setSelectedCode] = useState('91');
  const [gradeSearchValue, setGradeSearchValue] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  useEffect(() => {
    const credentials = {
      search: gradeSearchValue,
      dispatch,
    };
    dispatch(getAllGradesPublic(credentials));
  }, [dispatch, gradeSearchValue]);

  const onSubmit = (data) => {
    const registerData = {
      ...data,
      country_code: selectedCode,
      phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
      grade: selectedGrade?.value,
      email,
    };
    const credentials = {
      state: registerData,
      reset,
      router,
      navigate,
      courseId,
      title,
      courseType,
      dispatch,
    };
    dispatch(quickRegisterAcademyV2(credentials));
  };

  const handlePhoneInputChange = (value) => {
    if (typeof value === 'string' && value.trim() !== '') {
      const parsedPhoneNumber = parsePhoneNumberFromString(value);
      if (parsedPhoneNumber?.country) {
        setSelectedCode(getCountryCallingCode(parsedPhoneNumber.country));
      }
    } else {
      console.warn('Invalid phone input:', value);
      setSelectedCode('91');
    }
  };

  const optionGrades = [
    ...(grades?.grades || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (newValue) => {
    setSelectedGrade(newValue || '');
    methods.setValue('grade', newValue?.value || '');
  };

  // const handleTextFieldChange = (event) => {
  //   setGradeSearchValue(event.target.value);
  // };

  return (
    <FormProvider {...methods}>
      <Stack spacing={3} width="100%" maxWidth={400}>
        <Box>
          <Typography variant="h6" fontWeight="bold" mb={1}>
            Sign Up
          </Typography>
          <Typography variant="body2" sx={{ color: '#637381' }}>
            Only a few steps left
          </Typography>
        </Box>

        <Stack component="form" spacing={2} onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name Field */}
          <RHFTextField
            name="name"
            label="Enter your full name"
            fullWidth
            required
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          {/* Phone Number Field */}
          <RHFPhoneInput
            name="phone"
            label="Phone Number"
            placeholder="Enter Phone Number"
            required
            setSelectedCode={(value) => handlePhoneInputChange(value || '')} // Ensure empty strings are handled
          />

          {/* Grade Field */}
          <Autocomplete
            id="grade-select"
            sx={{ width: '100%' }}
            options={optionGrades}
            autoHighlight
            getOptionLabel={(option) => option.label}
            onChange={(event, newValue) => handleAutocompleteChange(newValue)}
            onInputChange={(event, value) => setGradeSearchValue(value)} // Update here
            renderOption={(props, option) => (
              <Box component="li" {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Grades"
                required
                error={!!errors.grade}
                helperText={errors.grade?.message}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />

          {/* Password Field */}
          <RHFTextField
            name="password"
            label="Enter password"
            type={password.value ? 'text' : 'password'} // Dynamically update the type
            required
            fullWidth
            error={!!errors.password}
            helperText={errors.password?.message}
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

          {/* Confirm Password Field */}
          <RHFTextField
            name="confirmPassword"
            label="Confirm password"
            type={password.value ? 'text' : 'password'} // Dynamically update the type
            required
            fullWidth
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
          />

          {/* Continue Button */}
          <LoadingButton
            type="submit"
            variant="contained"
            sx={{ bgcolor: '#1A447B', color: 'white', py: 1, borderRadius: 0.5 }}
            loading={isSubmitting || loading}
          >
            Continue
          </LoadingButton>
        </Stack>
      </Stack>
    </FormProvider>
  );
}

QuickRegisterForm.propTypes = {
  email: PropTypes.any,
  courseId: PropTypes.any,
  courseType: PropTypes.any,
  title: PropTypes.any,
};
