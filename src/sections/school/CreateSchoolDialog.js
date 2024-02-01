import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import InputAdornment from '@mui/material/InputAdornment';
// import DatePicker from '@mui/material/DatePicker';
import DateRangeIcon from '@mui/icons-material/DateRange';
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

// components
import { colors } from 'src/theme/colors';
import { createSchool } from 'src/server/api/school';
import { getAllPartner } from 'src/server/api/partner';
import { getAllLabModel } from 'src/server/api/labModel';

CreateSchoolDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function CreateSchoolDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();

  const { loading, error, partnersList, labModelList } = useSelector((state) => ({
    loading: state.partnerType.loading,
    error: state.partnerType.error,
    partnersList: state.partner.partner,
    labModelList: state.labModel.labModel,
  }));

  // partner
  // const [partner, setPartner] = useState('Search Partner ');
  // const [selectedPartnerId, setSelectedPartnerId] = useState();
  // const [partnerSearchText, setPartnerSearchText] = useState('');
  // LabModel

  const [selectedLabModel, setSelectedLabModel] = useState();
  const [searchLabModelText, setSearchLabModelText] = useState('');
  // partner
  const [selectedPartner, setSelectedPartner] = useState();
  const [searchPartnerText, setSearchPartnerText] = useState('');

  const optionPartner = [
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: '',
      search: searchPartnerText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartner(credentials));
  }, [searchPartnerText, dispatch]);

  const DefaultValuePartner = selectedPartner
    ? { label: selectedPartner.label, value: selectedPartner.value }
    : {
        label: 'select Partner',
        value: '',
      };
  // lab model
  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: '',
      limit: '',
      search: searchLabModelText,
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [searchLabModelText, dispatch]);

  const DefaultValueLabModel = selectedLabModel
    ? { label: selectedLabModel.label, value: selectedLabModel.value }
    : {
        label: 'select Lab Model',
        value: '',
      };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {},
  });

  const handleClose = () => {
    setOpen(false);
  };

  const handleClear = () => {
    reset();
  };

  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        ...formData,
        partner: selectedPartner,
        lab_model: selectedLabModel,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    dispatch(createSchool(credentials));
  };

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">Create School</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            <Stack direction="column" spacing={2}>
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>

              <Stack
                spacing={2}
                direction="row"
                sx={{ marginBottom: '10px', flexDirection: 'column' }}
              >
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: '100%' }}
                  options={optionPartner}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  value={DefaultValuePartner}
                  defaultValue={DefaultValuePartner}
                  onChange={(e, values) => setSelectedPartner(values)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Partner"
                      // name="head_partner_type"
                      onChange={(e) => setSearchPartnerText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                      size="small"
                    />
                  )}
                />
              </Stack>

              <Stack
                spacing={2}
                direction="row"
                sx={{ marginBottom: '10px', flexDirection: 'column' }}
              >
                {/* <Typography
                  gutterBottom
                  sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                >
                  Select Lab Model
                </Typography>
                <ReactSelect
                  onInputChange={handleEntersLabModel}
                  placeholder={labModel}
                  value={labModel}
                  options={optionLabModel}
                  classNamePrefix="select2-selection"
                  onChange={(e) => handlerFinalValueLabModel(e)}
                  type="text"
                  isLoading={loading}
                  menuPortalTarget={document.body}
                  styles={{
                    container: (base) => ({ ...base, width: '100%', marginLeft: '0px !important' }),
                    valueContainer: (base) => ({ ...base, width: '100%' }),
                    menuPortal: (base) => ({
                      ...base,
                      // Set the width to 100%
                      borderRadius: '4px',
                      zIndex: 9999,
                    }),
                  }}
                /> */}
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: '100%' }}
                  options={optionLabModel}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  value={DefaultValueLabModel}
                  defaultValue={DefaultValueLabModel}
                  onChange={(e, values) => setSelectedLabModel(values)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Lab Model"
                      // name="head_partner_type"
                      onChange={(e) => setSearchLabModelText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                      size="small"
                    />
                  )}
                />
              </Stack>
              <Stack spacing={2} direction="row">
                <TextField
                  name="name"
                  label="Name"
                  {...register('name', {
                    required: {
                      value: true,
                      message: 'Name is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.name}
                  helperText={errors?.name?.message}
                  size="small"
                  type="text"
                />
                <TextField
                  name="phone"
                  label="Phone "
                  {...register('phone', {
                    // required: {
                    //   value: false,
                    //   message: 'Phone is required',
                    // },
                    required: { value: false, message: 'Phone is required' },
                    maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                    minLength: { value: 9, message: 'Phone number must be 9 characters' },
                  })}
                  error={!!errors.phone}
                  helperText={errors?.phone?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="number"
                />
              </Stack>

              <Stack spacing={2} direction="row">
                <TextField
                  name="email"
                  label="Email"
                  {...register('email', {
                    required: {
                      value: false,
                      message: 'Email  is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.email}
                  helperText={errors?.email?.message}
                  size="small"
                  type="email"
                />
              </Stack>
              <Stack spacing={2} direction="row">
                <TextField
                  name="installation_date"
                  label="Installation Date"
                  type="date"
                  {...register('installation_date', {
                    required: {
                      value: true,
                      message: 'Installation Date is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.installation_date}
                  helperText={errors?.installation_date?.message}
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <DateRangeIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Stack>
              <Stack spacing={2} direction="row">
                <TextField
                  name="address.address_line1"
                  label="Address Line1"
                  {...register('address.address_line1', {
                    required: {
                      value: false,
                      message: 'Address Line1 is required',
                    },
                  })}
                  sx={{
                    width: '100%',
                    mb: 2,
                    '& .MuiInputBase-root': {
                      minHeight: '100px', // Adjust this value as needed
                      display: 'flex',
                      alignItems: 'flex-start', // Align the text to the top
                      flexWrap: 'wrap',
                    },
                    '& .MuiInputBase-input': {
                      fontSize: '12px', // Remove padding
                    },
                  }}
                  error={!!errors?.address_line1}
                  helperText={errors?.address_line1?.message}
                  size="small"
                  type="text"
                  multiline
                />
                <TextField
                  name="address.address_line2"
                  label="Address Line2 "
                  {...register('address.address_line2', {
                    required: {
                      value: false,
                      message: 'Address Line2 is required',
                    },
                    // required: { value: false, message: 'Phone is required' },
                    // maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                    // minLength: { value: 9, message: 'Phone number must be 9 characters' },
                  })}
                  error={!!errors.address_line2}
                  helperText={errors?.address_line2?.message}
                  sx={{
                    width: '100%',
                    mb: 2,
                    '& .MuiInputBase-root': {
                      minHeight: '100px', // Adjust this value as needed
                      display: 'flex',
                      alignItems: 'flex-start', // Align the text to the top
                      flexWrap: 'wrap',
                    },
                    '& .MuiInputBase-input': {
                      fontSize: '12px', // Remove padding
                    },
                  }}
                  size="small"
                  multiline
                  type="text"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                <TextField
                  name="address.pincode"
                  label="Pin-code"
                  {...register('address.pincode', {
                    required: {
                      value: false,
                      message: 'pin-code head is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.pincode}
                  helperText={errors?.pincode?.message}
                  size="small"
                  type="number"
                />
                <TextField
                  name="address.district"
                  label="District "
                  {...register('address.district', {
                    required: {
                      value: false,
                      message: 'district is required',
                    },
                  })}
                  error={!!errors.district}
                  helperText={errors?.district?.message}
                  sx={{ width: '100%', mb: 2 }}
                  size="small"
                  type="text"
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                <TextField
                  name="address.state"
                  label="State"
                  {...register('address.state', {
                    required: {
                      value: false,
                      message: 'State head is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.state}
                  helperText={errors?.state?.message}
                  size="small"
                  type="text "
                />
                <TextField
                  name="address.country"
                  label="Country"
                  {...register('address.country', {
                    required: {
                      value: false,
                      message: 'country head is required',
                    },
                  })}
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.country}
                  helperText={errors?.country?.message}
                  size="small"
                  type="text "
                />
              </Stack>
              <DialogActions>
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
                  Create
                </LoadingButton>
              </DialogActions>
            </Stack>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
