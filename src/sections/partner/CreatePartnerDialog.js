import * as React from 'react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Step,
  Stack,
  Alert,
  Dialog,
  Select,
  Switch,
  Stepper,
  MenuItem,
  TextField,
  Typography,
  InputLabel,
  StepButton,
  DialogTitle,
  FormControl,
  Autocomplete,
  DialogContent,
} from '@mui/material';

// import HorizontalNonLinearStepper from './Stepper';
import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { colors } from 'src/theme/colors';
// components
import { getAllCountry } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { createPartner, getAllPartner } from 'src/server/api/partner';

CreatePartnerDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  identifier: PropTypes.any,
  handleClose: PropTypes.any,
};
const steps = ['Partner ', 'Profile ', 'Address '];

export default function CreatePartnerDialog({ open, setOpen, identifier, handleClose }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  const { data: userType } = useGetEncryptLocalData('partnerType');

  const dispatch = useDispatch();

  const {
    loading,
    countryList,
    partnerType,
    partnersList,
    partnerDetails,
    stateList,
    districtList,
  } = useSelector((state) => ({
    loading: state.partner.loading,
    error: state.partner.error,
    countryList: state.country.country,
    partnerTypesList: state.partnerType.partnerType,
    partnersList: state.partner.partner,
    partnerDetails: state.partner.profile,
    stateList: state.address.state,
    districtList: state.address.district,
    partnerType: state.partnerType.partnerType,
  }));

  // country
  const [selectedCountry, setSelectedCountry] = useState();
  const [searchCountryText, setSearchCountryText] = useState('');

  const UAE_COUNTRY_ID = selectedCountry?.value === '660f7c95ca0f7e05752a3820';
  // state
  const [selectedState, setSelectedState] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');

  // district
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

  // partner type
  const [selectedPartnerType, setSelectedPartnerType] = useState({
    label: '',
    value: '',
  });
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');

  // partner
  const [selectedPartner, setSelectedPartner] = useState();
  const [partnerSearchText, setPartnerSearchText] = useState('');

  const [isHeadPartner, setIsHeadPartner] = useState('');

  const handleChangeHeadPartner = (e) => {
    if (e.target.checked === true) {
      setIsHeadPartner(e.target.value);
    } else {
      setIsHeadPartner('');
    }
  };

  const headPartnerType = partnerType?.partnerTypes?.find(
    (item) => item?._id === selectedPartnerType?.value
  );

  // stepper
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed] = React.useState({});

  const totalSteps = () => steps.length;
  const completedSteps = () => Object.keys(completed).length;
  const isLastStep = () => activeStep === totalSteps() - 1;

  const newLocal = completedSteps() === totalSteps();
  const allStepsCompleted = () => newLocal;

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  const optionCountry = [
    { label: 'Other', value: '' },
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

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    defaultValues: {},
  });

  const { type } = watch();

  // const typeValue = type === 'affiliate' ? '' : type;

  const handleClear = () => {
    reset();
  };

  const onSubmit = async (formData, e) => {
    e?.preventDefault();
    const credentials = {
      state: {
        ...formData,
        head_partner: selectedPartner?.value || isHeadPartner || null,
        partner_type: selectedPartnerType?.value || null,
        country: selectedCountry?.value || partnerDetails?.findPartner?.country?._id,
        address: {
          ...formData?.address,
          pincode: parseInt(formData?.address?.pincode, 10),
          state: selectedState?.value,
          district: selectedDistrict?.value || null,
        },
      },
      dispatch,
      handleClose,
      handleClear,
      identifier,
    };
    // console.log('credentials', credentials);
    dispatch(createPartner(credentials));
  };

  // state1
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueState,
      limit: 10,
      dispatch,
      countryId: selectedCountry?.value || partnerDetails?.findPartner?.country?._id,
    };

    dispatch(getAllState(credentials));
  }, [dispatch, partnerDetails?.findPartner?.country?._id, searchValueState, selectedCountry]);

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedState(newValue || '');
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
  // district
  useEffect(() => {
    if (!UAE_COUNTRY_ID) {
      const credentials = {
        page: 1,
        search: searchValueDistrict,
        limit: 10,
        dispatch,
        stateId: selectedState?.value,
      };
      dispatch(getAllDistrict(credentials));
    }
  }, [UAE_COUNTRY_ID, dispatch, searchValueDistrict, selectedState?.value]);

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrict(newValue || '');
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

  // partner type
  const optionPartnerType = [
    ...(partnerType?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChange = (e, newValue) => {
    setSelectedPartnerType({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };

  const handleTextFieldChange = (event) => {
    setPartnerTypeSearchText(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: partnerTypeSearchText,
      dispatch,
      limit: 10,
      country: selectedCountry?.value,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText, selectedCountry?.value]);

  // partner
  const handlePartnerAutocompleteChange = (e, newValue) => {
    setSelectedPartner(newValue || '');
  };
  const optionPartner = [
    ...(partnersList?.partners || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  // const handleEntersPartner = (textEntered) => {
  //   setPartnerSearchText(textEntered);
  // };

  useEffect(() => {
    if (userType === 'country_head' || role === 'super_admin') {
      const credentials = {
        page: 1,
        search: partnerSearchText,
        dispatch,
        limit: sessionStorage.getItem(`rowsPerPage_admin-partner`),
        // type: typeValue,
        partner_type: headPartnerType?.head_partner_type?._id || '',
        country: selectedCountry?.value,
      };
      dispatch(getAllPartner(credentials));
    }
  }, [
    dispatch,
    partnerSearchText,
    role,
    selectedCountry?.value,
    selectedPartnerType.value,
    userType,
    type,
    headPartnerType?.head_partner_type?._id,
    // typeValue,
  ]);

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        className="partner-type-modal"
      >
        <DialogTitle id="responsive-dialog-title">
          {'Create Partner '}{' '}
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{
              position: 'relative',
              left: '18.5rem',
              top: '-15px',
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ minWidth: '500px' }}>
          <form onSubmit={handleSubmit((value, e) => onSubmit(value, e))}>
            {Object.keys(errors).length > 0 && (
              <Alert severity="error" sx={{ mb: 3 }}>
                <Typography variant="caption">
                  Fill following required felids before submitting.
                </Typography>
                <Stack direction="row">
                  {Object.keys(errors).map((fieldName) => (
                    <Typography variant="caption" style={{ marginRight: 5 }} key={fieldName}>
                      {fieldName},
                    </Typography>
                  ))}
                </Stack>
              </Alert>
            )}

            <Box sx={{ width: '100%', paddingBottom: '25px', overflow: 'hidden' }}>
              <Stepper
                nonLinear
                activeStep={activeStep}
                sx={{ background: '#fff', zIndex: 99, position: 'relative' }}
              >
                {steps?.map((label, index) => (
                  <Step key={label} completed={completed[index]}>
                    <StepButton color="inherit" onClick={handleStep(index)}>
                      {label}
                    </StepButton>
                  </Step>
                ))}
              </Stepper>

              <div className="step-wrapper">
                <Stack className={`step ${activeStep === 0 ? 'active' : 'inactive'}`}>
                  {role === 'super_admin' && (
                    <>
                      <Stack direction="row" sx={{ marginBottom: '10px', flexDirection: 'column' }}>
                        <Autocomplete
                          id="partner-select-demo"
                          sx={{ width: '100%' }}
                          options={optionCountry}
                          autoHighlight
                          getOptionLabel={(option) => option.label}
                          isOptionEqualToValue={(option, value) => option.value === value.value}
                          renderOption={(props, option) => (
                            <Box
                              component="li"
                              sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                              {...props}
                            >
                              {option?.label}
                            </Box>
                          )}
                          onChange={(e, values) => setSelectedCountry(values)}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Country"
                              // name="head_partner_type"
                              onChange={(e) => setSearchCountryText(e.target.value)}
                              inputProps={{
                                ...params.inputProps,
                              }}
                              size="medium"
                            />
                          )}
                        />
                      </Stack>
                      {selectedCountry?.label === 'Other' && (
                        <Stack
                          direction="row"
                          sx={{ marginBottom: '10px', flexDirection: 'column' }}
                        >
                          <TextField
                            name="other_country"
                            label="Other Country"
                            {...register('other_country', {
                              required: {
                                value: false,
                                message: 'Other Country is required',
                              },
                            })}
                            error={!!errors.other_country}
                            helperText={errors?.other_country?.message}
                            sx={{ width: '100%', mb: 0.5 }}
                            type="text"
                          />
                        </Stack>
                      )}
                    </>
                  )}
                  <Stack direction="row" sx={{ marginBottom: role === 'partner' ? 0 : 1 }}>
                    <FormControl fullWidth className="custom-select-ui">
                      <InputLabel sx={{ fontSize: '13px' }}>Type</InputLabel>
                      <Controller
                        name="type"
                        control={control}
                        defaultValue=""
                        rules={{ required: 'Type is required' }}
                        render={({ field }) => (
                          <Select
                            {...field}
                            label="Type"
                            error={!!errors.type}
                            helperText={errors?.type?.message}
                            sx={{ width: '100%', mb: 2 }}
                            defaultValue="affiliate"
                            className="custom-select-ui-child"
                            size="medium"
                          >
                            <MenuItem value="affiliate">Affiliate</MenuItem>
                            <MenuItem value="franchise">Learning Center</MenuItem>
                            {role === 'super_admin' && (
                              <MenuItem value="country_head">Partner</MenuItem>
                            )}
                            <MenuItem value="sub_head">Sub Partner</MenuItem>
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Stack>
                  {role === 'partner' && (
                    <Stack mb={1} direction="row" alignItems="center">
                      <Typography variant="subtitle1">Directly under me</Typography>
                      <Switch
                        value={partnerDetails?.findPartner?._id}
                        onChange={(e) => handleChangeHeadPartner(e)}
                      />
                    </Stack>
                  )}
                  {(type === 'sub_head' || type === 'country_head') && (
                    <Stack direction="row" sx={{ marginBottom: 3, flexDirection: 'column' }}>
                      <Autocomplete
                        id="partnerType-select-demo"
                        options={optionPartnerType}
                        autoHighlight
                        // className="small-select"
                        getOptionLabel={(option) => option.label}
                        onChange={handleAutocompleteChange}
                        renderOption={(props, option) => (
                          <Box
                            component="li"
                            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                            {...props}
                          >
                            {option.label}
                          </Box>
                        )}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="Partner Type"
                            onChange={handleTextFieldChange}
                            size="medium"
                            inputProps={{
                              ...params.inputProps,
                              autoComplete: 'new-password',
                            }}
                          />
                        )}
                      />
                    </Stack>
                  )}
                  {(type === 'sub_head' || type === 'affiliate') &&
                    (selectedCountry?.value || partnerDetails?.findPartner?.country?._id) &&
                    !isHeadPartner && (
                      <Stack direction="row" sx={{ marginBottom: 3, flexDirection: 'column' }}>
                        <Autocomplete
                          id="partner-select-demo"
                          options={optionPartner}
                          autoHighlight
                          // className="small-select"
                          getOptionLabel={(option) => option.label}
                          onChange={handlePartnerAutocompleteChange}
                          renderOption={(props, option) => (
                            <Box
                              component="li"
                              sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                              {...props}
                            >
                              {option?.label}
                            </Box>
                          )}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Head Partner"
                              onChange={(e) => setPartnerSearchText(e.target.value)}
                              size="medium"
                              inputProps={{
                                ...params.inputProps,
                                autoComplete: 'new-password',
                              }}
                            />
                          )}
                        />
                      </Stack>
                    )}
                  {/* <Stack spacing={2} direction="row" sx={{ marginTop: '10px' }}>
                    <TextField
                      name="partner_code"
                      label="Partner Code"
                      {...register('partner_code', {
                        required: {
                          value: false,
                          message: 'Partner Code head is required',
                        },
                      })}
                      sx={{ width: '100%', mb: 2 }}
                      error={!!errors?.partner_code}
                      helperText={errors?.partner_code?.message}
                      size="small"
                      type="text "
                    />
                  </Stack> */}
                </Stack>

                <Stack className={`step ${activeStep === 1 ? 'active' : 'inactive'}`}>
                  <Stack direction="row">
                    <TextField
                      name="name"
                      required
                      label="Name"
                      {...register('name', {
                        required: {
                          value: true,
                          message: 'name is required',
                        },
                      })}
                      error={!!errors.name}
                      helperText={errors?.name?.message}
                      sx={{ width: '100%', mb: 0.5 }}
                      size="small"
                      type="text"
                    />
                  </Stack>
                  <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                    <TextField
                      name="phone"
                      label="Phone"
                      required
                      {...register('phone', {
                        required: { value: true, message: 'Phone is required' },
                        maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                        minLength: { value: 9, message: 'Phone number must be 9 characters' },
                      })}
                      error={!!errors.phone}
                      helperText={errors?.phone?.message}
                      sx={{ width: '100%', mb: 0.5 }}
                      size="small"
                      type="number"
                    />
                    <TextField
                      name="email"
                      label="Email"
                      required
                      {...register('email', {
                        required: {
                          value: false,
                          message: 'email head is required',
                        },
                      })}
                      sx={{ width: '100%', mb: 0.5 }}
                      error={!!errors?.email}
                      helperText={errors?.email?.message}
                      size="small"
                      type="email"
                    />
                  </Stack>
                  <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                    <TextField
                      name="qualification"
                      label="Qualification "
                      {...register('qualification', {
                        required: {
                          value: false,
                          message: 'qualification is required',
                        },
                      })}
                      error={!!errors.qualification}
                      helperText={errors?.qualification?.message}
                      sx={{ width: '100%', mb: 0.5 }}
                      size="small"
                      type="text"
                    />
                  </Stack>
                </Stack>

                <Stack className={`step ${activeStep === 2 ? 'active' : 'inactive'}`}>
                  <Stack spacing={2} direction="row">
                    <TextField
                      name="address.address_line1"
                      required
                      label="Address Line1"
                      {...register('address.address_line1', {
                        required: {
                          value: false,
                          message: 'Address Line1 is required',
                        },
                      })}
                      sx={{
                        width: '100%',
                        mb: 0.5,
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
                        mb: 0.5,
                        '& .MuiInputBase-root': {
                          minHeight: '100px',
                          display: 'flex',
                          alignItems: 'flex-start',
                          flexWrap: 'wrap',
                        },
                        '& .MuiInputBase-input': {
                          fontSize: '12px',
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
                      label="Pincode"
                      required
                      {...register('address.pincode', {
                        required: {
                          value: false,
                          message: 'pin-code head is required',
                        },
                      })}
                      sx={{ width: '100%' }}
                      error={!!errors?.pincode}
                      helperText={errors?.pincode?.message}
                      size="small"
                      type="number"
                    />

                    {partnerDetails?.country?.name && (
                      <TextField
                        name="country"
                        required
                        label="Country"
                        error={!!errors.country}
                        helperText={errors?.country?.message}
                        sx={{ width: '100%' }}
                        size="small"
                        value={partnerDetails?.country?.name}
                        type="text"
                        disabled
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                    )}
                  </Stack>
                  {selectedCountry?.value && (
                    <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                      <Autocomplete
                        id="state-select-demo"
                        sx={{ width: '100%' }}
                        options={optionState}
                        autoHighlight
                        getOptionLabel={(option) => option.label}
                        onChange={handleAutocompleteChangeState}
                        renderOption={(props, option) => (
                          <Box
                            component="li"
                            sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                            {...props}
                          >
                            {option.label}
                          </Box>
                        )}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label="State/Emirates/Province"
                            required
                            onChange={handleTextFieldChangeState}
                            inputProps={{
                              ...params.inputProps,
                              autoComplete: 'new-password',
                            }}
                            size="small"
                          />
                        )}
                      />

                      {!UAE_COUNTRY_ID && selectedState?.value && (
                        <Autocomplete
                          id="district-select-demo"
                          sx={{ width: '100%' }}
                          options={optionDistrict}
                          autoHighlight
                          getOptionLabel={(option) => option.label}
                          onChange={handleAutocompleteChangeDistrict}
                          renderOption={(props, option) => (
                            <Box
                              component="li"
                              sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
                              {...props}
                            >
                              {option.label}
                            </Box>
                          )}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              required={!UAE_COUNTRY_ID}
                              label="District"
                              onChange={handleTextFieldChangeDistrict}
                              inputProps={{
                                ...params.inputProps,
                                autoComplete: 'new-password', // disable autocomplete and autofill
                              }}
                              size="small"
                            />
                          )}
                        />
                      )}
                      {selectedState?.label === 'Other' && (
                        <TextField
                          name="other_state"
                          label="Other State"
                          required
                          {...register('other_state', {
                            required: {
                              value: false,
                              message: 'Other State is required',
                            },
                          })}
                          error={!!errors.other_state}
                          helperText={errors?.other_state?.message}
                          sx={{ width: '100%', mb: 0.5 }}
                          size="small"
                          type="text"
                        />
                      )}
                    </Stack>
                  )}
                  {(selectedCountry?.label === 'Other' || selectedState?.label === 'Other') && (
                    <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                      {selectedState?.label !== 'Other' && (
                        <TextField
                          name="other_state"
                          label="Other State"
                          required
                          {...register('other_state', {
                            required: {
                              value: false,
                              message: 'Other State is required',
                            },
                          })}
                          error={!!errors.other_state}
                          helperText={errors?.other_state?.message}
                          sx={{ width: '100%', mb: 0.5 }}
                          size="small"
                          type="text"
                        />
                      )}

                      <TextField
                        name="other_district"
                        label="Other District"
                        required
                        {...register('other_district', {
                          required: {
                            value: false,
                            message: 'Other District is required',
                          },
                        })}
                        error={!!errors.other_district}
                        helperText={errors?.other_district?.message}
                        sx={{ width: '100%', mb: 0.5 }}
                        size="small"
                        type="text"
                      />
                    </Stack>
                  )}
                  {selectedDistrict?.label === 'Other' && (
                    <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                      <TextField
                        name="other_district"
                        label="Other District"
                        required
                        {...register('other_district', {
                          required: {
                            value: false,
                            message: 'Other District is required',
                          },
                        })}
                        error={!!errors.other_district}
                        helperText={errors?.other_district?.message}
                        sx={{ width: '100%', mb: 0.5 }}
                        size="small"
                        type="text"
                      />
                    </Stack>
                  )}
                </Stack>
                <Box
                  sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}
                  className="stepper-button"
                >
                  <Button
                    color="info"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{
                      mr: 1,
                      padding: '5px 20px',
                    }}
                    size="medium"
                    autoFocus
                    variant="outlined"
                  >
                    Back
                  </Button>
                  <Box sx={{ flex: '1 1 auto' }} />
                  {activeStep !== 2 && (
                    <Button
                      onClick={handleNext}
                      sx={{
                        backgroundColor: colors.green,
                        mr: 1,
                        color: 'white',
                        padding: '8px 25px',
                        '&:hover': {
                          backgroundColor: colors.green,
                        },
                      }}
                      size="medium"
                      color="info"
                      autoFocus
                    >
                      Next
                    </Button>
                  )}
                  {activeStep === 2 && (
                    <LoadingButton
                      sx={{
                        backgroundColor: colors.green,
                        color: 'white',
                        padding: '5px 20px',
                      }}
                      size="medium"
                      type="submit"
                      variant="contained"
                      color="info"
                      loading={loading}
                      autoFocus
                    >
                      Create
                    </LoadingButton>
                  )}
                </Box>
              </div>
            </Box>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
