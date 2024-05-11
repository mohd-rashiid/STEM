import * as Yup from 'yup';
import { parseInt } from 'lodash';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Dialog,
  // Checkbox,
  TextField,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
} from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

// components
import { getAllCountries } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import {
  createPartnerCommission,
  updatePartnerCommissionDetails,
} from 'src/server/api/partnerCommission';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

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
  const { role } = useGetRoles();
  // console.log(isUpdate);
  const handleClose = () => {
    setOpen(false);
    setOpenCountryId({});
  };
  const dispatch = useDispatch();
  // const { enqueueSnackbar } = useSnackbar();
  const { loading, countryList, partnerTypesList } = useSelector((state) => ({
    loading: state.country.loading,
    countryList: state.country.country,
    error: state.country.error,
    stateList: state.address.state,
    partnerTypesList: state.partnerType.partnerType,
  }));
  console.log(partnerTypesList);
  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [searchValue, setSearchValue] = useState('');
  // partner type
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [searchValuePartnerType, setSearchValuePartnerType] = useState('');

  // const [typeData, setTypeData] = useState([]);

  // const handleTypeData = (value, checked) => {
  //   if (checked) {
  //     setTypeData((prevData) => [...prevData, value]);
  //   } else {
  //     // Remove the value from the array
  //     setTypeData((prevData) => prevData.filter((item) => item !== value));
  //   }

  // };

  // useEffect(() => {
  //   if (isUpdate?._id) {
  //     setTypeData((prevData) => [...prevData, isUpdate?.type]);
  //   }
  // }, [isUpdate]);

  const [type, setType] = useState('');
  // console.log(selectedCountry);
  // console.log(searchValue);
  // console.log(selectedPartnerType);
  // console.log(searchValuePartnerType);
  const defaultPartnertype = useMemo(
    () => ({
      label: isUpdate?.partner_type?.title || '',
      value: isUpdate?.partner_type?._id || '',
    }),
    [isUpdate]
  );

  const defaultCountry = useMemo(
    () => ({
      label: isUpdate?.country?.name || '',
      value: isUpdate?.country?._id || '',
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
    direct_commission: Yup.string(),
    hierarchy_commission: Yup.string(),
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
  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        // country: isUpdate?.country_code || '',
        // partner_type: isUpdate?.partner_type || '',
        direct_commission_school: isUpdate?.direct_commission_school || '',
        hierarchy_commission_school: isUpdate?.hierarchy_commission_school || '',
        direct_commission_course: isUpdate?.direct_commission_course || '',
        hierarchy_commission_course: isUpdate?.hierarchy_commission_course || '',
        direct_commission_product: isUpdate?.direct_commission_product || '',
        hierarchy_commission_product: isUpdate?.hierarchy_commission_product || '',
        setType: isUpdate?.type || '',
        partner_type: defaultPartnertype || {},
        country: defaultCountry || {},
      };
    }
    return {
      partner_type: {},
      country: {},
      direct_commission: '',
      hierarchy_commission: '',
      type: '',
    };
  }, [
    defaultCountry,
    defaultPartnertype,
    isUpdate
  ]);

  useEffect(() => {
    if (isUpdate) {
      setSelectedCountry(isUpdate?.country?._id);
      setSelectedPartnerType(isUpdate?.district?._id);
      setType(isUpdate?.type);
    } else {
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
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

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
    const dataArray =[]
    if (data?.direct_commission_school || data?.hierarchy_commission_school) {
      dataArray.push(
        {
        country: selectedCountry,
        partner_type: selectedPartnerType,
        direct_commission: parseInt(data?.direct_commission_school),
        hierarchy_commission: parseInt(data?.hierarchy_commission_school),
        type:'school'
      },
      )
    }
    if (data?.direct_commission_course || data?.hierarchy_commission_course) {
      dataArray.push(
        {
        country: selectedCountry,
        partner_type: selectedPartnerType,
        direct_commission: parseInt(data?.direct_commission_course),
        hierarchy_commission: parseInt(data?.hierarchy_commission_course),
        type:'course'
      },
      )
    }
    if (data?.direct_commission_product || data?.hierarchy_commission_product) {
      dataArray.push(
        {
        country: selectedCountry,
        partner_type: selectedPartnerType,
        direct_commission: parseInt(data?.direct_commission_product),
        hierarchy_commission: parseInt(data?.hierarchy_commission_product),
        type:'product'
      },
      )
    }
      // {
      //   direct_commission: parseInt(data?.direct_commission_course),
      //   hierarchy_commission: parseInt(data?.hierarchy_commission_course),
      //   type:'course'
      // },
      // {
      //   direct_commission: parseInt(data?.direct_commission_product),
      //   hierarchy_commission: parseInt(data?.hierarchy_commission_product),
      //   type:'product'
      // },
    const CreateCredentials = {
      state: {
        partner_commission_data: dataArray
        // types: typeData,
        // data: {
        //   country: selectedCountry,
        //   partner_type: selectedPartnerType,
        //   direct_commission: parseInt(data?.direct_commission),
        //   hierarchy_commission: parseInt(data?.hierarchy_commission),
        // },
      },
      dispatch,
      handleClose,
      handleClear,
    };
    console.log('CreateCredentials', CreateCredentials);
    const UpdateCredentials = {
      state: {
        // ...data,
        country: selectedCountry,
        partner_type: selectedPartnerType,
        type,
        direct_commission: parseInt(data?.direct_commission),
        hierarchy_commission: parseInt(data?.hierarchy_commission),
      },
      partnerCommissionId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
      // openDialog,
    };

    if (isUpdate?._id) {
      dispatch(updatePartnerCommissionDetails(UpdateCredentials));
    } else {
      dispatch(createPartnerCommission(CreateCredentials));
    }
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
    // console.log('Credentials:', credentials);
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
    // console.log('Credentials:', credentials);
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
  // const statusOptions = [
  //   { label: 'SCHOOL', value: 'school' },
  //   { label: 'COURSE', value: 'course' },
  //   { label: 'OTHER', value: 'other' },
  // ];
  // const handleTypeChange = (event) => {
  //   setType(event.target.value);
  // };
  // console.log(isUpdate?.country?.name);
  const renderCommissionForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      {role === 'super_admin' && (
        <Stack>
          <Autocomplete
            id="country-select-demo"
            sx={{ width: '100%' }}
            options={optionCountry}
            autoHighlight
            getOptionLabel={(option) => option.label}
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
                required
                onChange={handleTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack>
      )}
      <Stack>
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionPartnerType}
          autoHighlight
          getOptionLabel={(option) => option.label}
          defaultValue={defaultPartnertype}
          isOptionEqualToValue={(option, value) => option.value === value.value}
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
              required
              onChange={handleTextFieldChangePartnerType}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
      </Stack>

      <Typography display="flex" alignItems="center">
          {/* <Checkbox
            value="school"
            checked={typeData?.includes('school')}
            onChange={(e) => handleTypeData(e.target.value, e.target.checked)}
            size="medium"
          /> */}
          School
        </Typography>
      <Stack direction='row' spacing={1.5}>
        <RHFTextField
          name="direct_commission_school"
          label="Direct Income"
          type="number"
          required
          placeholder="Direct Income"
        />
          <RHFTextField
          name="hierarchy_commission_school"
          type="number"
          required
          placeholder="Hierarchy Income"
          label="Hierarchy Income"
        />
      </Stack>
      <Typography display="flex" alignItems="center">
          {/* <Checkbox
            value="course"
            checked={typeData?.includes('course')}
            onChange={(e) => handleTypeData(e.target.value, e.target.checked)}
            size="medium"
          /> */}
          Course
        </Typography>
        <Stack direction='row' spacing={1.5}>
        <RHFTextField
          name="direct_commission_course"
          label="Direct Income"
          type="number"
          required
          placeholder="Direct Income"
        />
          <RHFTextField
          name="hierarchy_commission_course"
          type="number"
          required
          placeholder="Hierarchy Income"
          label="Hierarchy Income"
        />
      </Stack>
      <Typography display="flex" alignItems="center">
          {/* <Checkbox
            value="product"
            checked={typeData?.includes('product')}
            onChange={(e) => handleTypeData(e.target.value, e.target.checked)}
            size="medium"
          /> */}
          Product
        </Typography>
        <Stack direction='row' spacing={1.5}>
        <RHFTextField
          name="direct_commission_product"
          label="Direct Income"
          type="number"
          required
          placeholder="Direct Income"
        />
          <RHFTextField
          name="hierarchy_commission_product"
          type="number"
          required
          placeholder="Hierarchy Income"
          label="Hierarchy Income"
        />
      </Stack>
      {/* <InputLabel sx={{ backgroundColor: 'white' }}>Partner Income Type</InputLabel> */}
      {/* <Stack lg={3} sx={{ width: '100%' }} direction="row" spacing={2}>
        <FormControl required name="type">
          <InputLabel sx={{ backgroundColor: 'white' }}>Partner Income Type</InputLabel>
          <Select value={type} onChange={handleTypeChange}>
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Typography display="flex" alignItems="center">
          <Checkbox
            value="school"
            checked={typeData?.includes('school')}
            onChange={(e) => handleTypeData(e.target.value, e.target.checked)}
            size="medium"
          />
          School
        </Typography>
        <Typography display="flex" alignItems="center">
          <Checkbox
            value="course"
            checked={typeData?.includes('course')}
            onChange={(e) => handleTypeData(e.target.value, e.target.checked)}
            size="medium"
          />
          Course
        </Typography>
        <Typography display="flex" alignItems="center">
          <Checkbox
            value="other"
            checked={typeData?.includes('other')}
            onChange={(e) => handleTypeData(e.target.value, e.target.checked)}
            size="medium"
          />
          Other
        </Typography>
      </Stack> */}
      <Stack
        sx={{ marginBottom: '1rem' }}
        alignItems="center"
        justifyContent="flex-end"
        width="100%"
      >
        <LoadingButton
          type="submit"
          variant="contained"
          size="medium"
          loading={isSubmitting || loading}
          sx={{ color: 'white', width: 'fit-content', marginLeft: 'auto' }}
          color="warning"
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
          {isUpdate?._id ? 'Update Partner Income' : 'Create Partner Income'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCommissionForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
