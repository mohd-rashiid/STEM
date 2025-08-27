import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import DoneIcon from '@mui/icons-material/Done';
import { useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  Box,
  Grid,
  Stack,
  Dialog,
  Button,
  Divider,
  TextField,
  IconButton,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
} from '@mui/material';

import HighlightOffIcon from '@mui/icons-material/HighlightOff';

import { getAllMemberRoleList } from 'src/server/api/memberRole';
import { createMember, updateMemberDetails, checkMemberEmailValid } from 'src/server/api/member';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import RHFPhoneField from 'src/components/hook-form/phone-input-custom-new';

import { useDevice } from '../landingPage/hooks/useResponsive';

LearningCenterDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenLearningCenterId: PropTypes.func,
  isUpdate: PropTypes.object,
  sort: PropTypes.any,
};

export default function LearningCenterDialog({
  open,
  setOpen,
  sort,
  isUpdate,
  setOpenLearningCenterId,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedMemberRole, setSelectedMemberRole] = useState(null);
  const [memberRoleSearchText, setMemberRoleSearchText] = useState('');
  const [countryCode, setCountryCode] = useState('91');
  const { isMobile } = useDevice();

  const handleClose = () => {
    setOpen(false);
    setOpenLearningCenterId({});
  };
  const dispatch = useDispatch();

  const { loading, memberRoles, isEmailValid } = useSelector((state) => ({
    loading: state.member.loading,
    error: state.member.error,
    memberRoles: state.memberRole.memberRoles,
    isEmailValid: state.member.isEmailValid,
  }));
  const [searchValueCountry, setSearchValueCountry] = useState('');
  const [selectedCountryId, setSelectedCountryId] = useState({
    label: '',
    value: '',
  });
const [searchValueState, setSearchValueSate] = useState('');
  const [selectedStateId, setSelectedStateId] = useState({
    label: '',
    value: '',
  });
  const [searchValueDistrict, setSearchValueDistrict] = useState('');
  const [selectedDistrictId, setSelectedDistrictId] = useState({
    label: '',
    value: '',
  });

  const [selectedTaluk, setSelectedTaluk] = useState({
    label: '',
    value: '',
  });
  const [searchTextTaluk, setSearchvalueTaluk] = useState('');


  const defaultCountry = useMemo(
      () => ({
        label: isUpdate?.address?.country?.name || '',
        value: isUpdate?.address?.country?._id || '',
      }),
      [isUpdate]
    );

    const defaultState = useMemo(
      () => ({
        label: isUpdate?.address?.state?.name || '',
        value: isUpdate?.address?.state?._id || '',
      }),
      [isUpdate]
    );
  
    const defaultDistrict = useMemo(
      () => ({
        label: isUpdate?.address?.district?.name || '',
        value: isUpdate?.address?.district?._id || '',
      }),
      [isUpdate]
    );
  
    const defaultTaluk = useMemo(
      () => ({
        label: isUpdate?.address?.taluk?.name || '',
        value: isUpdate?.address?.taluk?._id || '',
      }),
      [isUpdate]
    );
  const FormSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.string(),
    country_code: Yup.string(),
    email: Yup.string(),
    is_active: Yup.boolean(),
    available_space: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string().required('address is required'),
      address_line2: Yup.string(),
      pincode: Yup.number().required('Pincode is required'),
      country: Yup.object().shape({ label: Yup.string(), value: Yup.string() }),
      state: Yup.object().shape({ label: Yup.string(), value: Yup.string() }),
      district: Yup.object().shape({ label: Yup.string(), value: Yup.string() }),
      taluk: Yup.object().shape({ label: Yup.string(), value: Yup.string() }),
    }),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        name: isUpdate?.name || '',
        phone: isUpdate?.phone || '',
        country_code: isUpdate?.country_code || '',
        email: isUpdate?.email || '',
        is_active: isUpdate?.is_active || false,
        available_space: isUpdate?.available_space || '',
           address: {
        address_line1: isUpdate?.address?.address_line1,
        address_line2: isUpdate?.address?.address_line2,
        pincode: isUpdate?.address?.pincode,
                country: defaultCountry || null,

        state: defaultState || null,
        district: defaultDistrict || null,
        taluk: defaultTaluk || null,
      },
      };
    }
    return {
      name: '',
      phone: '',
      country_code: '',
      email: '',
      is_active: false,
    };
  }, [isUpdate?._id, isUpdate?.name, isUpdate?.phone, isUpdate?.country_code, isUpdate?.email, isUpdate?.is_active, isUpdate?.available_space, isUpdate?.address?.address_line1, isUpdate?.address?.address_line2, isUpdate?.address?.pincode, defaultCountry, defaultState, defaultDistrict, defaultTaluk]);

  const methods = useForm({
    resolver: yupResolver(FormSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const handleClear = () => {
    reset(defaultValues);
  };
  useEffect(() => {
    setSelectedCountryId({
      label: isUpdate?.address?.country?.name || '',
      value: isUpdate?.address?.country?._id || '',
    });
    setSelectedStateId({
      label: isUpdate?.address?.state?.name || '',
      value: isUpdate?.address?.state?._id || '',
    });
    setSelectedDistrictId({
      label: isUpdate?.address?.district?.name || '',
      value: isUpdate?.address?.district?._id || '',
    });
    setSelectedTaluk({
      label: isUpdate?.address?.taluk?.name || '',
      value: isUpdate?.address?.taluk?._id || '',
    });
   
  }, [isUpdate]);
  const onSubmit = handleSubmit(async (data) => {
    const createCredentials = {
      state: {
        ...data,
        country_code: countryCode,
        member_role: selectedMemberRole?.value,
           address: {
        ...data.address,
        country:selectedCountryId?.value||null,
        state:  selectedStateId?.value || null,
        district:  selectedDistrictId?.value || null,
        taluk:  selectedTaluk?.value || null,
      },
      },
      dispatch,
      handleClose,
      handleClear,
      sort,
    };

    const updateCredentials = {
      state: {
        ...data,
        country_code: countryCode,
        member_role: selectedMemberRole?.value,
      },
      memberId: isUpdate?._id,
      sort,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateMemberDetails(updateCredentials));
    } else {
      dispatch(createMember(createCredentials));
    }
  });

  // Member role search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      const credentials = {
        page: '',
        search: memberRoleSearchText,
        dispatch,
        limit: 10,
        sort: 'active',
      };
      dispatch(getAllMemberRoleList(credentials));
    }, 300);

    return () => clearTimeout(timer);
  }, [dispatch, memberRoleSearchText]);

  const handleMemberRoleInputChange = (event, value) => {
    setMemberRoleSearchText(value);
  };

  const handleMemberRoleChange = (event, newValue) => {
    setSelectedMemberRole(newValue);
  };

  const optionMemberRole = [
    ...(memberRoles?.memberRoles || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    if (isUpdate?._id && isUpdate.member_role) {
      setSelectedMemberRole({
        label: isUpdate.member_role.title,
        value: isUpdate.member_role._id,
      });
    } else {
      setSelectedMemberRole(null);
    }
  }, [isUpdate]);

  const email = watch('email');
  useEffect(() => {
    if (email && email !== isUpdate?.email) {
      const createCredentials = {
        state: {
          email,
        },
        dispatch,
      };
      dispatch(checkMemberEmailValid(createCredentials));
    }
  }, [dispatch, email, isUpdate?.email]);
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
      search: searchValueState,
      limit: 10,
      dispatch,
      countryId: selectedCountryId?.value,
    };
    dispatch(getAllState(credentials));
  }, [dispatch, searchValueState, selectedCountryId]);

  // district
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueDistrict,
      limit: 10,
      dispatch,
      stateId: selectedStateId?.value,
    };
    dispatch(getAllDistrict(credentials));
  }, [dispatch, searchValueDistrict, selectedStateId?.value]);

    // sate
  const optionState = [
    ...(stateList?.states || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  // district
  const optionDistrict = [
    ...(districtList?.districts || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];
  const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedStateId({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleAutocompleteChangeDistrict = (_, newValue) => {
    setSelectedDistrictId({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };
    const handleAutocompleteChangeState = (_, newValue) => {
    setSelectedDistrictId({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchTextTaluk,
      dispatch,
      limit: 10,
      district: selectedDistrictId?.value,
    };
    dispatch(getAllTaluk(credentials));
  }, [dispatch, searchTextTaluk, selectedDistrictId?.value]);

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

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{ position: 'absolute', top: 0, right: 0, m: 1 }}
        >
          <CloseIcon sx={{ fontSize: '20px' }} />
        </IconButton>
        <DialogTitle id="responsive-dialog-title" sx={{ pb: 0 }}>
          {isUpdate?._id ? 'Update Learning Center' : 'Create Learning Center'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            <Grid container maxWidth="xl" spacing={2} mt={0}>
              <Grid xs={6} md={6} item>
                <RHFTextField
                  name="name"
                  required
                  label="Name"
                  type="string"
                  placeholder="Name"
                  size="small"
                />
              </Grid>
              <Grid xs={6} md={6} item>
                <RHFTextField
                  name="email"
                  label="Email"
                  type="email"
                  required
                  disabled={isUpdate?._id}
                  placeholder="Email"
                  size="small"
                />
                <Stack sx={{}}>
                  {email?.length >= 6 && !isUpdate?._id && (
                    <Stack sx={{ my: 0.2 }}>
                      {!isEmailValid?.exists ? (
                        <Typography
                          variant="caption"
                          pl={1}
                          display="flex"
                          alignItems="start"
                          color="green"
                          gap={0.3}
                          pt={0.2}
                        >
                          <DoneIcon sx={{ fontSize: 15 }} />
                          Verified
                        </Typography>
                      ) : (
                        <Typography
                          variant="caption"
                          pl={1}
                          display="flex"
                          alignItems="center"
                          sx={{ color: '#B20000' }}
                          gap={0.5}
                          pt={0.2}
                          fontWeight={600}
                        >
                          <HighlightOffIcon sx={{ fontSize: 15 }} />
                          Code is Invalid
                        </Typography>
                      )}
                    </Stack>
                  )}
                </Stack>
              </Grid>
              <Grid item xs={6} md={6}>
                <Stack spacing={1.5} className="member">
                  <Autocomplete
                    id="memberRole-select-demo"
                    options={optionMemberRole}
                    autoHighlight
                    size="small"
                    required
                    className="small-select"
                    getOptionLabel={(option) => option.label || ''}
                    value={selectedMemberRole}
                    onChange={handleMemberRoleChange}
                    onInputChange={handleMemberRoleInputChange}
                    inputValue={memberRoleSearchText}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Member Role"
                        inputProps={{
                          ...params.inputProps,
                          autoComplete: 'new-password',
                        }}
                      />
                    )}
                  />
                </Stack>
              </Grid>

              <Grid xs={6} md={6} item>
                <RHFTextField
                  name="available_space"
                  label="Available Space"
                  type="string"
                  placeholder="Available Space"
                  size="small"
                />
              </Grid>

              <Grid xs={12} my={1} item>
                <Divider />
              </Grid>

              <Grid item xs={12} md={6} lg={6} sm={6} pl={2}>
                <RHFPhoneField
                  name="phone"
                  label="Phone Number"
                  required
                  type="number"
                  size="small"
                  countryCode={countryCode}
                  setCountryCode={setCountryCode}
                />
              </Grid>

              <Grid item xs={12}>
                <Stack>
                  <RHFTextField
                    name="address"
                    label="Address"
                    type="string"
                    placeholder="Enter your address"
                    size="small"
                    rows={5}
                    multiline
                  />
                </Stack>
              </Grid>
            </Grid>
            <Stack sx={{}}>
              <Stack
                sx={{
                  mb: isMobile ? 3 : 2,
                  mt: 2,
                  width: '100%',
                  spacing: 2,
                }}
                flexDirection="row"
                alignItems="center"
              >
                <Button
                  variant="outlined"
                  color="inherit"
                  size="small"
                  sx={{ marginLeft: 'auto' }}
                  onClick={() => handleClose()}
                >
                  Cancel
                </Button>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  size="small"
                  loading={isSubmitting || loading}
                  sx={{
                    color: 'white',
                    ml: 2,
                    backgroundColor: '#FDA92D',
                    '&:hover': { backgroundColor: '#e6951e' },
                  }}
                  color="warning"
                >
                  {isUpdate?._id ? 'Update ' : 'Create '}
                </LoadingButton>
              </Stack>
            </Stack>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
