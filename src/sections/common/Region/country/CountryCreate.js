import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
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
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { createCountry, updateCountryDetails } from 'src/server/api/country';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateCountryDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateCountryDialog({ open, setOpen, isUpdate }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => ({
    loading: state.country.loading,
    error: state.country.error,
  }));

  const isUpdateMode = Boolean(isUpdate?._id);
  const [flagImagePreview, setFlagImagePreview] = useState([]);
  const [existingImage, setExistingImage] = useState('');

  // Prefill default values based on the isUpdate data
  const defaultValues = useMemo(
    () => ({
      name: isUpdate?.name || '',
      country_code: isUpdate?.country_code || '',
      currency: isUpdate?.currency || '',
      currency_symbol: isUpdate?.currency_symbol || '',
      flag_image: '', // This will be handled separately for update
    }),
    [isUpdate]
  );

  useEffect(() => {
    if (isUpdateMode) {
      // Set the preview for the flag image if updating
      setFlagImagePreview(isUpdate?.flag_image ? [isUpdate.flag_image] : []);
      setExistingImage(isUpdate?.flag_image || ''); // Set existing image for delete option
    }
  }, [isUpdateMode, isUpdate]);

  const RegisterSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    country_code: Yup.string().required('Country code is required'),
    currency: Yup.string().required('Currency is required'),
    currency_symbol: Yup.string().required('Currency symbol is required'),
    flag_image: Yup.mixed().required('Flag image is required').nullable(),
  });

  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
    defaultValues,
  });

  const { reset, handleSubmit  } = methods;

  const onSubmit = handleSubmit(async (formData) => {
    console.log('formData', formData);

    const commonPayload = {
      ...formData,
      flag_image: flagImagePreview[0] || existingImage, // If updating, use existing image if no new image uploaded
    };

    if (isUpdateMode) {
      dispatch(
        updateCountryDetails({
          state: commonPayload,
          countryId: isUpdate._id,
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
  });

  const handleClose = () => {
    setOpen(false);
    reset(defaultValues);
    setFlagImagePreview([]); // Clear image preview on close
    setExistingImage(''); // Clear the existing image
  };

  const handleDeleteImage = () => {
    setFlagImagePreview([]); // Clear image preview
    setExistingImage(''); // Clear the existing image
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={handleClose}
      aria-labelledby="responsive-dialog-title"
    >
      <DialogTitle id="responsive-dialog-title">
        {isUpdateMode ? 'Update Country' : 'Create Country'}
      </DialogTitle>
      <DialogContent sx={{ minWidth: '450px', mt: 5 }}>
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack direction="column" spacing={2}>
            {error?.message && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error.message}
              </Alert>
            )}
            <Stack spacing={2} direction="row" mt={2}>
              <RHFTextField
                required
                name="name"
                label="Name"
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
              <RHFTextField
                required
                name="country_code"
                label="Country Code"
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
            </Stack>
            <Stack spacing={2} direction="row">
              <RHFTextField
                required
                name="currency"
                label="Currency"
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
              <RHFTextField
                required
                name="currency_symbol"
                label="Currency Symbol"
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
            </Stack>
            <FileUploadCustom
              uploadUrl="stemxpert"
              setImagesPreview={setFlagImagePreview}
              imagesPreview={flagImagePreview}
              title="Upload Image"
              isMultiple={false}
              imageSize={4}
              isUpdate={isUpdateMode}
            />
            {/* Display the existing image if available and provide a delete button */}
            {isUpdateMode && existingImage && !flagImagePreview.length && (
              <Stack direction="column" spacing={2} mt={2}>
                <img src={existingImage} alt="Existing Flag" width="100%" />
                <Button variant="outlined" color="error" onClick={handleDeleteImage}>
                  Delete Existing Image
                </Button>
              </Stack>
            )}
          </Stack>
          <DialogActions sx={{ mt: 3 }}>
            <Button onClick={handleClose} sx={{color:'black'}}>
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              variant="contained"
              color="success"
              loading={loading}
            >
              {isUpdateMode ? 'Update' : 'Create'}
            </LoadingButton>
          </DialogActions>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
