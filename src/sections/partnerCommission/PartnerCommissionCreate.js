import PropTypes from 'prop-types';
import * as Yup from 'yup';

import { useForm } from 'react-hook-form';
import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { yupResolver } from '@hookform/resolvers/yup';
// @mui
import {
  Stack,
  Alert,
  Dialog,
  TextField,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Autocomplete,
  Card,
  Box,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
// components
import { colors } from 'src/theme/colors';
import { clearEnquiryError } from 'src/server/store/enquiry';
import { createCountry, getAllCountries, updateCountryDetails } from 'src/server/api/country';
import { useSnackbar } from 'src/components/snackbar';

import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';
import {
  createPartnerCommission,
  updatePartnerCommissionDetails,
} from 'src/server/api/partnerCommission';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { getAllState } from 'src/server/api/address';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { parseInt } from 'lodash';

CreatePartnerCommissionDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenCountryId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreatePartnerCommissionDialog({
  open,
  setOpen,
  isUpdate,
  setOpenCountryId,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setOpenCountryId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const { loading, error, countryList, stateList, partnerTypesList } = useSelector((state) => ({
    loading: state.country.loading,
    countryList: state.country.country,
    error: state.country.error,
    stateList: state.address.state,
    partnerTypesList: state.partnerType.partnerType.response,
  }));
  console.log(partnerTypesList);
  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [searchValue, setSearchValue] = useState('');
  // partner type
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [searchValuePartnerType, setSearchValuePartnerType] = useState('');

  const [type, setType] = useState('');
  console.log(selectedCountry);
  console.log(searchValue);
  console.log(selectedPartnerType);
  console.log(searchValuePartnerType);
  const defaultPartnertype = useMemo(
    () => ({
      label: isUpdate?.partner_type?.title,
      value: isUpdate?.partner_type?._id,
    }),
    [isUpdate]
  );

  const defaultCountry = useMemo(
    () => ({
      label: isUpdate?.country?.name,
      value: isUpdate?.country?._id,
    }),
    [isUpdate]
  );
  // const initial = {
  //   country_code: '',
  //   currency: '',
  //   currency_symbol: '',
  //   name: '',
  // };
  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  //   reset,
  // } = useForm({
  //   defaultValues: initial,
  // });

  // console.log(isUpdate?._id);
  // const handleClear = () => {
  //   reset(initial);
  // };
  // useEffect(() => {
  //   if (isUpdate?._id) {
  //     reset({
  //       country_code: isUpdate?.country_code,
  //       currency: isUpdate?.currency,
  //       currency_symbol: isUpdate?.currency_symbol,
  //       name: isUpdate?.name,
  //     });
  //   } else {
  //     reset({
  //       country_code: '',
  //       currency: '',
  //       currency_symbol: '',
  //       name: '',
  //     });
  //   }
  // }, [reset, isUpdate]);

  // console.log(isUpdate);

  // const onSubmit = async (formData, e) => {
  //   console.log(formData);
  //   e?.preventDefault();
  //   // const credentials = {
  //   //   state: formData,
  //   //   dispatch,
  //   //   handleClose,
  //   // };
  //   const credentialsCreate = {
  //     state: { ...formData },
  //     dispatch,
  //     handleClose,
  //     handleClear,
  //     // Other create-specific properties...
  //   };

  //   if (isUpdate?._id) {
  //     const credentialsUpdate = {
  //       state: {
  //         ...formData,
  //         //  flag_image: imagesPreview.length > 0 ? imagesPreview[0] : null
  //       },
  //       countryId: isUpdate?._id,
  //       dispatch,
  //       handleClose,
  //       handleClear,
  //       // Other update-specific properties...
  //     };

  //     dispatch(updateCountryDetails(credentialsUpdate));
  //   } else {
  //     delete credentialsCreate.state.status;
  //     dispatch(createCountry(credentialsCreate));
  //   }
  // };

  const RegisterSchoolSchema = Yup.object().shape({
    country: Yup.object(),
    partner_type: Yup.object(),
    commission_percentage: Yup.string(),
    type: Yup.string(),
  });

  // const defaultValues = useMemo(
  //   () => ({
  //     country: '',
  //     partner_type: '',
  //     commission_percentage: '',
  //     type: '',
  //   }),
  //   []
  // );
  console.log(isUpdate?.type);
  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        // country: isUpdate?.country_code || '',
        // partner_type: isUpdate?.partner_type || '',
        commission_percentage: isUpdate?.commission_percentage || '',
        setType: isUpdate?.type || '',
        partner_type: defaultPartnertype || {},
        country: defaultCountry || {},
      };
    } else
      return {
        partner_type: {},
        country: {},
        commission_percentage: '',
        type: '',
      };
  }, [
    defaultCountry,
    defaultPartnertype,
    isUpdate?._id,
    isUpdate?.commission_percentage,
    isUpdate?.type,
  ]);

  useEffect(() => {
    if (isUpdate) {
      setSelectedCountry(isUpdate?.country?._id);
      setSelectedPartnerType(isUpdate?.district?._id);
      setType(isUpdate?.type);
    }else{
      setSelectedCountry('');
      setSelectedPartnerType('');
    }
  }, [isUpdate]);
  // useEffect(() => {
  //   if (isUpdate?.status) {
  //     setSelectedPartnerType(isUpdate?.country);
  //     setSearchValuePartnerType(isUpdate?.partner_type);
  //     // setType(isUpdate?.type);
  //   }
  // }, [isUpdate]);
  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
    defaultValues,
  });

  const {
    reset,
    control,
    watch,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  console.log(errors);
  const handleClear = () => {
    reset(defaultValues);
  };
  // const onSubmit = handleSubmit(async (data) => {
  //   const credentials = {
  //     state: {
  //       // ...data,
  //       country: selectedCountry,
  //       partner_type: selectedPartnerType,
  //       type: type,
  //       commission_percentage: parseInt(data?.commission_percentage),
  //     },

  //     reset,
  //     enqueueSnackbar,
  //     // openDialog,
  //   };
  //   dispatch(createPartnerCommission(credentials));
  //   handleClose();
  //   handleClear();
  //   // console.log(data);
  // });
  const onSubmit = handleSubmit(async (data) => {
    const CreateCredentials = {
      state: {
        // ...data,
        country: selectedCountry,
        partner_type: selectedPartnerType,
        type: type,
        commission_percentage: parseInt(data?.commission_percentage),
      },
      reset,
      enqueueSnackbar,
      // openDialog,
    };
    const UpdateCredentials = {
      state: {
        // ...data,
        country: selectedCountry,
        partner_type: selectedPartnerType,
        type: type,
        commission_percentage: parseInt(data?.commission_percentage),
      },
      partnerCommissionId: isUpdate?._id,
      reset,
      enqueueSnackbar,
      // openDialog,
    };

    if (isUpdate?._id) {
      dispatch(updatePartnerCommissionDetails(UpdateCredentials));
    } else {
      console.log('Creating with:', CreateCredentials);
      dispatch(createPartnerCommission(CreateCredentials));
    }

    handleClose();
    handleClear();
  });
  // ...

  // Assuming you are using react-hook-form's reset function
  // The reset function will reset the form to its default values
  useEffect(() => {
    reset({});
  }, [reset]);

  const optionCountry = [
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
    console.log('Credentials:', credentials);
    dispatch(getAllCountries(credentials));
  }, [dispatch, searchValue]);

  const handleAutocompleteChange = (_, newValue) => {
    setSelectedCountry(newValue?.value || '');
  };
  const handleTextFieldChange = (event) => {
    setSearchValue(event.target.value);
  };

  // state
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValuePartnerType,
      limit: 10,
      dispatch,
      // countryId: selectedCountry,
    };
    console.log('Credentials:', credentials);
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, searchValuePartnerType]);
  const handleAutocompleteChangePartnerType = (_, newValue) => {
    setSelectedPartnerType(newValue?.value || '');
  };
  const handleTextFieldChangePartnerType = (event) => {
    setSearchValuePartnerType(event.target.value);
  };
  const optionPartnerType = [
    ...(partnerTypesList?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];
  const statusOptions = [
    { label: 'SCHOOL', value: 'school' },
    { label: 'COURSE', value: 'course' },
    { label: 'PRODUCT', value: 'product' },
    { label: 'OTHER', value: 'other' },
  ];
  const handleTypeChange = (event) => {
    setType(event.target.value);
  };
  console.log(isUpdate?.country?.name);
  const renderSchoolDetails = (
    <Stack spacing={3} sx={{ p: 3 }}>
      <Stack>
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionCountry}
          autoHighlight
          getOptionLabel={(option) => option.label}
          // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
          defaultValue={defaultCountry}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          onChange={handleAutocompleteChange}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Country"
              onChange={handleTextFieldChange}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
      </Stack>
      <Stack>
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionPartnerType}
          autoHighlight
          getOptionLabel={(option) => option.label}
          defaultValue={defaultPartnertype}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          // onChange={(_, newValue) => setSelectedCountry(newValue?.value || '')}
          onChange={handleAutocompleteChangePartnerType}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Partner Type"
              onChange={handleTextFieldChangePartnerType}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField
          name="commission_percentage"
          type="number"
          placeholder="Commission Percentage"
        />
      </Stack>
      <Stack lg={3} sx={{ width: '100%' }}>
        <FormControl
          required
          name="type"
          // sx={{
          //   flexShrink: 0,
          //   width: { xs: 1, md: '100%'},
          // }}
        >
          <InputLabel sx={{ backgroundColor: 'white' }}>Partner Commission Type</InputLabel>
          <Select value={type} onChange={handleTypeChange}>
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
      <Stack>
        <LoadingButton
          type="submit"
          variant="contained"
          size="small"
          loading={isSubmitting || loading}
          sx={{ px: 1, mx: 12, py: 3, color: 'white' }}
          color="success"
        >
          Submit Form
        </LoadingButton>
      </Stack>
      {/* <Stack>
        <Typography variant="subtitle2" fontWeight="600">
          School Address
        </Typography>
      </Stack> */}
    </Stack>
  );
  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      > 
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Partner Commission' : 'Create Partner Commission'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderSchoolDetails}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
