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

CreateCountryDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenCountryId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateCountryDialog({ open, setOpen, isUpdate, setOpenCountryId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    setOpen(false);
    setOpenCountryId({});
  };
  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => ({
    loading: state.country.loading,

    error: state.country.error,
  }));
  const isUpdateData = !!isUpdate?._id;
  const [flagImagePreview, setFlagImagePreview] = useState([]);
  console.log(flagImagePreview);
  const initial = {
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
    defaultValues: initial,
  });

  console.log('image :', flagImagePreview);

  // const [status, setStatus] = useState('Search status');
  // const [statusValue, setStatusValue] = useState('');

  // function handlerFinalValueStatus(event) {
  //   setStatus(event?.label);
  //   setStatusValue(event?.value);
  // }

  // useEffect(() => {
  //   if (isUpdate?.status) {
  //     setStatus(isUpdate?.status);
  //     setStatusValue(isUpdate?.status);
  //   }
  // }, [isUpdate]);

  // console.log(status);

  // useEffect(() => {
  //   setFlagImagePreview([{ public_id: isUpdate?.flag_image?.public_id, url: isUpdate?.flag_image?.url }] || []);
  // }, [isUpdate]);
  useEffect(() => {
    if (isUpdate?._id) {
      setFlagImagePreview(
        [
          {
            public_id: isUpdate.flag_image?.public_id,
            url: isUpdate.flag_image?.url,
          },
        ] || []
      );
    }
  }, [isUpdate?._id, isUpdate.flag_image?.public_id, isUpdate.flag_image?.url]);
  console.log(isUpdate?._id);
  const handleClear = () => {
    reset(initial);
  };
  useEffect(() => {
    if (isUpdate?._id) {
      reset({
        country_code: isUpdate?.country_code,
        currency: isUpdate?.currency,
        currency_symbol: isUpdate?.currency_symbol,
        name: isUpdate?.name,
      });
    } else {
      reset({
        country_code: '',
        currency: '',
        currency_symbol: '',
        name: '',
      });
    }
  }, [reset, isUpdate]);

  console.log(isUpdate);

  const updateProductWhenImageChange = (newImageId, type, newImageObj) => {
    if (type === 'remove') {
      const newImage = flagImagePreview?.filter((i) => i?.public_id !== newImageId);
      if (newImageId) {
        const credential = {
          state: {
            ...isUpdate,
            flag_image: newImage?.length > 0 ? newImage : {},
          },
          countryId: isUpdate?._id,
          dispatch,
        };
        dispatch(updateCountryDetails(credential));
      }
    }
    // if (type === "add") {
    //   const newImage = [...imagesPreview, newImageObj]
    //   if (newImageId && newImage) {
    //     dispatch(
    //       updateCountryDetails({ ...productDetails, images: newImage }, params.id)
    //     )
    //   }
    // }
  };

  useEffect(() => {
    if (
      ((flagImagePreview[0] && flagImagePreview[0]?.public_id === undefined) ||
        flagImagePreview[0]?.public_id === '') &&
      (flagImagePreview[0]?.url === undefined || flagImagePreview[0]?.url === '')
    ) {
      setFlagImagePreview([]);
    }
  }, [flagImagePreview]);

  const onSubmit = async (formData, e) => {
    console.log(formData);
    e?.preventDefault();
    // const credentials = {
    //   state: formData,
    //   dispatch,
    //   handleClose,
    // };
    const credentialsCreate = {
      state: { ...formData, flag_image: flagImagePreview[0] || {} },
      dispatch,
      handleClose,
      handleClear,
      // Other create-specific properties...
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...formData,
          flag_image: flagImagePreview[0] ?? {},
        },
        countryId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
        // Other update-specific properties...
      };

      dispatch(updateCountryDetails(credentialsUpdate));
    } else {
      delete credentialsCreate.state.status;
      dispatch(createCountry(credentialsCreate));
    }
  };

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Country' : 'Create Country'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column">
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '10px' }}>
                <TextField
                  required
                  name="name"
                  label="Name"
                  {...register('name', {
                    required: {
                      value: false,
                      message: 'name is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.name}
                  helperText={errors?.name?.message}
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  type="text"
                />
                <TextField
                  name="country_code"
                  required
                  label="Country code"
                  {...register('country_code', {
                    required: { value: true, message: 'country_code is required' },
                  })}
                  error={!!errors.country_code}
                  helperText={errors?.country_code?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '10px' }}>
                <TextField
                  required
                  name="currency"
                  label="currency"
                  {...register('currency', {
                    required: { value: false, message: 'currency is required' },
                  })}
                  error={!!errors.currency}
                  helperText={errors?.currency?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  required
                  name="currency_symbol"
                  label="Currency Symbol"
                  {...register('currency_symbol', {
                    required: { value: false, message: 'Currency symbol is required' },
                  })}
                  error={!!errors.currency_symbol}
                  helperText={errors?.currency_symbol?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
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
                  // isLogo={true}
                  imageSize={4}
                  onChangeUpdate={updateProductWhenImageChange}
                  isUpdate={isUpdateData}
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
                  {isUpdate?._id ? 'Update ' : 'Create '}
                </LoadingButton>
              </DialogActions>
            </Stack>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
