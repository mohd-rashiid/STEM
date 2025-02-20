import React from 'react';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import { Box, Button, Dialog, DialogTitle } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { updatePassword } from 'src/server/api/auth';

import Iconify from 'src/components/iconify';
import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

export default function ChangePasswordModal({ isOpen, onClose }) {
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

  const password = useBoolean();
  const { loading } = useSelector((state) => ({
    loading: state.auth.loading,
    user: state.auth.user,
  }));

  const ChangePassWordSchema = Yup.object().shape({
    oldPassword: Yup.string().required('Old Password is required'),
    newPassword: Yup.string()
      .required('New Password is required')
      .min(6, 'Password must be at least 6 characters')
      .test(
        'no-match',
        'New password must be different than old password',
        (value, { parent }) => value !== parent.oldPassword
      ),
    confirmNewPassword: Yup.string().oneOf([Yup.ref('newPassword')], 'Passwords must match'),
  });

  const defaultValues = {
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  };

  const methods = useForm({
    resolver: yupResolver(ChangePassWordSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const credentials = {
      enqueueSnackbar,
      state: data,
    };
    dispatch(updatePassword(credentials));
    handleCloseModal();
  });

  const handleCloseModal = () => {
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleCloseModal} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ mb: -2, fontWeight: 'bold' }}>Change Password</DialogTitle>{' '}
      {/* Decreased bottom margin */}
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={1.7} sx={{ p: 2 }}>
          {' '}
          {/* Reduced padding and spacing */}
          <RHFTextField
            name="oldPassword"
            type={password.value ? 'text' : 'password'}
            label="Old Password"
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
            name="newPassword"
            label="New Password"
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
            helperText={
              <Stack component="span" direction="row" alignItems="center">
                <Iconify icon="eva:info-fill" width={16} sx={{ mr: 0.5 }} /> Password must be
                minimum 6+
              </Stack>
            }
          />
          <RHFTextField
            name="confirmNewPassword"
            type={password.value ? 'text' : 'password'}
            label="Confirm New Password"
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
          <Box display="flex" justifyContent="flex-end" mt={2} gap={2}>
            <LoadingButton
              type="submit"
              variant="contained"
              loading={isSubmitting || loading}
              sx={{
                backgroundColor: '#1A447B',
                color: '#FFFFFF',
                '&:hover': { backgroundColor: 'darkblue' },
              }}
            >
              Save
            </LoadingButton>
            <Button
              onClick={handleCloseModal}
              sx={{ color: 'black', border: '1px solid #919EAB52' }}
            >
              Cancel
            </Button>
          </Box>
        </Stack>
      </FormProvider>
    </Dialog>
  );
}

ChangePasswordModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
