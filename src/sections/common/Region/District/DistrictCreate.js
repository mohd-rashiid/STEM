import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Stack,
  Alert,
  Dialog,
  TextField,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

// components
import { colors } from 'src/theme/colors';
import { createCountry, updateCountryDetails } from 'src/server/api/country';

import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateDistrictDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenCountryId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateDistrictDialog({ open, setOpen, isUpdate, setOpenCountryId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => ({
    loading: state.country.loading,
    error: state.country.error,
  }));

  const isUpdateMode = Boolean(isUpdate?._id);
  const [flagImagePreview, setFlagImagePreview] = useState([]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const initialValues = {
    country_code: '',
    currency: '',
    currency_symbol: '',
    name: '',
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: initialValues,
  });

  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
    setOpenCountryId({});
    reset(initialValues);
    setFlagImagePreview([]);
  };

  // Initialize form data for update mode
  useEffect(() => {
    if (isUpdateMode) {
      reset({
        country_code: isUpdate?.country_code || '',
        currency: isUpdate?.currency || '',
        currency_symbol: isUpdate?.currency_symbol || '',
        name: isUpdate?.name || '',
      });
      setFlagImagePreview([
        {
          public_id: isUpdate?.flag_image?.public_id || '',
          url: isUpdate?.flag_image?.url || '',
        },
      ]);
    } else {
      reset(initialValues);
      setFlagImagePreview([]);
    }
  }, [isUpdateMode, isUpdate, reset, initialValues]);

  // Remove invalid flag image previews
  useEffect(() => {
    if (
      flagImagePreview[0] &&
      (!flagImagePreview[0]?.public_id || !flagImagePreview[0]?.url)
    ) {
      setFlagImagePreview([]);
    }
  }, [flagImagePreview]);

  // Handle form submission
  const onSubmit = (formData) => {
    const commonPayload = {
      ...formData,
      flag_image: flagImagePreview[0] || {},
    };

    if (isUpdateMode) {
      dispatch(
        updateCountryDetails({
          state: commonPayload,
          countryId: isUpdate?._id,
          dispatch,
          handleClose,
        })
      );
    } else {
      dispatch(
        createCountry({
          state: commonPayload,
          dispatch,
          handleClose,
        })
      );
    }
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={handleClose}
      aria-labelledby="responsive-dialog-title"
    >
      <DialogTitle id="responsive-dialog-title">
        {isUpdateMode ? 'Update District' : 'Create District'}
      </DialogTitle>
      <DialogContent sx={{ minWidth: '450px',mt:5 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack direction="column" sx={{ mt: 2 }}>
            {error?.message && (
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                <Alert severity="error">{error?.message}</Alert>
              </Stack>
            )}
            <Stack spacing={2} direction="row" sx={{ marginBottom: '10px' }}>
              <TextField
                required
                name="name"
                label="Name"
                {...register('name', {
                  required: { value: true, message: 'Name is required' },
                })}
                error={!!errors?.name}
                helperText={errors?.name?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                required
                name="country_code"
                label="Country Code"
                {...register('country_code', {
                  required: { value: true, message: 'Country code is required' },
                })}
                error={!!errors?.country_code}
                helperText={errors?.country_code?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Stack>
            <Stack spacing={2} direction="row" sx={{ marginBottom: '10px' }}>
              <TextField
                required
                name="currency"
                label="Currency"
                {...register('currency', {
                  required: { value: true, message: 'Currency is required' },
                })}
                error={!!errors?.currency}
                helperText={errors?.currency?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                required
                name="currency_symbol"
                label="Currency Symbol"
                {...register('currency_symbol', {
                  required: { value: true, message: 'Currency symbol is required' },
                })}
                error={!!errors?.currency_symbol}
                helperText={errors?.currency_symbol?.message}
                sx={{ width: '100%', mb: 2 }}
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Stack>
            <Stack spacing={2} direction="row">
              <FileUploadCustom
                uploadUrl="stemxpert"
                setImagesPreview={setFlagImagePreview}
                imagesPreview={flagImagePreview}
                title="Upload Image"
                isMultiple
                imageSize={4}
                // onChangeUpdate={updateProductWhenImageChange}
                isUpdate={isUpdateMode}
              />
            </Stack>
            <DialogActions sx={{ mt: 2 }}>
              <Button autoFocus onClick={handleClose}>
                Cancel
              </Button>
              <LoadingButton
                sx={{
                  backgroundColor: colors.green,
                  color: 'white',
                  padding: '5px 20px',
                }}
                size="small"
                type="submit"
                variant="contained"
                color="info"
                loading={loading}
                autoFocus
              >
                {isUpdateMode ? 'Update' : 'Create'}
              </LoadingButton>
            </DialogActions>
          </Stack>
        </form>
      </DialogContent>
    </Dialog>
  );
}
