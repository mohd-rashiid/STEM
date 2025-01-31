import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Link from '@mui/material/Link';
import { Stack, Button, TextField, CardMedia, Typography } from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import Image from 'src/assets/other/quick_register.png';
import { studentLoginApi, quickRegisterApi } from 'src/server/api/auth';

import { RHFCode } from 'src/components/hook-form';

export default function AcademyQuickRegister() {
  const { quickRegisterData } = useSelector((state) => ({
    quickRegisterData: state.auth.quickRegisterData,
  }));

  console.log('quickRegisterData', quickRegisterData);

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const dispatch = useDispatch();

  const role = 'Student';

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };
  console.log('email', email);

  const handleSubmit = () => {
    const credentials = {
      state: { email },
      dispatch,
    };

    dispatch(quickRegisterApi(credentials));
  };

  const handleSubmitLogin = () => {
    const credentials = {
      state: { email, password },
      dispatch,
    };

    dispatch(studentLoginApi(credentials));
  };
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      height="100vh"
      sx={{ borderTop: '1px solid #e5e2e2' }}
    >
      {/* Left Side - Image */}
      <Stack flex={1} justifyContent="center" alignItems="center" sx={{ bgcolor: '#EAF3FF' }} p={7}>
        <CardMedia
          component="img"
          image={Image}
          alt="Quick Register"
          sx={{ maxWidth: '80%', height: 'auto' }}
        />
      </Stack>

      {/* Right Side - Form */}
      {!quickRegisterData.message && (
        <Stack flex={1} justifyContent="center" alignItems="center" p={4}>
          <Stack spacing={3} width="100%" maxWidth={300}>
            <Typography variant="h6" fontWeight="bold">
              Setup Account
            </Typography>
            <Typography variant="body2">Please login to continue checkout</Typography>

            <Stack spacing={2}>
              <TextField
                type="email"
                label="Enter your email address"
                variant="outlined"
                fullWidth
                onChange={(e) => handleChange(e)}
              />
              <Button
                onClick={handleSubmit}
                variant="contained"
                sx={{ backgroundColor: '#1A447B' }}
                size="large"
              >
                Continue
              </Button>
            </Stack>
          </Stack>
        </Stack>
      )}

      {quickRegisterData.message === 'Student already exist' && (
        <Stack flex={1} justifyContent="center" alignItems="center" p={4}>
          <Stack spacing={3} width="100%" maxWidth={300}>
            <Typography variant="h6" fontWeight="bold">
              Hi {email.split('@')[0]}
            </Typography>
            <Typography variant="body2">Please enter your password</Typography>

            <Stack spacing={2}>
              <TextField
                type="password"
                onChange={(e) => handleChangePassword(e)}
                label="Enter password"
                variant="outlined"
                fullWidth
              />
              <Stack direction="row" justifyContent="flex-end">
                <Link
                  href={`${paths.auth.forgot_password}?param=${role}`}
                  variant="body2"
                  sx={{
                    color: 'black',
                    textDecoration: 'none',
                    textDecorationColor: '#767676',
                    cursor: 'pointer',
                  }}
                >
                  Forgot password?
                </Link>
              </Stack>

              <Button
                onClick={handleSubmitLogin}
                variant="contained"
                sx={{ backgroundColor: '#1A447B' }}
                size="large"
              >
                Continue
              </Button>
            </Stack>
          </Stack>
        </Stack>
      )}

      {quickRegisterData.user && (
        <Stack spacing={1.5}>
          <Typography variant="caption" color="black">
            Enter the 4-digit code that we’ve sent to your email.
          </Typography>
          <RHFCode length={4} name="otp" />
          {/* <Typography variant="caption" color="text.disabled" display="flex" gap={0.5}>
                     {`Didn't get your code? Resend`}
                     {isOtp?.value && (name === 'Partner' ? loadingPartner : loadingSchool) ? (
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
                   </Typography> */}
        </Stack>
      )}
    </Stack>
  );
}
