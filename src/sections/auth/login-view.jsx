import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
// import { alpha, useTheme } from '@mui/material/styles';
import InputAdornment from '@mui/material/InputAdornment';

import { paths, AuthRoles } from 'src/routes/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

import { colors } from 'src/theme/colors';
import { bgGradient } from 'src/theme/css';
import {
  adminLoginApi,
  loginSchoolApi,
  memberLoginApi,
  studentLoginApi,
  loginPartnerApi,
} from 'src/server/api/auth';

import Iconify from 'src/components/iconify';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
// ----------------------------------------------------------------------

export default function LoginView({ role }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();

  const { error, loading } = useSelector((state) => ({
    error: state.auth.error,
    loading: state.auth.loginLoading,
  }));

  const isAcadamyExam = location?.search.substring(1);

  const password = useBoolean();
  // const theme = useTheme();

  const LoginSchema = Yup.object().shape({
    email: Yup.string().required('Email is required').email('Email must be a valid email address'),
    password: Yup.string().required('Password is required'),
  });

  const defaultValues = {
    email: '',
    password: '',
  };

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (loginFormData) => {
    const credentials = {
      state: loginFormData,
      dispatch,
      navigate,
      enqueueSnackbar,
      isExam: isAcadamyExam,
    };

    switch (role) {
      case AuthRoles.admin:
        dispatch(adminLoginApi(credentials));
        break;
      case AuthRoles.academy:
        dispatch(studentLoginApi(credentials));
        break;

      case AuthRoles.partner:
        dispatch(loginPartnerApi(credentials));
        break;

      case AuthRoles.school:
        dispatch(loginSchoolApi(credentials));
        break;
      case AuthRoles.member:
        dispatch(memberLoginApi(credentials));
        break;
      default:
        break;
    }
  });
  console.log(role);

  const renderHeadAcademy = (
    <Stack spacing={0.5} sx={{ mb: 2 }}>
      <Typography color={colors.stem_blue} variant="h4">
        Login in to STEM-Xpert academy
      </Typography>

      <Typography
        sx={{ fontWeight: '200', color: '#767676', fontSize: '14px', textAlign: 'start' }}
      >
        New User? &nbsp;
        <Link
          href={
            isAcadamyExam === 'isExam'
              ? `${paths.public.academy_regstration}?${isAcadamyExam}`
              : paths.public.academy_regstration
          }
          variant="body2"
          sx={{
            alignSelf: 'flex-end',
            color: '#00A76F',
            fontSize: '14px',
            cursor: 'pointer',
            fontWeight: '700',
          }}
        >
          Create an account
        </Link>
      </Typography>
      <Stack direction="row" spacing={0.5}>
        {/* <Typography variant="body2">Continue as a Administrator</Typography> */}
        {/* <Link component={RouterLink} href="/auth/register" variant="subtitle2">
          Create an account
        </Link> */}
      </Stack>
    </Stack>
  );

  const handleLink = () => {
    let registrationPath;

    switch (role) {
      case AuthRoles.partner:
        registrationPath = paths.public.partner_regstration;
        break;
      case AuthRoles.school:
        registrationPath = paths.public.school_regstration;
        break;
      default:
        registrationPath = paths.public.academy_regstration;
        break;
    }

    return registrationPath;
  };

  
  const renderHead = (
    <Stack spacing={0.5} sx={{ mb: 2 }}>
      <Typography variant="h4">{role} Login</Typography>

      <Typography sx={{ fontSize: '.7rem', color: '#9EA0A3' }}>
        Please provide your credentials
      </Typography>
      {role !== 'Admin' && role !== 'Member'&& (
        <Stack direction="row" spacing={0.5} my={1}>
          <Typography variant="body2">New user?</Typography>

          <Link
            // eslint-disable-next-line no-nested-ternary
            href={handleLink()}
            variant="subtitle2"
            color="#00A76F"
          >
            Register Now
          </Link>
        </Stack>
      )}
      {/* <Stack direction="row" spacing={0.5} justifyContent="end">
        <Link href="/auth/register" variant="subtitle2">
          Register
        </Link>
      </Stack> */}
    </Stack>
  );

  const renderForm = (
    <Stack spacing={2.5}>
      <RHFTextField name="email" label="Email address" />

      <RHFTextField
        name="password"
        label="Password"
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
      />

      <Link
        href={`${paths.auth.forgot_password}?param=${role}`}
        variant="body2"
        underline="always"
        sx={{
          alignSelf: 'flex-end',
          color: '#767676',
          cursor: 'pointer',
          textDecorationColor: '#767676',
        }}
      >
        Forgot password?
      </Link>

      <LoadingButton
        sx={{
          backgroundColor: role === AuthRoles.academy ? colors.stem_blue : '#F49935',
          color: 'white',
        }}
        fullWidth
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting || loading}
        color={role === AuthRoles.academy ? 'info' : 'warning'}
      >
        Login to Account
      </LoadingButton>

      {/* {role !== AuthRoles.academy && <Typography
        sx={{ fontWeight: '600', color: '#767676', fontSize: '14px', textAlign: 'center' }}
      >
        Don’t have an account? &nbsp;
        <Link
          href={`${role === AuthRoles.partner ? paths.auth.partner_registration : paths.auth.school_registration}`}
          variant="body2"
          underline="always"
          sx={{
            alignSelf: 'flex-end',
            color: '#00A76F',
            fontSize: '14px',
            cursor: 'pointer',
            fontWeight: '700',
            textDecorationColor: '#00A76F',
          }}
        >
          Register
        </Link>
      </Typography>} */}
    </Stack>
  );

  return (
    <Stack
      sx={{
        backgroundColor: 'white',
        padding: role !== AuthRoles.academy && '3rem 2rem',
        borderRadius: '10px ',
        ...bgGradient({
          // color: alpha(
          //   theme.palette.background.default,
          //   theme.palette.mode === 'light' ? 0.88 : 0.94
          // ),
          imgUrl: '/assets/background/overlay_2.jpg',
        }),
      }}
    >
      {role === AuthRoles.academy ? renderHeadAcademy : renderHead}

      {error?.message && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error?.message}
        </Alert>
      )}

      <FormProvider methods={methods} onSubmit={onSubmit}>
        {renderForm}
      </FormProvider>
    </Stack>
  );
}
LoginView.propTypes = {
  role: PropTypes.string,
};
