import PropTypes from 'prop-types';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import { CircularProgress } from '@mui/material';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';

import { emailVerifySchool } from 'src/server/api/school';
import { emailVerifyPartner } from 'src/server/api/partner';
import { otpVerification, emailVerifyAcademy } from 'src/server/api/auth';

import FormProvider, { RHFCode, RHFTextField } from 'src/components/hook-form';

import { useDevice } from '../landingPage/hooks/useResponsive';

// ----------------------------------------------------------------------

export default function EmailOtpForm({ name }) {
  const dispatch = useDispatch();
  const mdUp = useResponsive('up', 'md');
  const { isMobile } = useDevice();
  const isOtp = useBoolean(false);

  const {
    loadingPartner,
    loadingSchool,
    loadingStudent,
    userDataPartner,
    userDataSchool,
    userDataAcademy,
    otpLoading,
  } = useSelector((state) => ({
    loadingPartner: state.partner.loading,
    loadingSchool: state.school.loading,
    loadingStudent: state.auth.otpLoading,
    userDataPartner: state.partner.userData,
    userDataSchool: state.school.userData,
    userDataAcademy: state.auth.userData,
    otpLoading: state.auth.loading,
  }));

  const handleUserData = () => {
    if (name === 'Partner' || name === 'Company Promotor') {
      return userDataPartner;
    }
    if (name === 'School') {
      return userDataSchool;
    }
    if (name === 'Academy') {
      return userDataAcademy;
    }

    return '';
  };

  const [email, setEmail] = useState('');

  const defaultValues = useMemo(
    () => ({
      email: '',
    }),
    []
  );

  const handleOtpCode = () => {
    isOtp.onTrue();
  };

  const methods = useForm({
    defaultValues: isOtp?.value ? { otp: '' } : defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    setEmail(data?.email);
    const credentials = {
      state: data,
      handleOtpCode,
      dispatch,
    };
    const otpCredentials = {
      state: {
        otp: data?.otp,
        userId: handleUserData()?.user,
      },
      handleOtpCode,

      dispatch,
      email,
    };
    if (isOtp?.value && handleUserData()?.user) {
      dispatch(otpVerification(otpCredentials));
    } else if (name === 'Partner' || name === 'Company Promotor') {
      dispatch(emailVerifyPartner(credentials));
    } else if (name === 'School') {
      dispatch(emailVerifySchool(credentials));
    }
  });

  const handleResendOtp = () => {
    const credentials = {
      state: { email },
      dispatch,
    };
    if (name === 'Partner' || name === 'Company Promotor') {
      dispatch(emailVerifyPartner(credentials));
    } else if (name === 'School') {
      dispatch(emailVerifySchool(credentials));
    } else if (name === 'Academy') {
      dispatch(emailVerifyAcademy(credentials));
    }
  };

  const setloading = () => {
    if (isOtp?.value) {
      return otpLoading;
    }
    if (name === 'Partner' || name === 'Company Promotor') {
      return loadingPartner;
    }
    if (name === 'School') {
      return loadingSchool;
    }
    if (name === 'Academy') {
      return loadingStudent;
    }
    return '';
  };

  const renderProfile = (
    <Card sx={{ mb: 5, width: isMobile ? 350 : 450 }}>
      {!mdUp && <CardHeader title="Details" />}

      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack>
          <Typography variant="subtitle1" fontWeight={900}>
            Verify your email
          </Typography>
        </Stack>
        <Stack spacing={1.5}>
          <RHFTextField
            name="email"
            type="email"
            placeholder="Email"
            label="Email"
            required
            disabled={isOtp?.value}
          />
          {isOtp?.value ? (
            <Typography variant="caption" color="text.disabled" display="flex" gap={0.5}>
              Use a different email?{' '}
              <Typography
                variant="caption"
                color="black"
                sx={{ textDecoration: 'underline', cursor: 'pointer' }}
                onClick={() => isOtp.onFalse()}
              >
                Change
              </Typography>
            </Typography>
          ) : (
            <Typography variant="caption" color="text.disabled" display="flex" gap={0.5}>
              We’ll send you a{' '}
              <Typography variant="caption" fontWeight={700}>
                4-digit code
              </Typography>{' '}
              to this mail
            </Typography>
          )}
        </Stack>
        {isOtp?.value && (
          <Stack spacing={1.5}>
            <Typography variant="caption" color="black">
              Enter the 4-digit code that we’ve sent to your email.
            </Typography>
            <RHFCode length={4} name="otp" />
            <Typography variant="caption" color="text.disabled" display="flex" gap={0.5}>
              {`Didn't get your code? Resend`}
              {isOtp?.value &&
              (name === 'Partner' || name === 'Company Promotor'
                ? loadingPartner
                : loadingSchool) ? (
                <CircularProgress color="primary" size={15} />
              ) : (
                <Typography
                  variant="caption"
                  color="#CF4C12"
                  fontWeight={800}
                  sx={{ cursor: 'pointer' }}
                  onClick={handleResendOtp}
                >
                  Resend
                </Typography>
              )}
            </Typography>
          </Stack>
        )}
        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          loading={isSubmitting || setloading()}
          sx={{
            backgroundColor: name === 'Academy' ? '#1A447B' : '#ED672B',
            fontSize: mdUp ? '16px' : '12px',
            color: 'white',
            '&:hover': {
              backgroundColor: name === 'Academy' ? '#1A447B' : '#ED672B',
            },
          }}
        >
          {isOtp?.value ? 'Verify email' : 'Send OTP'}
        </LoadingButton>
      </Stack>
    </Card>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {renderProfile}
    </FormProvider>
  );
}

EmailOtpForm.propTypes = {
  name: PropTypes.any,
};
