import * as React from 'react';
import PropTypes from 'prop-types';
import ReactSelect from 'react-select';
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
  StepLabel,
  Typography,
  InputLabel,
  StepButton,
  DialogTitle,
  FormControl,
  StepContent,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { colors } from 'src/theme/colors';
// import HorizontalNonLinearStepper from './Stepper';
// components
import { getAllCountry } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { createPartner, getAllPartner } from 'src/server/api/partner';

CreatePartnerDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};
const steps = ['Partner ', 'Profile ', 'Address '];

export default function CreatePartnerDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const dispatch = useDispatch();

  const { loading, error, countryList, partnerTypesList, partnersList } = useSelector((state) => ({
    loading: state.partner.loading,
    error: state.partner.error,
    countryList: state.country.country,
    partnerTypesList: state.partnerType.partnerType,
    partnersList: state.partner.partner,
  }));

  console.log(countryList);

  // country
  const [country, setCountry] = useState('Search Country');
  const [selectedCountryId, setSelectedCountryId] = useState();
  const [countrySearchText, setCountrySearchText] = useState('');
  // partner type
  const [partnerType, setPartnerType] = useState('Search Partner Type');
  const [selectedPartnerTypeId, setSelectedPartnerTypeId] = useState();
  const [partnerTypeSearchText, setPartnerTypeSearchText] = useState('');
  // partner
  const [partner, setPartner] = useState('Search Partner ');
  const [selectedPartnerId, setSelectedPartnerId] = useState();
  const [partnerSearchText, setPartnerSearchText] = useState('');

  // stepper
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});

  const totalSteps = () => steps.length;
  const completedSteps = () => Object.keys(completed).length;
  const isLastStep = () => activeStep === totalSteps() - 1;

  const newLocal = completedSteps() === totalSteps();
  const allStepsCompleted = () => newLocal;

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has been completed
          steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step) => () => {
    setActiveStep(step);
  };

  const handleComplete = () => {
    const newCompleted = completed;
    newCompleted[activeStep] = true;
    setCompleted(newCompleted);
    handleNext();
  };
  // useEffect(() => {
  //   const credentials = {
  //     search: countrySearchText,
  //     dispatch,
  //   };
  //   dispatch(getAllSession(credentials));
  // }, [countrySearchText, dispatch]);
  // console.log({ active: isActive });
  // console.log({ deleted: isDeleted });
  console.log(selectedCountryId);
  // country
  function handlerFinalValueCountry(event) {
    setCountry(event.label);
    setSelectedCountryId(event.value);
  }
  const optionCountry = [
    {
      options: (countryList?.countrys || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersCountry = (textEntered) => {
    setCountrySearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: countrySearchText,
      dispatch,
      limit: '',
    };
    dispatch(getAllCountry(credentials));
  }, [countrySearchText, dispatch]);
  // partner type
  function handlerFinalValuePartnerType(event) {
    setPartnerType(event.label);
    setSelectedPartnerTypeId(event.value);
  }
  const optionPartnerType = [
    {
      options: (partnerTypesList?.partnerTypes || [])?.map((results) => ({
        label: results?.title,
        value: results?._id,
      })),
    },
  ];

  const handleEntersPartnerType = (textEntered) => {
    setPartnerTypeSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerTypeSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);

  // PARTNER
  function handlerFinalValuePartner(event) {
    setPartner(event.label);
    setSelectedPartnerId(event.value);
  }
  const optionPartner = [
    {
      options: (partnersList?.partners || [])?.map((results) => ({
        label: results?.name,
        value: results?._id,
      })),
    },
  ];

  const handleEntersPartner = (textEntered) => {
    setPartnerSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartner(credentials));
  }, [dispatch, partnerSearchText]);
  // partner-type
  useEffect(() => {
    const credentials = {
      page: '',
      search: partnerTypeSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);

  const {
    register,
    handleSubmit,
    control,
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
        head_partner: selectedPartnerId,
        partner_type: selectedPartnerTypeId,
        country: selectedCountryId,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    console.log(credentials.state);
    dispatch(createPartner(credentials));
  };

  console.log('title =>');
  console.log('data :', errors);

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        className="partner-type-modal"
      >
        <DialogTitle id="responsive-dialog-title" sx={{ position: ' ' }}>
          {'Create  Partner '}{' '}
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
            sx={{
              position: 'relative',
              left: '21rem',
              top: '0px',
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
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
            <Box sx={{ width: '100%' }}>
              <Stepper
                nonLinear
                activeStep={activeStep}
                sx={{ background: '#fff', zIndex: 99, position: 'relative' }}
              >
                {steps.map((label, index) => (
                  <Step key={label} completed={completed[index]}>
                    <StepButton color="inherit" onClick={handleStep(index)}>
                      {label}
                    </StepButton>
                  </Step>
                ))}
              </Stepper>

              <div className="step-wrapper">
                <Stack className={`step ${activeStep === 0 ? 'active' : 'inactive'}`}>
                  <Stack spacing={2} direction="row">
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
                          >
                            <MenuItem value="affiliate">Affiliate</MenuItem>
                            <MenuItem value="franchise">Franchise</MenuItem>
                            <MenuItem value="country_head">Country Head</MenuItem>
                            <MenuItem value="sub_head">Sub Head</MenuItem>
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Stack>
                  <Stack
                    spacing={2}
                    direction="row"
                    sx={{ marginBottom: '10px', flexDirection: 'column' }}
                  >
                    <Typography
                      gutterBottom
                      sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                    >
                      Select Partner Type
                    </Typography>
                    <ReactSelect
                      onInputChange={handleEntersPartnerType}
                      placeholder={partnerType}
                      value={partnerType}
                      options={optionPartnerType}
                      classNamePrefix="select2-selection"
                      onChange={(e) => handlerFinalValuePartnerType(e)}
                      type="text"
                      isLoading={loading}
                      menuPortalTarget={document.body}
                      styles={{
                        container: (base) => ({
                          ...base,
                          width: '100%',
                          marginLeft: '0px !important',
                        }),
                        valueContainer: (base) => ({ ...base, width: '100%' }),
                        menuPortal: (base) => ({
                          ...base,
                          // Set the width to 100%
                          borderRadius: '4px',
                          zIndex: 9999,
                        }),
                      }}
                    />
                  </Stack>
                  <Stack
                    spacing={2}
                    direction="row"
                    sx={{ marginBottom: '10px', flexDirection: 'column' }}
                  >
                    <Typography
                      gutterBottom
                      sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                    >
                      Select Head Partner
                    </Typography>
                    <ReactSelect
                      onInputChange={handleEntersPartner}
                      placeholder={partner}
                      value={partner}
                      options={optionPartner}
                      classNamePrefix="select2-selection"
                      onChange={(e) => handlerFinalValuePartner(e)}
                      type="text"
                      isLoading={loading}
                      menuPortalTarget={document.body}
                      styles={{
                        container: (base) => ({
                          ...base,
                          width: '100%',
                          marginLeft: '0px !important',
                        }),
                        valueContainer: (base) => ({ ...base, width: '100%' }),
                        menuPortal: (base) => ({
                          ...base,
                          // Set the width to 100%
                          borderRadius: '4px',
                          zIndex: 9999,
                        }),
                      }}
                    />
                  </Stack>
                  <Stack
                    spacing={2}
                    direction="row"
                    sx={{ marginBottom: '10px', flexDirection: 'column' }}
                  >
                    <Typography
                      gutterBottom
                      sx={{ fontSize: '12px', paddingBottom: '8px', paddingTop: '.25rem' }}
                    >
                      Select Country
                    </Typography>
                    <ReactSelect
                      onInputChange={handleEntersCountry}
                      placeholder={country}
                      value={country}
                      options={optionCountry}
                      classNamePrefix="select2-selection"
                      onChange={(e) => handlerFinalValueCountry(e)}
                      type="text"
                      isLoading={loading}
                      menuPortalTarget={document.body}
                      styles={{
                        container: (base) => ({
                          ...base,
                          width: '100%',
                          marginLeft: '0px !important',
                        }),
                        valueContainer: (base) => ({ ...base, width: '100%' }),
                        menuPortal: (base) => ({
                          ...base,
                          // Set the width to 100%
                          borderRadius: '4px',
                          zIndex: 9999,
                        }),
                      }}
                    />
                  </Stack>
                  <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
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
                  </Stack>
                </Stack>
                <Stack className={`step ${activeStep === 1 ? 'active' : 'inactive'}`}>
                  <Stack spacing={2} direction="row">
                    <TextField
                      name="name"
                      label="Name "
                      {...register('name', {
                        required: {
                          value: true,
                          message: 'name is required',
                        },
                        // required: { value: false, message: 'Phone is required' },
                        // maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                        // minLength: { value: 9, message: 'Phone number must be 9 characters' },
                      })}
                      error={!!errors.name}
                      helperText={errors?.name?.message}
                      sx={{ width: '100%', mb: 2 }}
                      size="small"
                      type="text"
                    />
                  </Stack>
                  <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                    <TextField
                      name="phone"
                      label="Phone "
                      {...register('phone', {
                        // required: {
                        //   value: false,
                        //   message: 'phone is required',
                        // },
                        required: { value: true, message: 'Phone is required' },
                        maxLength: { value: 15, message: 'Phone number must be 15 characters' },
                        minLength: { value: 9, message: 'Phone number must be 9 characters' },
                      })}
                      error={!!errors.phone}
                      helperText={errors?.phone?.message}
                      sx={{ width: '100%', mb: 2 }}
                      size="small"
                      type="number"
                    />
                    <TextField
                      name="email"
                      label="Email"
                      {...register('email', {
                        required: {
                          value: false,
                          message: 'email head is required',
                        },
                      })}
                      sx={{ width: '100%', mb: 2 }}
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
                      sx={{ width: '100%', mb: 2 }}
                      size="small"
                      type="text"
                    />
                  </Stack>
                </Stack>

                <Stack className={`step ${activeStep === 2 ? 'active' : 'inactive'}`}>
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
                    {/* <TextField
                        name="country"
                        label="Country"
                        {...register('country', {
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
                      /> */}
                  </Stack>
                </Stack>

                <Box
                  sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}
                  className="stepper-button"
                >
                  <Button
                    color="inherit"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{
                      backgroundColor: colors.green,
                      mr: 1,
                      color: 'white',
                      padding: '5px 20px',
                    }}
                    size="small"
                    autoFocus
                  >
                    Back
                  </Button>
                  <Box sx={{ flex: '1 1 auto' }} />
                  {activeStep !== 2 && (
                    <Button
                      onClick={handleNext}
                      // sx={{ mr: 1 }}
                      // eslint-disable-next-line react/jsx-no-duplicate-props
                      sx={{
                        backgroundColor: colors.green,
                        mr: 1,
                        color: 'white',
                        padding: '5px 20px',
                        '&:hover': {
                          // eslint-disable-next-line no-undef
                          backgroundColor: colors.green, // You can adjust the darkness level
                        },
                      }}
                      size="small"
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
                      size="small"
                      type="submit"
                      variant="contained"
                      color="info"
                      loading={loading}
                      autoFocus
                    >
                      Create
                    </LoadingButton>
                  )}
                  {/* <Button onClick={handleComplete}>Finish</Button>} */}
                </Box>
              </div>
            </Box>
            {/* <DialogActions sx={{ mt: 2 }}>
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
            </DialogActions> */}
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
