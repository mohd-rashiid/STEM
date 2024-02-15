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
import { useGetRoles } from 'src/hooks/useHandleSessions';

import { colors } from 'src/theme/colors';
// components
import { getAllCountry } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { createPartner, getAllPartner } from 'src/server/api/partner';

CreatePartnerDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};
const steps = ['Partner ', 'Profile ', 'Address '];

export default function CreatePartnerDialog({ open, setOpen }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();

  const dispatch = useDispatch();

  const {
    loading,
    countryList,
    partnerTypesList,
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
  }));

  console.log(partnerDetails);

  // country
  const [selectedCountry, setSelectedCountry] = useState();
  const [searchCountryText, setSearchCountryText] = useState('');
  // state
  const [selectedState, setSelectedState] = useState('');
  const [searchValueState, setSearchValueSate] = useState('');

  // district
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchValueDistrict, setSearchValueDistrict] = useState('');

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
  const [completed] = React.useState({});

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

  // const handleComplete = () => {
  //   const newCompleted = completed;
  //   newCompleted[activeStep] = true;
  //   setCompleted(newCompleted);
  //   handleNext();
  // };
  // useEffect(() => {
  //   const credentials = {
  //     search: countrySearchText,
  //     dispatch,
  //   };
  //   dispatch(getAllSession(credentials));
  // }, [countrySearchText, dispatch]);
  // console.log({ active: isActive });
  // console.log({ deleted: isDeleted });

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

    console.log('partnerTypeSearchText', partnerTypeSearchText);

    dispatch(getAllPartnerType(credentials));
  }, [dispatch, partnerTypeSearchText]);

  // PARTNER
  function handlerFinalValuePartner(event) {
    setPartner(event.label);
    setSelectedPartnerId(event.value);
  }

  console.log(partnersList);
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
  }, [dispatch, partnerSearchText, role]);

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
    watch,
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
        country: selectedCountry?.value || partnerDetails?.country?._id,
        address: {
          ...formData?.address,
          pincode: parseInt(formData?.address?.pincode, 10),

          state: selectedState,
          district: selectedDistrict,
        },
      },
      dispatch,
      handleClose,
      handleClear,
    };

    console.log(credentials.state);
    dispatch(createPartner(credentials));
  };

  const { type } = watch();
  console.log(selectedCountry?.value);
  // state1
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueState,
      limit: 10,
      dispatch,
      countryId: selectedCountry?.value || partnerDetails?.country?._id,
    };

    dispatch(getAllState(credentials));
  }, [dispatch, partnerDetails?.country?._id, searchValueState, selectedCountry]);

  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedState(newValue?.value || '');
  };
  const handleTextFieldChangeState = (event) => {
    setSearchValueSate(event.target.value);
  };
  const optionState = [
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  // district
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueDistrict,
      limit: 10,
      dispatch,
      stateId: selectedState,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedState]);

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrict(newValue?.value || '');
  };
  const handleTextFieldChangeDistrict = (event) => {
    setSearchValueDistrict(event.target.value);
  };

  const optionDistrict = [
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  const DefaultValueCountry = selectedCountry
    ? { label: selectedCountry.label, value: selectedCountry.value }
    : {
        label: 'select Country',
        value: '',
      };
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
                  <Stack direction="row">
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
                          >
                            <MenuItem value="affiliate">Affiliate</MenuItem>
                            <MenuItem value="franchise">Learning Center</MenuItem>
                            {role === 'admin' && <MenuItem value="country_head">Partner</MenuItem>}
                            <MenuItem value="sub_head">Sub Partner</MenuItem>
                          </Select>
                        )}
                      />
                    </FormControl>
                  </Stack>
                  {type === 'sub_head' && (
                    <>
                      <Stack direction="row" sx={{ marginBottom: '10px', flexDirection: 'column' }}>
                        <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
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
                              borderRadius: '4px',
                              zIndex: 9999,
                            }),
                          }}
                        />
                      </Stack>
                      <Stack direction="row" sx={{ marginBottom: '10px', flexDirection: 'column' }}>
                        <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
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
                              borderRadius: '4px',
                              zIndex: 9999,
                            }),
                          }}
                        />
                      </Stack>
                    </>
                  )}

                  {role === 'super_admin' && (
                    <Stack direction="row" sx={{ marginBottom: '10px', flexDirection: 'column' }}>
                      {/* <Typography gutterBottom sx={{ fontSize: '12px', paddingTop: '.25rem' }}>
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
                            borderRadius: '4px',
                            zIndex: 9999,
                          }),
                        }}
                      /> */}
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
                        value={DefaultValueCountry}
                        defaultValue={DefaultValueCountry}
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
                            size="small"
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
                  <Stack spacing={2} direction="row" sx={{ marginTop: '1rem' }}>
                    <Autocomplete
                      id="state-select-demo"
                      sx={{ width: '100%' }}
                      options={optionState}
                      autoHighlight
                      getOptionLabel={(option) => option.label}
                      onChange={handleAutocompleteChangeState}
                      renderOption={(props, option) => (
                        <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                          {option.label}
                        </Box>
                      )}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="State"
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

                    <Autocomplete
                      id="district-select-demo"
                      sx={{ width: '100%' }}
                      options={optionDistrict}
                      autoHighlight
                      getOptionLabel={(option) => option.label}
                      onChange={handleAutocompleteChangeDistrict}
                      renderOption={(props, option) => (
                        <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                          {option.label}
                        </Box>
                      )}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          required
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
                  </Stack>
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
