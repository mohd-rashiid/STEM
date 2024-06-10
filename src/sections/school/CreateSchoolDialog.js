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
import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';

// import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateSchoolDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function CreateSchoolDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();

  const { loading, error, partnersList, labModelList, countryList, stateList, districtList } =
    useSelector((state) => ({
      loading: state.partnerType.loading,
      error: state.partnerType.error,
      partnersList: state.partner.partner,
      labModelList: state.labModel.labModel,
      countryList: state.country.country,
      stateList: state.address.state,
      districtList: state.address.district,
    }));

  // partner
  // const [partner, setPartner] = useState('Search Partner ');
  // const [selectedPartnerId, setSelectedPartnerId] = useState();
  // const [partnerSearchText, setPartnerSearchText] = useState('');
  // LabModel

  // const [profileImage, setProfileImage] = useState([]);

  const [selectedLabModel, setSelectedLabModel] = useState();
  const [searchLabModelText, setSearchLabModelText] = useState('');
  // partner
  const [selectedPartner, setSelectedPartner] = useState();
  const [searchPartnerText, setSearchPartnerText] = useState('');

  const [selectedCountry, setSelectedCountry] = useState();
  const UAE_COUNTRY_ID = selectedCountry?.value === '660f7c95ca0f7e05752a3820';
  const [searchCountryText, setSearchCountryText] = useState('');

  const [selectedState, setSelectedState] = useState();
  const [searchStateText, setSearchStateText] = useState('');

  const [selectedDistrict, setSelectedDistrict] = useState();
  const [searchDistrictText, setSearchDistrictText] = useState('');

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

  const optionCountry = [
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const optionState = [
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const optionDistrict = [
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchCountryText,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchCountryText]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchStateText,
      limit: 10,
      dispatch,
      countryId: selectedCountry?.value,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, searchStateText, selectedCountry]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchDistrictText,
      limit: 10,
      dispatch,
      stateId: selectedState?.value,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchDistrictText, selectedState]);

  const DefaultValueLabModel = selectedLabModel
    ? { label: selectedLabModel.label, value: selectedLabModel.value }
    : {
        label: 'select Lab Model',
        value: '',
      };

  const DefaultValueCountry = selectedCountry
    ? { label: selectedCountry.label, value: selectedCountry.value }
    : {
        label: 'select Country',
        value: '',
      };

  const DefaultValueState = selectedState
    ? { label: selectedState.label, value: selectedState.value }
    : {
        label: 'select State',
        value: '',
      };

  const DefaultValueDistrict = selectedDistrict
    ? { label: selectedDistrict.label, value: selectedDistrict.value }
    : {
        label: 'select District',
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
        address: {
          ...formData.address,
          pincode: parseInt(formData?.address?.pincode, 10),
          country: selectedCountry?.value,
          state: selectedCountry?.value,
          district: selectedCountry?.value || null,
        },
        partner: selectedPartner?.value,
        lab_model: selectedLabModel?.value,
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
                      required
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
                  required
                />
                <TextField
                  name="phone"
                  label="Phone "
                  {...register('phone', {
                    // required: {
                    //   value: false,
                    //   message: 'Phone is required',
                    // },
                    required: { value: true, message: 'Phone is required' },
                    maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                    minLength: { value: 9, message: 'Phone number must be 9 characters' },
                  })}
                  required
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
                  required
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
                  label="Lab Model Installation Date"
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
                  required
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
                  required
                  sx={{ width: '100%', mb: 2 }}
                  error={!!errors?.pincode}
                  helperText={errors?.pincode?.message}
                  size="small"
                  type="number"
                />
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: '100%' }}
                  options={optionCountry}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  value={DefaultValueCountry}
                  defaultValue={DefaultValueCountry}
                  onChange={(e, values) => setSelectedCountry(values)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Country"
                      required
                      // name="head_partner_type"
                      onChange={(e) => setSearchCountryText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                      size="small"
                    />
                  )}
                />
              </Stack>
              <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                <Autocomplete
                  id="partner-select-demo"
                  sx={{ width: '100%' }}
                  options={optionState}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                      {option?.label}
                    </Box>
                  )}
                  value={DefaultValueState}
                  defaultValue={DefaultValueState}
                  onChange={(e, values) => setSelectedState(values)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="State/Emirates/Province"
                      required
                      // name="head_partner_type"
                      onChange={(e) => setSearchStateText(e.target.value)}
                      inputProps={{
                        ...params.inputProps,
                      }}
                      size="small"
                    />
                  )}
                />
                {!UAE_COUNTRY_ID && (
                  <Autocomplete
                    id="partner-select-demo"
                    sx={{ width: '100%' }}
                    options={optionDistrict}
                    autoHighlight
                    getOptionLabel={(option) => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    value={DefaultValueDistrict}
                    defaultValue={DefaultValueDistrict}
                    onChange={(e, values) => setSelectedDistrict(values)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="District"
                        required={!UAE_COUNTRY_ID}
                        // name="head_partner_type"
                        onChange={(e) => setSearchDistrictText(e.target.value)}
                        inputProps={{
                          ...params.inputProps,
                        }}
                        size="small"
                      />
                    )}
                  />
                )}
              </Stack>
              {/* <Stack spacing={2} direction="column" width="100%" pl={1}>
                <Typography variant="subtitle2" sx={{ mb: 0, pb: 0 }}>
                  Images
                </Typography>
                <FileUploadCustom
                  uploadUrl="stemxpert"
                  setImagesPreview={setProfileImage}
                  imagesPreview={profileImage}
                  title="Upload Image"
                  isMultiple
                  // isLogo={true}
                  imageSize={4}
                  // isUpdate={isUpdateData}
                />
              </Stack> */}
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
