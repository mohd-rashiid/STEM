import * as Yup from 'yup';
import * as React from 'react';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import parsePhoneNumberFromString, { getCountryCallingCode } from 'libphonenumber-js';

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
  Switch,
  Stepper,
  MenuItem,
  TextField,
  Typography,
  StepButton,
  DialogTitle,
  Autocomplete,
  DialogContent,
} from '@mui/material';

// import HorizontalNonLinearStepper from './Stepper';
import { useGetRoles, useGetEncryptLocalData } from 'src/hooks/useHandleSessions';

import { colors } from 'src/theme/colors';
import { getAllTaluk } from 'src/server/api/taluk';
// components
import { getAllCountry } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getAllState, getAllDistrict } from 'src/server/api/address';
import { createPartner, getAllPartner } from 'src/server/api/partner';

import FormProvider from 'src/components/hook-form/form-provider';
import { RHFSelect, RHFTextField } from 'src/components/hook-form';
import { RHFPhoneInput } from 'src/components/hook-form/rhf-phone-input';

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
    talukList,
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
    talukList: state.taluk.taluk,
  }));

  console.log('partnerdiltes', partnerDetails);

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

  const [selectedTaluk, setSelectedTaluk] = useState({
    label: '',
    value: '',
  });

  const [searchTextTaluk, setSearchvalueTaluk] = useState('');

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
  const [selectedCode, setSelectedCode] = useState('91');

  const PartnerSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.string(),
    country_code: Yup.string(),
    email: Yup.string().email(),
    qualification: Yup.string(),
    type: Yup.string(),
    country: Yup.object().shape({
      label: Yup.string(),
      value: Yup.string(),
    }),
    other_country: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string().required('address is required'),
      address_line2: Yup.string(),
      pincode: Yup.number().required('Pincode is required'),
      state: Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      }),
      district: Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      }),
      taluk: Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      }),
      other_state: Yup.string(),
      other_district: Yup.string(),
    }),
  });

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

  const defaultValues = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',
      qualification: '',
      type: '',
      country: {},
      other_country: '',
      address: {
        address_line1: '',
        address_line2: '',
        pincode: '',
        state: {},
        district: {},
        taluk: {},
        other_state: '',
        other_district: '',
      },
    }),
    []
  );

  useEffect(() => {
    setSelectedCountry({
      label: partnerDetails?.findPartner?.country?.name || '',
      value: partnerDetails?.findPartner?.country?._id || '',
    });
  }, [partnerDetails]);

  const methods = useForm({
    resolver: yupResolver(PartnerSchema),
    defaultValues,
  });

  const {
    reset,
    watch,
    handleSubmit,
    formState: { errors },
  } = methods;

  const { type } = watch();

  // const typeValue = type === 'affiliate' ? '' : type;

  const handleClear = () => {
    reset();
  };

  const handlePhoneInputChange = (value, inputName) => {
    const country_code = getCountryCallingCode(value);
    setSelectedCode(country_code);
  };

  const onSubmit = handleSubmit(async (formData) => {
    const credentials = {
      state: {
        ...formData,
        phone: parsePhoneNumberFromString(formData?.phone)?.nationalNumber,
        country_code: selectedCode,
        head_partner: selectedPartner?.value || isHeadPartner || null,
        partner_type: selectedPartnerType?.value || null,
        // country: selectedCountry?.value || partnerDetails?.findPartner?.country?._id || null,
        country:
          selectedCountry?.label === 'Other'
            ? null
            : selectedCountry?.value || partnerDetails?.findPartner?.country?._id || null,
        other_country: selectedCountry?.value ? '' : formData?.other_country,
        address: {
          ...formData?.address,
          pincode: parseInt(formData?.address?.pincode, 10),
          state: selectedCountry?.label === 'Other' ? null : selectedState?.value || null,
          district: selectedCountry?.label === 'Other' ? null : selectedDistrict?.value || null,
          taluk: selectedCountry?.label === 'Other' ? null : selectedTaluk?.value || null,
          other_state: selectedCountry?.label !== 'Other' ? '' : formData?.address?.other_state,
          other_district:
            selectedCountry?.label !== 'Other' ? '' : formData?.address?.other_district,
        },
      },
      dispatch,
      handleClose,
      handleClear,
      identifier,
    };

    console.log('form datas', credentials);

    // console.log('credentials', credentials);
    dispatch(createPartner(credentials));
  });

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

  const otherCountry = watch('other_country');

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchTextTaluk,
      dispatch,
      limit: 10,
      district: selectedDistrict?.value,
    };
    dispatch(getAllTaluk(credentials));
  }, [dispatch, selectedState.value, selectedDistrict.value, searchTextTaluk]);

  const handleAutocompleteChangeTaluk = (_, newValue) => {
    setSelectedTaluk({
      label: newValue?.label || '',
      value: newValue?.value || '',
    });
  };
  const handleTextFieldChangeTaluk = (event) => {
    setSearchvalueTaluk(event.target.value);
  };

  const optionTaluk = [
    ...(talukList?.taluks || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  const renderPartner = (
    <Stack>
      {role === 'super_admin' && (
        <>
          <Stack mb={2}>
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
              onChange={(e, values) => setSelectedCountry(values)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Country"
                  // name="head_partner_type"
                  required={!otherCountry}
                  onChange={(e) => setSearchCountryText(e.target.value)}
                  inputProps={{
                    ...params.inputProps,
                  }}
                />
              )}
            />
          </Stack>
          {selectedCountry?.label === 'Other' && (
            <Stack direction="row" sx={{ marginBottom: '10px', flexDirection: 'column' }}>
              <RHFTextField
                label="Other Country"
                required={!selectedCountry?.value}
                name="other_country"
                type="text"
                placeholder="Other Country"
              />
            </Stack>
          )}
        </>
      )}
      <Stack mb={2}>
        <RHFSelect name="type" label="Type">
          <MenuItem value="affiliate">Affiliate</MenuItem>
          <MenuItem value="franchise">Learning Center</MenuItem>
          {role === 'super_admin' && <MenuItem value="country_head">Partner</MenuItem>}
          <MenuItem value="sub_head">Sub Partner</MenuItem>
        </RHFSelect>
      </Stack>
      {role === 'partner' && (
        <Stack mb={2} direction="row" alignItems="center">
          <Typography variant="subtitle1">Directly under me</Typography>
          <Switch
            value={partnerDetails?.findPartner?._id}
            onChange={(e) => handleChangeHeadPartner(e)}
          />
        </Stack>
      )}
      {(type === 'sub_head' || type === 'country_head') && (
        <Stack mb={2}>
          <Autocomplete
            id="partnerType-select-demo"
            options={optionPartnerType}
            autoHighlight
            // className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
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
          <Stack mb={2}>
            <Autocomplete
              id="partner-select-demo"
              options={optionPartner}
              autoHighlight
              // className="small-select"
              getOptionLabel={(option) => option.label}
              onChange={handlePartnerAutocompleteChange}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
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
    </Stack>
  );

  const renderProfile = (
    <Stack spacing={2}>
      <RHFTextField label="Name" required name="name" type="text" placeholder="Name" />
      <RHFPhoneInput
        name="phone"
        label="Phone"
        placeholder="Enter Phone"
        setSelectedCode={(value) => handlePhoneInputChange(value, 'phone')}
      />
      <RHFTextField label="Email" required name="email" type="email" placeholder="Email" />
      <RHFTextField
        label="Qualification"
        name="qualification"
        type="text"
        placeholder="Qualification"
      />
    </Stack>
  );

  const renderAddress = (
    <Stack spacing={2}>
      <RHFTextField
        label="Address Line 1"
        required
        name="address.address_line1"
        type="text"
        placeholder="Address Line 1"
        multiline
        rows={4}
      />
      <RHFTextField
        label="Address Line 2"
        name="address.address_line2"
        type="text"
        placeholder="Address Line 2"
        multiline
        rows={1}
      />
      <RHFTextField
        label="Pincode"
        required
        name="address.pincode"
        type="text"
        placeholder="Pincode"
      />
      {partnerDetails?.country?.name && (
        <RHFTextField
          label="Country"
          required
          name="country"
          type="text"
          placeholder="Country"
          disabled
        />
      )}
      {selectedCountry?.value && (
        <Stack spacing={2} direction="row">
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
                label="State/Emirates/Province"
                required={selectedCountry?.value && !UAE_COUNTRY_ID}
                onChange={handleTextFieldChangeState}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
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
                <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                  {option.label}
                </Box>
              )}
              renderInput={(params) => (
                <TextField
                  {...params}
                  required={selectedCountry?.value && !UAE_COUNTRY_ID}
                  label="District"
                  onChange={handleTextFieldChangeDistrict}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password',
                  }}
                />
              )}
            />
          )}
        </Stack>
      )}

      {selectedDistrict?.value && (
        <Stack sx={{ flexDirection: 'row', gap: '5px' }}>
          <Autocomplete
            id="taluk-select-demo"
            sx={{ width: !UAE_COUNTRY_ID ? '50%' : '100%' }}
            options={optionTaluk}
            autoHighlight
            value={selectedTaluk}
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChangeTaluk}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option.label}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Taluk"
                required={selectedCountry?.value && !UAE_COUNTRY_ID}
                name="address.taluk"
                onChange={handleTextFieldChangeTaluk}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack>
      )}

      {selectedCountry?.label === 'Other' && (
        <Stack spacing={2} direction="row">
          <RHFTextField
            label="Other State/Emirates/Province"
            name="address.other_state"
            type="text"
            placeholder="Other State/Emirates/Province"
          />
          <RHFTextField
            label="Other District"
            name="address.other_district"
            type="text"
            placeholder="Other District"
          />
        </Stack>
      )}
    </Stack>
  );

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
          <FormProvider methods={methods} onSubmit={onSubmit}>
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
                  {renderPartner}
                </Stack>

                <Stack className={`step ${activeStep === 1 ? 'active' : 'inactive'}`}>
                  {renderProfile}
                </Stack>

                <Stack className={`step ${activeStep === 2 ? 'active' : 'inactive'}`}>
                  {renderAddress}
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
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
