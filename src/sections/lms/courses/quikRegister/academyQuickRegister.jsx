import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import { Box, Stack, Alert, Button, CardMedia, Typography, InputAdornment } from '@mui/material';

import { useParams } from 'src/routes/hooks';
import { paths } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { clearAuthDatas } from 'src/server/store/auth';
import Image from 'src/assets/other/quick_register.png';
import { getPublicCourseDetails } from 'src/server/api/courses';
import { otpVerification, quickRegisterApi, quickRegistration } from 'src/server/api/auth';

import Iconify from 'src/components/iconify';
import FormProvider, { RHFCode, RHFTextField } from 'src/components/hook-form';

import QuickRegisterForm from './quickregisterForm';

const schema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().when('isReturningUser', {
    is: true,
    then: yup.string().required('Password is required'),
  }),
  otp: yup.string().when('isOtpRequired', {
    is: true,
    then: yup.string().length(4, 'OTP must be 4 digits').required('OTP is required'),
  }),
});

export default function AcademyQuickRegister() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { quickRegisterData, error, loading, courseDetails, otpData } = useSelector((state) => ({
    courseDetails: state.Course.publicCourseDetails,
    quickRegisterData: state.auth.quickRegisterData,
    otpData: state.auth.otpData,
    otpLoading: state.auth.otpData?.response,
    error: state.auth.error,
    loading: state.auth.loading,
  }));
  const password = useBoolean();

  const params = useParams();
  const courseId = params?.id;
  const courseType = courseDetails?.course_type;
  const title = courseDetails?.title;

  const [step, setStep] = useState('email');

  useEffect(() => {
    setStep('email');
    dispatch(clearAuthDatas());
  }, [dispatch]);

  useEffect(() => {
    if (params?.id) {
      const credentials = {
        courseId,
        dispatch,
      };
      dispatch(getPublicCourseDetails(credentials));
    }
  }, [courseId, dispatch, params?.id]);

  useEffect(() => {
    if (quickRegisterData?.is_registered) {
      setStep('password');
    } else if (otpData?.response?.message) {
      setStep('register');
    } else if (quickRegisterData?.user) {
      setStep('otp');
    } else {
      setStep('email');
    }
  }, [quickRegisterData, otpData]);

  const handleChangeStep = (key) => {
    setStep(key);
  };

  const defaultValues = useMemo(
    () => ({
      email: '',
      password: '',
      otp: '',
      isReturningUser: false,
      isOtpRequired: false,
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = methods;

  const email = watch('email');

  const changeEmail = () => {
    dispatch(clearAuthDatas());
    handleChangeStep('email');
  };

  const resendOtp = () => {
    dispatch(quickRegisterApi({ state: { email }, dispatch }));
  };

  const onSubmit = handleSubmit(async (data) => {
    if (step === 'email') {
      dispatch(
        quickRegisterApi({
          state: { email: data.email },
          dispatch,
          handleChangeStep,
        })
      );
    } else if (step === 'password') {
      dispatch(
        quickRegistration({
          state: { email: data.email, password: data.password },
          dispatch,
          courseId,
          title,
          courseType,
          navigate,
        })
      );
    } else if (step === 'otp') {
      dispatch(
        otpVerification({
          state: { otp: data.otp, userId: quickRegisterData?.user },
          is_quick_register: true,
          dispatch,
        })
      );
    }
    // else{
    // handleChangeStep('register');

    // }
  });

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        height="100vh"
        sx={{ borderTop: '1px solid #e5e2e2' }}
      >
        <Stack
          flex={1.3}
          justifyContent="center"
          alignItems="center"
          sx={{ bgcolor: '#EAF3FF' }}
          p={4}
        >
          <CardMedia
            component="img"
            image={Image}
            alt="Quick Register"
            sx={{ maxWidth: '60%', height: 'auto' }}
          />
        </Stack>

        <Stack flex={1} justifyContent="center" alignItems="center" p={4}>
          <Stack spacing={3} width="100%" maxWidth={350}>
            <FormProvider methods={methods} onSubmit={onSubmit}>
              {step === 'email' && (
                <Stack spacing={3}>
                  <Box>
                    <Typography variant="h6" mb={2} fontWeight="bold">
                      Enter your email
                    </Typography>
                    <Typography variant="body2">Please login to continue checkout</Typography>
                  </Box>
                  <RHFTextField
                    name="email"
                    label="Enter your email address"
                    size="medium"
                    fullWidth
                    sx={{ borderRadius: 0 }}
                  />
                  <LoadingButton
                    type="submit"
                    variant="contained"
                    sx={{ bgcolor: '#1A447B', color: 'white', borderRadius: 1, p: 1 }}
                    loading={isSubmitting || loading}
                  >
                    Continue
                  </LoadingButton>
                </Stack>
              )}

              {step === 'password' && (
                <Stack spacing={3}>
                  <Box>
                    <Typography
                      mb={0.5}
                      sx={{ color: '#212B36', fontWeight: 700, fontSize: '24px' }}
                    >
                      Hi, {quickRegisterData?.student}
                    </Typography>
                    <Typography sx={{ color: '#212B36', fontWeight: 700, fontSize: '24px' }}>
                      Enter your password
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <Box
                        sx={{
                          border: '1px solid #B1C0D4',
                          borderRadius: '16px',
                          px: 2,
                          py: 0.5,
                          display: 'inline-flex',
                          alignItems: 'center',
                          fontSize: '14px',
                          color: '#515F73',
                        }}
                      >
                        {email}
                      </Box>

                      <Typography
                        onClick={changeEmail}
                        sx={{
                          color: '#1A447B',
                          fontSize: '12px',
                          fontWeight: 500,
                          cursor: 'pointer',
                        }}
                      >
                        Change
                      </Typography>
                    </Box>
                  </Box>

                  {error?.message && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                      {error?.message}
                    </Alert>
                  )}

                  <RHFTextField
                    name="password"
                    label="Enter password"
                    type={password?.value ? 'text' : 'password'}
                    fullWidth
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={password.onToggle} edge="end">
                            <Iconify
                              icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'}
                            />
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                  <Stack direction="row" justifyContent="flex-end">
                    <Link
                      href={`${paths.auth.forgot_password}?param=Student`}
                      variant="body2"
                      sx={{ color: 'black', textDecoration: 'none' }}
                    >
                      Forgot password?
                    </Link>
                  </Stack>

                  <Button
                    sx={{ bgcolor: '#1A447B', color: 'white' }}
                    fullWidth
                    size="large"
                    type="submit"
                    variant="contained"
                    loading={isSubmitting || loading}
                  >
                    Continue
                  </Button>
                </Stack>
              )}

              {step === 'otp' && (
                <Stack spacing={3}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="h6" fontWeight="bold">
                      Enter OTP
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#637381' }}>
                      Please enter the 4-digit verification code sent to
                    </Typography>
                    <Box sx={{ display: 'flex' }}>
                      <Typography
                        component="span"
                        sx={{
                          color: '#515F73',
                          border: '1px solid grey',
                          borderRadius: 5,
                          px: 1,
                        }}
                      >
                        {email}
                      </Typography>
                      <Typography
                        onClick={changeEmail}
                        ml={1}
                        mt={1}
                        sx={{ color: '#1A447B', fontSize: '12px', fontWeight: 500 }}
                      >
                        Change
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" textAlign="center">
                      Didn’t get your OTP?{' '}
                    </Typography>
                    <Link
                      href="#"
                      variant="body2"
                      sx={{ color: '#1A447B', textDecoration: 'none' }}
                      onClick={resendOtp}
                    >
                      Resend OTP
                    </Link>
                  </Box>
                  {error?.message && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                      {error?.message}
                    </Alert>
                  )}
                  <RHFCode length={4} name="otp" />
                  <LoadingButton
                    type="submit"
                    variant="contained"
                    sx={{ bgcolor: '#1A447B', color: 'white', borderRadius: 1, p: 1 }}
                    loading={isSubmitting || loading}
                  >
                    Verify otp
                  </LoadingButton>
                </Stack>
              )}
            </FormProvider>
            {step === 'register' && (
              <QuickRegisterForm
                courseType={courseType}
                title={title}
                email={email}
                courseId={courseId}
              />
            )}
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}
