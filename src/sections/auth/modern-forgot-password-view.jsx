import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/routes/paths';
import { RouterLink } from 'src/routes/components';

import { PasswordIcon } from 'src/assets/icons';
import { forgotPassword } from 'src/server/api/auth';

import Iconify from 'src/components/iconify';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
// import { useEffect } from 'react';

// ----------------------------------------------------------------------

export default function ModernForgotPasswordView() {
  const ForgotPasswordSchema = Yup.object().shape({
    email: Yup.string().required('Email is required').email('Email must be a valid email address'),
  });
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const params = useLocation();
  const Role = params?.search?.split('?param=')[1];

  const { loading } = useSelector((state) => ({
    loading: state.auth.loading,
  }));

  const handleRoles = () => {
    switch (Role) {
      case 'Partner':
        return 'partner';
      case 'Admin':
        return 'admin';
      case 'School':
        return 'school_user';
      case 'Student':
        return 'student';
      default:
        return '';
    }
  };

  const defaultValues = {
    email: '',
  };

  const methods = useForm({
    resolver: yupResolver(ForgotPasswordSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const credentials = {
      state: { ...data, user_type: handleRoles() },
      enqueueSnackbar,
      handleRoles,
    };
    dispatch(forgotPassword(credentials));
  });

  const handleLink = () => {
    let hrefPath;

    switch (Role) {
      case 'Partner':
        hrefPath = paths.public.partner_login;
        break;
      case 'School':
        hrefPath = paths.public.school_login;
        break;
      case 'Student':
        hrefPath = paths.public.academy_login;
        break;
      default:
        hrefPath = paths.public.admin_login;
        break;
    }

    return hrefPath;
  };

  const renderForm = (
    <Stack spacing={3} alignItems="center">
      <RHFTextField name="email" label="Email address" />

      <LoadingButton
        fullWidth
        size="large"
        type="submit"
        variant="contained"
        loading={isSubmitting || loading}
        endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}
        sx={{ justifyContent: 'space-between', pl: 2, pr: 1.5 }}
      >
        Send Request
      </LoadingButton>

      <Link
        component={RouterLink}
        // eslint-disable-next-line no-nested-ternary
        href={handleLink()}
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
    </Stack>
  );

  const renderHead = (
    <>
      <PasswordIcon sx={{ height: 96 }} />

      <Stack spacing={1} sx={{ mt: 3, mb: 5 }}>
        <Typography variant="h3">Forgot your password?</Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Please enter the email address associated with your account and We will email you a link
          to reset your password.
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
