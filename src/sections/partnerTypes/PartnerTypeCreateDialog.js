import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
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

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { getAllCountry } from 'src/server/api/country';
import {
  createPartnerType,
  getAllPartnerType,
  updatePartnerTypeDetails,
} from 'src/server/api/partnerType';

// components

CreatePartnerTypeDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenPartnerTypeId: PropTypes.func,
  isUpdate: PropTypes.object,
  identifier: PropTypes.any,
};

export default function CreatePartnerTypeDialog({
  open,
  setOpen,
  isUpdate,
  setOpenPartnerTypeId,
  identifier,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setOpenPartnerTypeId({});
  };
  const dispatch = useDispatch();

  const { loading, error, partnerTypesList, countryList, partnerDetails } = useSelector(
    (state) => ({
      loading: state.partnerType.loading,
      error: state.partnerType.error,
      countryList: state.country.country,
      partnerTypesList: state.partnerType.partnerType,
      partnerDetails: state.partner.profile,
    })
  );
  // country
  // const [country, setSelectedCountry] = useState('Search Country');

  const { role } = useGetRoles();

  // const [partnerType, setPartnerType] = useState('Search Partner Type');
  // const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  // const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

  const [selectedPartnerType, setSelectedPartnerType] = useState();
  const [searchPartnerTypeText, setSearchPartnerTypeText] = useState('');

  const [selectedCountry, setSelectedCountry] = useState();
  const [searchCountryText, setSearchCountryText] = useState('');

  const [selectedRegionType, setSelectedRegionType] = useState();

  const regionTypeOptions = [
    {
      label: 'Country',
      value: 'country',
    },
    {
      label: 'State',
      value: 'state',
    },
    {
      label: 'District',
      value: 'district',
    },
    {
      label: 'Taluk',
      value: 'taluk',
    },
  ];

  const defaultCountry = useMemo(
    () => ({
      label: isUpdate?.country?.name || '',
      value: isUpdate?.country?._id || '',
    }),
    [isUpdate]
  );

  const defaultRegionType = useMemo(
    () => ({
      label: isUpdate?.region_type || '',
      value: isUpdate?.region_type || '',
    }),
    [isUpdate]
  );

  const defaultPartnerType = useMemo(
    () => ({
      label: isUpdate?.head_partner_type?.title || '',
      value: isUpdate?.head_partner_type?._id || '',
    }),
    [isUpdate]
  );

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchPartnerTypeText,
      dispatch,
      limit: sessionStorage.getItem(`rowsPerPage_partnerType`),
      country: selectedCountry?.value,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, searchPartnerTypeText, selectedCountry?.value]);

  const optionCountry = [
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: '',
      search: searchCountryText,
      dispatch,
      limit: '',
    };
    dispatch(getAllCountry(credentials));
  }, [searchCountryText, dispatch]);

  const optionPartnerType = [
    ...(partnerTypesList?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        description: isUpdate?.description || '',
        country: defaultCountry || {},
        head_partner_type: defaultPartnerType || {},
        title: isUpdate?.title || '',
        priority: isUpdate?.priority || 0,
        type: isUpdate?.type || '',
        region_type: defaultRegionType,
      };
    }
    return {
      country: {},
      head_partner_type: {},
      description: '',
      title: '',
      priority: 0,
      type: '',
    };
  }, [
    isUpdate?._id,
    isUpdate?.description,
    isUpdate?.title,
    isUpdate?.priority,
    isUpdate?.type,
    defaultCountry,
    defaultPartnerType,
    defaultRegionType,
  ]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues,
  });

  useEffect(() => {
    if (isUpdate?._id) {
      reset(defaultValues);
    }
  }, [reset, isUpdate, selectedCountry, defaultValues]);

  const handleClear = () => {
    reset(defaultValues);
    setSelectedCountry('');
    setSelectedPartnerType('');
    // setSelectedPartnerTypeId('');
    // setPartnerType('');
  };

  useEffect(() => {
    setSelectedPartnerType({
      label: isUpdate?.head_partner_type?.title || '',
      value: isUpdate?.head_partner_type?._id || '',
    });
    setSelectedCountry({
      label: isUpdate?.country?.name || '',
      value: isUpdate?.country?._id || '',
    });
    setSelectedRegionType({
      label: isUpdate?.region_type,
      value: isUpdate?.region_type ?? '',
    });
  }, [isUpdate]);

  useEffect(() => {
    reset({
      description: isUpdate?.description,
      country: defaultCountry || {},
      head_partner_type: defaultPartnerType || {},
      title: isUpdate?.title,
      priority: isUpdate?.priority,
      type: isUpdate?.type,
    });
  }, [defaultCountry, defaultPartnerType, isUpdate, reset]);

  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        ...formData,
        head_partner_type: selectedPartnerType?.value || null,
        country: selectedCountry?.value || partnerDetails?.findPartner?.country?._id,
        priority: parseInt(formData?.priority, 10),
        region_type: selectedRegionType?.value || null,
      },
      dispatch,
      handleClose,
      handleClear,
      identifier,
    };

    if (isUpdate?._id) {
      const updateCredentials = {
        state: {
          ...isUpdate,
          ...formData,
          head_partner_type: selectedPartnerType?.value || null,
          country: selectedCountry?.value || partnerDetails?.findPartner?.country?._id,
          priority: parseInt(formData?.priority, 10),
          region_type: selectedRegionType?.value || null,
        },
        partnerTypeId: isUpdate?._id,
        dispatch,
        handleClose,
        // navigate: isSaved === true ? navigate('/dashboard/partnerType') : '',
      };
      dispatch(updatePartnerTypeDetails(updateCredentials));
    } else {
      delete credentials.state.status;
      dispatch(createPartnerType(credentials));
    }
  };
  // const DefaultValuePartnerType = selectedPartnerType
  //   ? { label: selectedPartnerType.label, value: selectedPartnerType.value }
  //   : {
  //       label: 'select Head partner type...',
  //       value: '',
  //     };
  // const DefaultValueCountry = selectedCountry
  //   ? { label: selectedCountry.label, value: selectedCountry.value }
  //   : {
  //       label: 'select Country',
  //       value: '',
  //     };
  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Partner Type' : 'Create Partner Type'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column">
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>

              {role === 'super_admin' && (
                <Stack
                  direction="row"
                  display="flex"
                  sx={{ marginBottom: '1rem', flexDirection: 'column' }}
                >
                  <Autocomplete
                    id="partner-select-demo"
                    sx={{ width: '100%', mb: 1 }}
                    options={optionCountry}
                    autoHighlight
                    getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    // value={selectedCountry}
                    defaultValue={defaultCountry}
                    onChange={(e, values) => setSelectedCountry(values)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Country"
                        // name="head_partner_type"
                        required
                        onChange={(e) => setSearchCountryText(e.target.value)}
                        inputProps={{
                          ...params.inputProps,
                        }}
                        size="medium"
                      />
                    )}
                  />
                  <Autocomplete
                    id="partner-select-demo"
                    sx={{ width: '100%', mb: 0 }}
                    options={regionTypeOptions}
                    autoHighlight
                    getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    // value={selectedCountry}
                    defaultValue={defaultRegionType}
                    onChange={(e, values) => setSelectedRegionType(values)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Region Type"
                        // name="head_partner_type"
                        // onChange={(e) => setSearchCountryText(e.target.value)}
                        inputProps={{
                          ...params.inputProps,
                        }}
                        size="medium"
                      />
                    )}
                  />
                </Stack>
              )}

              <Stack
                direction="row"
                display="flex"
                sx={{ marginBottom: '10px', flexDirection: 'column' }}
              >
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: '100%' }}
                  options={optionPartnerType}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  // value={selectedPartnerType}
                  defaultValue={defaultPartnerType}
                  onChange={(e, values) => setSelectedPartnerType(values)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label=" Head Partner Type"
                      // name="head_partner_type"
                      // required
                      onChange={(e) => setSearchPartnerTypeText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                      size="medium"
                    />
                  )}
                />
              </Stack>

              <Stack spacing={2} direction="row" sx={{ mt: 1 }}>
                <TextField
                  name="title"
                  label="Title"
                  {...register('title', {
                    required: {
                      value: true,
                      message: 'title is required',
                    },
                  })}
                  required
                  sx={{
                    width: '100%',
                  }}
                  className="placeholder-sm"
                  error={!!errors?.title}
                  helperText={errors?.title?.message}
                  size="medium"
                  type="text"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ mt: 2 }}>
                <TextField
                  name="priority"
                  label="Priority"
                  {...register('priority', {
                    required: {
                      value: false,
                      message: 'priority is required',
                    },
                  })}
                  sx={{
                    width: '100%',
                  }}
                  className="placeholder-sm"
                  error={!!errors?.priority}
                  helperText={errors?.priority?.message}
                  size="medium"
                  type="number"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginBottom: '10px', marginTop: '1rem' }}>
                <TextField
                  name="description"
                  label="Description "
                  {...register('description', {
                    required: {
                      value: false,
                      message: 'description is required',
                    },
                    // required: { value: false, message: 'Phone is required' },
                    // maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                    // minLength: { value: 9, message: 'Phone number must be 9 characters' },
                  })}
                  error={!!errors.description}
                  helperText={errors?.description?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="medium"
                  type="text"
                  multiline // Enable multiline
                  rows={4}
                />
              </Stack>
              <DialogActions sx={{ mt: 2, px: 0 }}>
                <Button
                  autoFocus
                  onClick={handleClose}
                  size="medium"
                  sx={{
                    padding: '8px 25px',
                  }}
                >
                  Cancel
                </Button>
                <LoadingButton
                  sx={{
                    padding: '8px 25px',
                    color: 'white',
                  }}
                  size="medium"
                  type="submit"
                  variant="contained"
                  color="warning"
                  loading={isSubmitting || loading}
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
