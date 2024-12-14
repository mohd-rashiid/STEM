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
  Dialog,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { getAllCountry } from 'src/server/api/country';
import { createState, updateStateDetails } from 'src/server/api/state';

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
  const { loading, countryList } = useSelector((state) => ({
    loading: state.state.loading,
    countryList: state.country.country,
  }));

  const isUpdateMode = Boolean(isUpdate?._id);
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
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (formData) => {
    if (isUpdateMode) {
      dispatch(
        updateStateDetails({
          state: { ...formData, country: selectedCountry?.value },
          stateId: isUpdate._id,
          dispatch,
          // handleClose,
        })
      );
    } else {
      const credentials = {
        ...formData,
        country: selectedCountry?.value,
      };
      dispatch(createState({ state: credentials, dispatch, handleClose }));
    }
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

  useEffect(() => {
    if (isUpdate && isUpdate.country) {
      const countryOption = {
        label: isUpdate.country.name,
        value: isUpdate.country._id,
      };
      setSelectedCountry(countryOption);
    }
  }, [isUpdate]);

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
    setSelectedCountry(null);
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={handleClose}
      aria-labelledby="responsive-dialog-title"
    >
      <DialogTitle id="responsive-dialog-title">
        {isUpdateMode ? 'Update State' : 'Create State'}
      </DialogTitle>
      <DialogContent sx={{ minWidth: '450px' }}>
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack direction="column" spacing={2} mt={1}>
            <RHFTextField required name="name" label="Name" fullWidth />
            {/* Country Autocomplete */}
            <Autocomplete
              id="country-select"
              options={optionCountry}
              autoHighlight
              getOptionLabel={(option) => option.label || ''}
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
                  name="country"
                  label="Country"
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
          </Stack>
          <DialogActions sx={{ mt: 3 }}>
            <Button onClick={handleClose} sx={{ color: 'black' }}>
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              variant="contained"
              color="success"
              loading={isSubmitting || loading}
            >
              {isUpdateMode ? 'Update' : 'Create'}
            </LoadingButton>
          </DialogActions>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
