import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { green } from '@mui/material/colors';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useParams, useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { SentIcon } from 'src/assets/icons';
import { passwordReset } from 'src/server/api/auth';

import Iconify from 'src/components/iconify';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function NewPasswordView({ type }) {
  const password = useBoolean();
  const dispatch = useDispatch();
  const router = useRouter();
  const params = useParams();
  const { enqueueSnackbar } = useSnackbar();

  const { loading } = useSelector((state) => ({
    loading: state.auth.passwordLoading,
  }));

  const NewPasswordSchema = Yup.object().shape({
    newPassword: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),
    confirmPassword: Yup.string()
      .required('Confirm password is required')
      .oneOf([Yup.ref('newPassword')], 'Passwords must match'),
  });
  // const userRole = localStorage.getItem('userRole');

  const userType = params?.type;

  const handleUserRole = () => {
    switch (userType) {
      case 'partner':
        return 'partner';
      case 'school':
        return 'school_user';
      case 'student':
        return 'student';
      case 'member':
        return 'member';
       case 'learning_center':
        return 'learning_center';  
      default:
        return '';
    }
  };

  const defaultValues = {
    newPassword: '',
    confirmPassword: '',
  };

  const methods = useForm({
    mode: 'onChange',
    resolver: yupResolver(NewPasswordSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    // console.log(data);

    const credentials = {
      state: { ...data, user_type: handleUserRole() },
      enqueueSnackbar,
      router,
      token: params?.token,
      type: userType,
    };
    dispatch(passwordReset(credentials));
  });

  const renderForm = (
    <Stack spacing={3} alignItems="center">
      <RHFTextField
        name="newPassword"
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

      <RHFTextField
        name="confirmPassword"
        label="Confirm New Password"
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

      <LoadingButton
        fullWidth
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting || loading}
      >
        {type === 'create' ? 'Create Password' : 'Reset Password'}
      </LoadingButton>

      <Link
        component={RouterLink}
        href={paths.public.home}
        color="inherit"
        variant="subtitle2"
        sx={{
          alignItems: 'center',
          display: 'inline-flex',
        }}
      >
        <Iconify icon="eva:arrow-ios-back-fill" width={16} />
        Return to sign in
      </Link>
      <Link
        component={RouterLink}
        href={paths.auth.forgot_password}
        color="inherit"
        variant="subtitle2"
        sx={{
          alignItems: 'center',
          display: 'inline-flex',
          textDecoration: 'underline',
          color: '#00A76F',
        }}
      >
        {/* <Iconify icon="eva:arrow-ios-back-fill" width={16} /> */}
        Reset Verification
      </Link>
    </Stack>
  );

  const renderHead = (
    <>
      <SentIcon sx={{ height: 96 }} />

      <Stack spacing={1} sx={{ mt: 3, mb: 5 }}>
        <Typography variant="h4">
          {type === 'create' ? 'Create ' : 'Reset'} password for
          <br /> your account
        </Typography>

        <Typography variant="body2" color={green[600]}>
          Email verification has been successfully completed.
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          You are now able to {type === 'create' ? 'create' : 'reset'} a password for your account.
          <br />
          Please ensure that your password is unique and strong.
        </Typography>
      </Stack>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {renderHead}

      {renderForm}
    </FormProvider>
  );
}

NewPasswordView.propTypes = {
  type: PropTypes.any,
};
