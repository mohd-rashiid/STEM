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
// @mui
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

// import { CountryCode } from '../../pickup-location/sections/CRUD/countryValues';

// components

import HighlightOffIcon from '@mui/icons-material/HighlightOff';

import { getAllMemberRoleList } from 'src/server/api/memberRole';
import { createMember, updateMemberDetails, checkMemberEmailValid } from 'src/server/api/member';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import RHFPhoneField from 'src/components/hook-form/phone-input-custom-new';

import { useDevice } from '../landingPage/hooks/useResponsive';

MemberDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenMemberId: PropTypes.func,
  isUpdate: PropTypes.object,
  sort: PropTypes.any,
};

export default function MemberDialog({ open, setOpen, sort, isUpdate, setOpenMemberId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  // school
  const [selectedMemberRole, setSelectedMemberRole] = useState('');
  const [memberRoleSearchText, setMemberRoleSearchText] = useState('');

  const [countryCode, setCountryCode] = useState('91');

  const { isMobile } = useDevice();

  console.log(isUpdate, 'isUpdate>>>>>>>');
  console.log(selectedMemberRole, 'selectedMemberRole>>>>>');
  const handleClose = () => {
    setOpen(false);
    setOpenMemberId({});
  };
  const dispatch = useDispatch();

  const { loading, memberRoles, isEmailValid } = useSelector((state) => ({
    loading: state.member.loading,
    error: state.member.error,
    memberRoles: state.memberRole.memberRoles,
    isEmailValid: state.member.isEmailValid,
  }));

  const FormSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.string(),
    country_code: Yup.string(),
    email: Yup.string(),
    is_active: Yup.boolean(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        name: isUpdate?.name || '',
        phone: isUpdate?.phone || '',
        country_code: isUpdate?.country_code || '',
        email: isUpdate?.email || '',
        is_active: isUpdate?.is_active || false,
        designation: isUpdate?.designation || '',
        address: isUpdate?.address || '',
      };
    }
    return {
      name: '',
      phone: '',
      country_code: '',
      email: '',
      is_active: false,
    };
  }, [
    isUpdate?._id,
    isUpdate?.name,
    isUpdate?.phone,
    isUpdate?.country_code,
    isUpdate?.email,
    isUpdate?.is_active,
    isUpdate?.designation,
    isUpdate?.address,
  ]);

  const methods = useForm({
    resolver: yupResolver(FormSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,

    // control,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const handleClear = () => {
    reset(defaultValues);
  };

  const onSubmit = handleSubmit(async (data) => {
    console.log(data, 'DDDAATTAAA');
    const createCredentials = {
      state: {
        ...data,
        country_code: countryCode,
        member_role: selectedMemberRole?.value,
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
      console.log(updateCredentials);

      dispatch(updateMemberDetails(updateCredentials));
    } else {
      console.log(createCredentials);
      dispatch(createMember(createCredentials));
    }
  });

  // member role
  const handleEntersMemberRole = (textEntered) => {
    setMemberRoleSearchText(textEntered);
  };
  useEffect(() => {
    const credentials = {
      page: '',
      search: memberRoleSearchText,
      dispatch,
      limit: '',
      sort: '',
    };
    dispatch(getAllMemberRoleList(credentials));
  }, [dispatch, memberRoleSearchText]);

  const handleMemberRoleAutocompleteChange = (e, newValue) => {
    setSelectedMemberRole(newValue || '');
  };
  const optionMemberRole = [
    { label: 'All', value: '' },
    ...(memberRoles?.memberRoles || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];
  useEffect(() => {
    if (isUpdate?._id) {
      setSelectedMemberRole({
        label: isUpdate.member_role?.title,
        value: isUpdate.member_role?._id,
      });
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
  console.log('isEmailValid', isEmailValid);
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
          {isUpdate?._id ? 'Update Member' : 'Create Member'}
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
                  {/* <Autocomplete
                    id="memberRole-select-demo"
                    options={optionMemberRole}
                    autoHighlight
                    size="small"
                    className="small-select"
                    getOptionLabel={(option) => option.label}
                    defaultValue={
                      selectedMemberRole?.value
                        ? selectedMemberRole
                        : {
                            label: 'select member role...',
                            value: '',
                          }
                    }
                    onChange={handleMemberRoleAutocompleteChange}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Member Role"
                        onChange={handleEntersMemberRole}
                        inputProps={{
                          ...params.inputProps,
                          autoComplete: 'new-password',
                        }}
                      />
                    )}
                  /> */}
                  <Autocomplete
                    id="memberRole-select-demo"
                    options={optionMemberRole}
                    autoHighlight
                    size="small"
                    required
                    className="small-select"
                    getOptionLabel={(option) => option.label || ''}
                    value={
                      selectedMemberRole?.value !== undefined
                        ? selectedMemberRole
                        : { label: 'select member role...', value: '' }
                    }
                    onChange={handleMemberRoleAutocompleteChange}
                    renderOption={(props, option) => (
                      <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                        {option?.label}
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Member Role"
                        onChange={handleEntersMemberRole}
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
                  name="designation"
                  label="Designation"
                  type="string"
                  placeholder="Designation"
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
            </Stack>{' '}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
