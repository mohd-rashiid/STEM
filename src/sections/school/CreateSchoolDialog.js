import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// import InputAdornment from '@mui/material/InputAdornment';
// import DateRangeIcon from '@mui/icons-material/DateRange';
import {
  Box,
  Grid,
  Stack,
  Alert,
  Dialog,
  TextField,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

// API imports
import { createSchool } from 'src/server/api/school';
import { getAllPartner } from 'src/server/api/partner';
// import { getAllLabModel } from 'src/server/api/labModel';
import { getAllCountries } from 'src/server/api/country';
import { getAllState, getAllDistrict } from 'src/server/api/address';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

import { useDevice } from '../landingPage/hooks/useResponsive';

CreateSchoolDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function CreateSchoolDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useDispatch();
  const { isMobile } = useDevice();

  const { loading, error, partnersList, countryList, stateList, districtList } = useSelector(
    (state) => ({
      loading: state.school.loading,
      error: state.partnerType.error,
      partnersList: state.partner.partner,
      // labModelList: state.labModel.labModel,
      countryList: state.country.country,
      stateList: state.address.state,
      districtList: state.address.district,
    })
  );

  // partner variables for selections
  const [selectedPartner, setSelectedPartner] = useState({
    label: '',
    value: '',
  });
  const [searchValuePartner, setSearchValuePartner] = useState('');

  // labmodel variables for selections

  // const [selectedLabmodel, setSelectedValueLabmodel] = useState({
  //   label: '',
  //   value: '',
  // });
  // const [searchValueLabmodel, setSearchValueLabmodel] = useState('');

  // country
  const [selectedCountry, setSelectedCountry] = useState({
    label: '',
    value: '',
  });
  const [searchValue, setSearchValue] = useState('');
  // state
  const [selectedState, setSelectedState] = useState({
    label: '',
    value: '',
  });
  const [searchValueState, setSearchValueSate] = useState('');

  // district
  const [selectedDistrict, setSelectedDistrict] = useState({
    label: '',
    value: '',
  });
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  const UAE_COUNTRY_ID = selectedCountry?.value === '660f7c95ca0f7e05752a3820';

  const [selectedCode, setSelectedCode] = useState('91');

  const handlePhoneInputChange = (value, inputName) => {
    const country_code = getCountryCallingCode(value);
    setSelectedCode(country_code);
  };

  // Yup schema for validation
  const RegisterAcademySchema = Yup.object().shape({
    name: Yup.string().required('School name is required'),
    phone: Yup.string(),
    email: Yup.string().email(),
    lab_model: Yup.string(),
    partner: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
      state: Yup.string(),
      district: Yup.string(),
      country: Yup.string(),
      other_country: Yup.string(),
      other_state: Yup.string(),
      other_district: Yup.string(),
    }),
  });

  const defaultValues = useMemo(
    () => ({
      name: '',
      partner: '',
      lab_model: '',
      phone: '',
      email: '',
      address: {
        address_line1: '',
        address_line2: '',
        state: '',
        district: '',
        country: '',
        other_country: '',
        other_state: '',
        other_district: '',
      },
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(RegisterAcademySchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  const optionPartners = [
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValuePartner,
      dispatch,
      limit: 10,
    };
    dispatch(getAllPartner(credentials));
  }, [dispatch, searchValuePartner]);

  const handleAutocompleteChangePartner = (_, newValue) => {
    setSelectedPartner({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };
  const handleTextFieldChangePartner = (event) => {
    setSearchValuePartner(event.target.value);
  };

  // const optionLabmodel = [
  //   ...(labModelList?.labModels || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: searchValueLabmodel,
  //     dispatch,
  //     limit: 10,
  //   };
  //   dispatch(getAllLabModel(credentials));
  // }, [dispatch, searchValueLabmodel]);

  // const handleAutocompleteChangeLabmodel = (_, newValue) => {
  //   setSelectedValueLabmodel({
  //     label: newValue?.label || '',
  //     value: newValue?.value || '',
  //   });
  // };
  // const handleTextFieldChangeLabmodel = (event) => {
  //   setSearchValueLabmodel(event.target.value);
  // };

  const optionCountry = [
    { label: 'Other', value: '' },
    ...(countryList?.countries || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValue,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchValue]);

  const handleAutocompleteChange = (_, newValue) => {
    setSelectedCountry({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };
  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueState,
      limit: 10,
      dispatch,
      countryId: selectedCountry?.value,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, searchValueState, selectedCountry?.value]);

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedState({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };
  const handleTextFieldChangeState = (event) => {
    setSearchValueSate(event.target.value);
  };

  const optionState = [
    { label: 'Other', value: '' },
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrict({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };
  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  const optionDistrict = [
    { label: 'Other', value: '' },
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    if (selectedState?.value) {
      dispatch(
        getAllDistrict({ search: searchValueDistrict, stateId: selectedState?.value, dispatch })
      );
    }
  }, [selectedState, dispatch, searchValueDistrict]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleClear = () => {
    reset();
  };

  const onSubmit = handleSubmit(async (data) => {
    const createData = {
      ...data,
      phone: parsePhoneNumberFromString(data?.phone)?.nationalNumber,
      country_code: selectedCode,
      address: {
        ...data.address,
        country: selectedCountry?.value || null,
        state: selectedState?.value || null,
        district: selectedDistrict?.value || null,
      },
      partner: selectedPartner?.value || null,
      // lab_model: selectedLabmodel?.value || null,
    };
    const credentials = {
      state: createData,
      reset,
      dispatch,
      handleClose,
      handleClear,
    };
    // console.log('credentials', credentials);
    dispatch(createSchool(credentials));
  });

  const otherCountry = watch('other_country');
  const otherState = watch('address.other_state');
  const otherDistrict = watch('address.other_district');

  const countryCodePositions = {
    left: isMobile ? '10%' : '25%',
    top: isMobile ? '40%' : '65%',
  };

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        className="width-full-modal-school"
      >
        <DialogTitle id="responsive-dialog-title">Create School</DialogTitle>
        <DialogContent>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            <Stack direction="column" spacing={2}>
              <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
                {error.message && <Alert severity="error">{error?.message}</Alert>}
              </Stack>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Stack spacing={2}>
                    <Typography sx={{ fontWeight: 'bold' }}>Basic Details</Typography>
                    <RHFTextField
                      name="name"
                      placeholder="School Name"
                      label="School Name"
                      required
                    />

                    {/* Partner Autocomplete */}
                    <Autocomplete
                      id="partner-select-demo"
                      sx={{ width: '100%' }}
                      options={optionPartners}
                      autoHighlight
                      value={selectedPartner}
                      getOptionLabel={(option) => option.label}
                      onChange={handleAutocompleteChangePartner}
                      renderOption={(props, option) => (
                        <Box component="li" {...props}>
                          {option.label}
                        </Box>
                      )}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Partner"
                          name="partner"
                          value={selectedPartner}
                          onChange={handleTextFieldChangePartner}
                          inputProps={{
                            ...params.inputProps,
                            autoComplete: 'new-password',
                          }}
                        />
                      )}
                    />

                    {/* <Autocomplete
                      id="labmodel-select-demo"
                      sx={{ width: '100%' }}
                      options={optionLabmodel}
                      autoHighlight
                      value={selectedLabmodel}
                      getOptionLabel={(option) => option.label}
                      onChange={handleAutocompleteChangeLabmodel}
                      renderOption={(props, option) => (
                        <Box component="li" {...props}>
                          {option.label}
                        </Box>
                      )}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Lab Model"
                          required
                          name="labmodel"
                          value={selectedLabmodel}
                          onChange={handleTextFieldChangeLabmodel}
                          inputProps={{
                            ...params.inputProps,
                            autoComplete: 'new-password',
                          }}
                        />
                      )}
                    /> */}

                    {/* Installation Date */}
                    {/* <Stack direction="row" spacing={1}>
                      <TextField
                        name="installation_date"
                        label="Installation Date"
                        type="date"
                        sx={{ width: '50%', mb: 2 }}
                        error={!!errors?.installation_date}
                        helperText={errors?.installation_date?.message}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <DateRangeIcon />
                            </InputAdornment>
                          ),
                        }}
                      />
                      <RHFTextField
                        name="partner_code"
                        label="Partner Code"
                        sx={{ width: '50%' }}
                        error={!!errors?.admin_name}
                        helperText={errors?.admin_name?.message}
                        type="text"
                      />
                    </Stack> */}

                    {/* School Admin */}
                    <Typography sx={{ fontWeight: 'bold' }} pb={1}>
                      School Admin
                    </Typography>
                    <RHFPhoneInput
                      name="phone"
                      label="Phone"
                      placeholder="Enter Phone"
                      required
                      setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
                      countryCodePositions={countryCodePositions}
                    />
                    <RHFTextField
                      name="email"
                      label="Email"
                      sx={{ width: '100%' }}
                      error={!!errors?.email}
                      helperText={errors?.email?.message}
                      type="email"
                      required
                    />
                  </Stack>
                </Grid>

                {/* Right side: School Address */}
                <Grid item xs={12} md={6}>
                  <Stack spacing={2}>
                    <Typography sx={{ fontWeight: 'bold' }}>School Address</Typography>

                    {/* Address Line 1 */}
                    <RHFTextField
                      name="address.address_line1"
                      label="Address Line1"
                      required
                      error={!!errors?.address_line1}
                      helperText={errors?.address_line1?.message}
                      type="text"
                      // sx={{
                      //   width: '100%',
                      //   '& .MuiInputBase-root': {
                      //     minHeight: '100px',
                      //     display: 'flex',
                      //     alignItems: 'flex-start',
                      //     flexWrap: 'wrap',
                      //   },
                      //   '& .MuiInputBase-input': {
                      //     fontSize: '12px',
                      //   },
                      // }}
                    />

                    {/* Address Line 2 */}
                    <RHFTextField
                      name="address.address_line2"
                      label="Address Line2"
                      error={!!errors?.address_line2}
                      helperText={errors?.address_line2?.message}
                      type="text"
                      // sx={{
                      //   width: '100%',
                      //   '& .MuiInputBase-root': {
                      //     minHeight: '100px',
                      //     display: 'flex',
                      //     alignItems: 'flex-start',
                      //     flexWrap: 'wrap',
                      //   },
                      //   '& .MuiInputBase-input': {
                      //     fontSize: '12px',
                      //   },
                      // }}
                    />

                    {/* Pin Code */}
                    <Stack direction="row" spacing={1}>
                      <RHFTextField
                        name="address.pincode"
                        label="Pincode"
                        sx={{ width: '50%' }}
                        error={!!errors?.pincode}
                        helperText={errors?.pincode?.message}
                        type="number"
                      />

                      {/* Country Autocomplete */}
                      <Autocomplete
                        id="country-select-demo"
                        options={optionCountry}
                        autoHighlight
                        value={selectedCountry}
                        getOptionLabel={(option) => option.label}
                        onChange={handleAutocompleteChange}
                        sx={{ width: '50%' }}
                        renderOption={(props, option) => (
                          <Box component="li" {...props}>
                            {option.label}
                          </Box>
                        )}
                        fullWidth
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Country"
                            required={!otherCountry}
                            name="country"
                            value={selectedCountry}
                            onChange={handleTextFieldChange}
                            inputProps={{
                              ...params.inputProps,
                              autoComplete: 'new-password',
                            }}
                          />
                        )}
                      />
                    </Stack>

                    {/* State and District */}
                    {selectedCountry?.value && (
                      <Stack direction="row" spacing={1}>
                        {selectedCountry?.value && (
                          <Autocomplete
                            id="state-select-demo"
                            options={optionState}
                            autoHighlight
                            value={selectedState}
                            getOptionLabel={(option) => option.label}
                            onChange={handleAutocompleteChangeState}
                            renderOption={(props, option) => (
                              <Box component="li" {...props}>
                                {option.label}
                              </Box>
                            )}
                            sx={{ width: '50%' }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="State/Emirates/Province"
                                required={!otherState}
                                name="address.state"
                                onChange={handleTextFieldChangeState}
                                inputProps={{
                                  ...params.inputProps,
                                  autoComplete: 'new-password',
                                }}
                              />
                            )}
                          />
                        )}

                        {/* District Autocomplete (only if not UAE) */}
                        {!UAE_COUNTRY_ID && selectedState?.value && (
                          <Autocomplete
                            id="district-select-demo"
                            options={optionDistrict}
                            autoHighlight
                            value={selectedDistrict}
                            getOptionLabel={(option) => option.label}
                            onChange={handleAutocompleteChangeDistrict}
                            renderOption={(props, option) => (
                              <Box component="li" {...props}>
                                {option.label}
                              </Box>
                            )}
                            sx={{ width: '50%' }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="District"
                                required={!otherDistrict}
                                onChange={handleTextFieldChangeDistrict}
                                name="address.district"
                                inputProps={{
                                  ...params.inputProps,
                                  autoComplete: 'new-password',
                                }}
                              />
                            )}
                          />
                        )}
                        {(selectedCountry?.label === 'Other' ||
                          selectedState?.label === 'Other') && (
                          <RHFTextField
                            label="Other State"
                            required={!selectedState?.value}
                            name="address.other_state"
                            type="text"
                            placeholder="Other State"
                            sx={{ width: '50%' }}
                          />
                        )}
                      </Stack>
                    )}

                    {/* Other Country/State/District */}
                    {selectedCountry?.label === 'Other' && (
                      <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
                        {selectedCountry?.label === 'Other' && (
                          <RHFTextField
                            label="Other Country"
                            required={!selectedCountry?.value}
                            name="address.other_country"
                            type="text"
                            placeholder="Other Country"
                          />
                        )}
                        {(selectedCountry?.label === 'Other' ||
                          selectedState?.label === 'Other') && (
                          <RHFTextField
                            label="Other State"
                            required={!selectedState?.value}
                            name="address.other_state"
                            type="text"
                            placeholder="Other State"
                          />
                        )}
                      </Stack>
                    )}

                    {!UAE_COUNTRY_ID &&
                      (selectedCountry?.label === 'Other' ||
                        selectedState?.label === 'Other' ||
                        selectedDistrict?.label === 'Other') && (
                        <RHFTextField
                          label="Other District"
                          required={!selectedDistrict?.value}
                          name="address.other_district"
                          type="text"
                          placeholder="Other District"
                        />
                      )}
                  </Stack>
                </Grid>
              </Grid>

              {/* Dialog Actions */}
              <DialogActions>
                <Button autoFocus onClick={handleClose}>
                  Cancel
                </Button>
                <LoadingButton
                  sx={{
                    backgroundColor: '#418E8C',
                    color: 'white',
                    padding: '5px 20px',
                  }}
                  size="small"
                  type="submit"
                  variant="contained"
                  color="info"
                  loading={isSubmitting || loading}
                  autoFocus
                >
                  Create
                </LoadingButton>
              </DialogActions>
            </Stack>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
