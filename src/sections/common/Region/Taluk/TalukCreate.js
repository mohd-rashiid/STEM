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
  Grid,
  Stack,
  Alert,
  Dialog,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { getAllDistrict } from 'src/server/api/district';
import { createTaluk, updateTalukDetails } from 'src/server/api/taluk';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

CreateTalukDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateTalukDialog({ open, setOpen, isUpdate }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();
  const { loading, error, districtList } = useSelector((state) => ({
    loading: state.district.loading,
    error: state.district.error,
    // countryList: state.country.country,
    districtList: state.district.district,
  }));

  const isUpdateMode = Boolean(isUpdate?._id);
  const [selectedDistrict, setSelectedState] = useState(null);
  const [districtSearchText, setCountrySearchText] = useState('');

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

  const { reset, handleSubmit } = methods;

  const onSubmit = handleSubmit(async (formData) => {
    if (isUpdateMode) {
      dispatch(
        updateTalukDetails({
          state: { ...formData, state: selectedDistrict?.value },
          districtId: isUpdate._id,
          dispatch,
          handleClose,
        })
      );
    } else {
      const credentials = {
        ...formData,
        district: selectedDistrict?.value,
      };
      console.log('credentials', credentials);
      dispatch(createTaluk({ state: credentials, dispatch, handleClose }));
    }
  });

  useEffect(() => {
    const credentials = {
      page: 1,
      search: districtSearchText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, districtSearchText]);

  useEffect(() => {
    if (isUpdate && isUpdate.district) {
      const districtOption = {
        label: isUpdate.district.name,
        value: isUpdate.district._id,
      };

      setSelectedState(districtOption);
    }
  }, [isUpdate]);

  const optiondistrict = [
    { label: 'All', value: '' },
    ...(districtList.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleCountryAutocompleteChange = (e, newValue) => {
    setSelectedState(newValue || null);
  };

  const handleCountryTextFieldChange = (event) => {
    setCountrySearchText(event.target.value);
  };

  const handleClose = () => {
    setOpen(false);
    reset(defaultValues);
    setSelectedState(null);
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
      <DialogContent sx={{ minWidth: '450px' }}>
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack direction="column" spacing={2}>
            {error?.message && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error.message}
              </Alert>
            )}

            <Grid container spacing={2} mt={1}>
              {/* Name Field */}
              <Grid item xs={12}>
                <RHFTextField
                  required
                  name="name"
                  label="Name"
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                />
              </Grid>

              {/* Country Autocomplete */}
              <Grid item xs={12}>
                <Autocomplete
                  id="country-select"
                  options={optiondistrict}
                  autoHighlight
                  size="small"
                  className="small-select"
                  getOptionLabel={(option) => option.label || ''}
                  onChange={handleCountryAutocompleteChange}
                  value={selectedDistrict}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      name="district"
                      label="District"
                      onChange={handleCountryTextFieldChange}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password',
                      }}
                      fullWidth
                    />
                  )}
                  fullWidth
                />
              </Grid>
            </Grid>
          </Stack>
          <DialogActions sx={{ mt: 3 }}>
            <Button onClick={handleClose} sx={{ color: 'black' }}>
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
