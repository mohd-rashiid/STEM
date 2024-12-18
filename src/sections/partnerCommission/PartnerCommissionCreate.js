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
  Button,
  // Checkbox,
  TextField,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
} from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { activeSnack } from 'src/server/store/common';
// components
import { getAllCountries } from 'src/server/api/country';
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getExcelDetails } from 'src/server/api/excelDownload';
import {
  createPartnerCommission,
  getAllPartnerCommission,
  updatePartnerCommissionDetails,
} from 'src/server/api/partnerCommission';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

CreatePartnerCommissionDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  handleClose: PropTypes.any,
  isUpdate: PropTypes.object,
};

export default function CreatePartnerCommissionDialog({ open, setOpen, isUpdate, handleClose }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  const dispatch = useDispatch();

  // console.log('handleClose', handleClose);
  // const { enqueueSnackbar } = useSnackbar();
  const { loading, countryList, partnerTypesList, partnerCommissionList, ExcelData } = useSelector(
    (state) => ({
      loading: state.partnerCommission.loading,
      countryList: state.country.country,
      error: state.country.error,
      stateList: state.address.state,
      partnerTypesList: state.partnerType.partnerType,
      partnerCommissionList: state.partnerCommission.partnerCommission,
      ExcelData: state.excel.ExcelData,
    })
  );
  const partnerCommisions = partnerCommissionList?.partnerCommissions;
  // country
  const [selectedCountry, setSelectedCountry] = useState('');
  const [searchValue, setSearchValue] = useState('');
  // partner type
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [searchValuePartnerType, setSearchValuePartnerType] = useState('');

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

  const PartnerIncomeSchema = Yup.object().shape({
    country: Yup.object(),
    partner_type: Yup.object(),
    direct_commission: Yup.string(),
    hierarchy_commission: Yup.string(),
    type: Yup.string(),
    priority: Yup.number(),
  });

  // const defaultCommission = ExcelData?.partnerCommissions?.filter(
  //   (item) => item?.partner_type?._id === selectedPartnerType
  // );

  // console.log('defaultCommission', defaultCommission);

  const schoolDirectCommision = partnerCommisions?.find((item) => item?.type === 'school');
  const courseDirectCommision = partnerCommisions?.find((item) => item?.type === 'course');
  const productDirectCommision = partnerCommisions?.find((item) => item?.type === 'product');

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        // direct_commission_school: schoolDirectCommision?.direct_commission || 0,
        // hierarchy_commission_school: schoolDirectCommision?.hierarchy_commission || 0,
        // direct_commission_course: courseDirectCommision?.direct_commission || 0,
        // hierarchy_commission_course: courseDirectCommision?.hierarchy_commission || 0,
        // direct_commission_product: productDirectCommision?.direct_commission || 0,
        // hierarchy_commission_product: productDirectCommision?.hierarchy_commission || 0,
        direct_commission_school: 0,
        hierarchy_commission_school: 0,
        direct_commission_course: 0,
        hierarchy_commission_course: 0,
        direct_commission_product: 0,
        hierarchy_commission_product: 0,
        partner_type: defaultPartnertype || {},
        country: defaultCountry || {},
        priority: isUpdate?.priority || 0,
      };
    }
    return {
      partner_type: {},
      country: {},
      direct_commission_school: 0,
      hierarchy_commission_school: 0,
      direct_commission_course: 0,
      hierarchy_commission_course: 0,
      direct_commission_product: 0,
      hierarchy_commission_product: 0,
      type: '',
      priority: 0,
    };
  }, [defaultCountry, defaultPartnertype, isUpdate?._id, isUpdate?.priority]);

  useEffect(() => {
    if (isUpdate?._id) {
      setSelectedPartnerType(isUpdate?.partner_type?._id || '');
    }
  }, [isUpdate]);

  useEffect(() => {
    const credentials = {
      module_type: 'partner_commission',
      dispatch,
    };
    dispatch(getExcelDetails(credentials));
  }, [dispatch]);

  useEffect(() => {
    if (isUpdate?._id) {
      const credentials = {
        page: 1,
        limit: 10,
        partnerType: isUpdate?.partner_type?._id,
        type: '',
        dispatch,
      };
      dispatch(getAllPartnerCommission(credentials));
    }
  }, [dispatch, isUpdate?._id, isUpdate?.partner_type?._id]);

  const methods = useForm({
    resolver: yupResolver(PartnerIncomeSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
    setValue,
  } = methods;

  useEffect(() => {
    const defaultCommission = ExcelData?.partnerCommissions?.filter(
      (item) => item?.partner_type?._id === selectedPartnerType
    );
    if (defaultCommission?.length > 0) {
      setValue('direct_commission_school', defaultCommission[0]?.direct_commission || 0);
      setValue('hierarchy_commission_school', defaultCommission[0]?.hierarchy_commission || 0);
      setValue('direct_commission_course', defaultCommission[1]?.direct_commission || 0);
      setValue('hierarchy_commission_course', defaultCommission[1]?.hierarchy_commission || 0);
      setValue('direct_commission_product', defaultCommission[2]?.direct_commission || 0);
      setValue('hierarchy_commission_product', defaultCommission[2]?.hierarchy_commission || 0);
    }
  }, [ExcelData?.partnerCommissions, selectedPartnerType, setValue]);

  useEffect(() => {
    if (isUpdate?._id) {
      reset(defaultValues);
    }
  }, [defaultValues, isUpdate, reset]);

  const handleClear = () => {
    reset(defaultValues);
  };

  const onSubmit = handleSubmit(async (data) => {
    const dataArray = [];
    if (data?.direct_commission_school || data?.hierarchy_commission_school) {
      dataArray.push({
        _id: schoolDirectCommision?._id || '',
        country: selectedCountry || isUpdate?.country?._id,
        partner_type: selectedPartnerType || isUpdate?.partner_type?._id,
        direct_commission: parseInt(data?.direct_commission_school),
        hierarchy_commission: parseInt(data?.hierarchy_commission_school),
        type: 'school',
        priority: data?.priority || 0,
      });
    }
    if (data?.direct_commission_course || data?.hierarchy_commission_course) {
      dataArray.push({
        _id: courseDirectCommision?._id || '',
        country: selectedCountry || isUpdate?.country?._id,
        partner_type: selectedPartnerType || isUpdate?.partner_type?._id,
        direct_commission: parseInt(data?.direct_commission_course),
        hierarchy_commission: parseInt(data?.hierarchy_commission_course),
        type: 'course',
        priority: data?.priority || 0,
      });
    }
    if (data?.direct_commission_product || data?.hierarchy_commission_product) {
      dataArray.push({
        _id: productDirectCommision?._id || '',
        country: selectedCountry || isUpdate?.country?._id,
        partner_type: selectedPartnerType || isUpdate?.partner_type?._id,
        direct_commission: parseInt(data?.direct_commission_product),
        hierarchy_commission: parseInt(data?.hierarchy_commission_product),
        type: 'product',
        priority: data?.priority || 0,
      });
    }

    const CreateCredentials = {
      state: {
        partner_commission_data: dataArray,
      },
      dispatch,
      handleClose,
      handleClear,
    };
    const UpdateCredentials = {
      state: {
        partner_commission_data: dataArray,
      },
      // partnerCommissionId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    console.log('dataArray', dataArray);

    if (isUpdate?._id) {
      dispatch(updatePartnerCommissionDetails(UpdateCredentials));
    } else if (dataArray?.length > 0) {
      dispatch(createPartnerCommission(CreateCredentials));
    }
    if (dataArray?.length <= 0) {
      dispatch(
        activeSnack({
          type: 'error',
          message: 'Partner icome is empty! please enter atleast one item',
        })
      );
    }
  });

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
      country: selectedCountry,
      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, searchValuePartnerType, selectedCountry]);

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
            disabled={isUpdate?._id}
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
          disabled={isUpdate?._id}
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

      <Stack direction="row" spacing={1.5}>
        <RHFTextField name="priority" label="Priority" type="number" placeholder="Priority" />
      </Stack>

      <Typography display="flex" alignItems="center">
        School
      </Typography>
      <Stack direction="row" spacing={1.5}>
        <RHFTextField
          name="direct_commission_school"
          label="Direct Income"
          type="number"
          placeholder="Direct Income"
        />
        <RHFTextField
          name="hierarchy_commission_school"
          type="number"
          placeholder="Hierarchy Income"
          label="Hierarchy Income"
        />
      </Stack>
      <Typography display="flex" alignItems="center">
        Course
      </Typography>
      <Stack direction="row" spacing={1.5}>
        <RHFTextField
          name="direct_commission_course"
          label="Direct Income"
          type="number"
          placeholder="Direct Income"
        />
        <RHFTextField
          name="hierarchy_commission_course"
          type="number"
          placeholder="Hierarchy Income"
          label="Hierarchy Income"
        />
      </Stack>
      <Typography display="flex" alignItems="center">
        Product
      </Typography>
      <Stack direction="row" spacing={1.5}>
        <RHFTextField
          name="direct_commission_product"
          label="Direct Income"
          type="number"
          placeholder="Direct Income"
        />
        <RHFTextField
          name="hierarchy_commission_product"
          type="number"
          placeholder="Hierarchy Income"
          label="Hierarchy Income"
        />
      </Stack>
      <Stack
        sx={{ marginBottom: '1rem' }}
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        spacing={1}
        // width="100%"
      >
        <Button variant="outlined" size="medium" onClick={handleClose}>
          Close
        </Button>
        <LoadingButton
          type="submit"
          variant="contained"
          size="medium"
          loading={isSubmitting || loading}
          sx={{ color: 'white' }}
          color="warning"
        >
          Submit Form
        </LoadingButton>
      </Stack>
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
