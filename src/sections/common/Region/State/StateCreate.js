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
  Box,
  Stack,
  Alert,
  Dialog,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { getAllCountry} from 'src/server/api/country';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

CreateCountryDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateCountryDialog({ open, setOpen, isUpdate }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();
  const { loading, error, countryList } = useSelector((state) => ({
    loading: state.country.loading,
    error: state.country.error,
    countryList: state.country.country,
  }));

  const isUpdateMode = Boolean(isUpdate?._id);
  // const [flagImagePreview, setFlagImagePreview] = useState([]);
  // const [existingImage, setExistingImage] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [countrySearchText, setCountrySearchText] = useState('');

  // Prefill default values based on the isUpdate data
  const defaultValues = useMemo(
    () => ({
      name: isUpdate?.name || '',
     
    }),
    [isUpdate]
  );



  const RegisterSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
   
  });

  const methods = useForm({
    resolver: yupResolver(RegisterSchema),
    defaultValues,
  });

  const {
    reset,
    // watch,
    handleSubmit,
    // formState: { isSubmitting, errors },
  } = methods;

  const onSubmit = handleSubmit(async (formData) => {
    console.log('formData', formData);

    // Create the payload with name and selected country
    // const commonPayload = {
    //   ...formData,
    //   selectedCountry: selectedCountry?.value,  // Send selected country value
    // };

    // Handle create or update
    // if (isUpdateMode) {
    //   dispatch(
    //     updateCountryDetails({
    //       state: commonPayload,
    //       countryId: isUpdate._id,
    //       dispatch,
    //       handleClose,
    //     })
    //   );
    // } else {
    //   dispatch(
    //     createCountry({
    //       state: commonPayload,
    //       dispatch,
    //       handleClose,
    //     })
    //   );
    // }
  });

  useEffect(() => {
    const credentials = {
      page: 1,
      search: countrySearchText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCountry(credentials));
  }, [dispatch, countrySearchText]);

  const optionCountry = [
    { label: 'All', value: '' },
    ...(countryList.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleCountryAutocompleteChange = (e, newValue) => {
    setSelectedCountry(newValue || null);
  };

  const handleCountryTextFieldChange = (event) => {
    setCountrySearchText(event.target.value);
  };

  const handleClose = () => {
    setOpen(false);
    reset(defaultValues);
    // setFlagImagePreview([]); // Clear image preview on close
    // setExistingImage(''); // Clear the existing image
  };
;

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
              <Autocomplete
                id="country-select"
                options={optionCountry}
                autoHighlight
                size="small"
                className="small-select"
                getOptionLabel={(option) => option.label}
                onChange={handleCountryAutocompleteChange}
                value={selectedCountry}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Country"
                    onChange={handleCountryTextFieldChange}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password',
                    }}
                  />
                )}
              />
            </Stack>
          </Stack>
          <DialogActions sx={{ mt: 3 }}>
            <Button onClick={handleClose} color="error">
              Cancel
            </Button>
            <LoadingButton type="submit" variant="contained" color="success" loading={loading}>
              {isUpdateMode ? 'Update' : 'Create'}
            </LoadingButton>
          </DialogActions>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
