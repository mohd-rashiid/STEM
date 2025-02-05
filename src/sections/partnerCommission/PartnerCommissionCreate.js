import * as Yup from 'yup';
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
  MenuItem,
  // Checkbox,
  TextField,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

import { activeSnack } from 'src/server/store/common';
// components
import { getAllPartnerType } from 'src/server/api/partnerType';
import { getExcelDetails } from 'src/server/api/excelDownload';
import {
  getAllPartnerCommission,
  createPartnerCommissionV4,
  updatePartnerCommissionDetails,
  getPartnerCommissionByPartnerType,
} from 'src/server/api/partnerCommission';

import FormProvider, { RHFSelect, RHFTextField } from 'src/components/hook-form';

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
  const { loading, partnerTypesList, partnerCommissionList, partnerCommissionByPartnerType } =
    useSelector((state) => ({
      loading: state.partnerCommission.loading,
      // countryList: state.country.country,
      error: state.country.error,
      stateList: state.address.state,
      partnerTypesList: state.partnerType.partnerType,
      partnerCommissionList: state.partnerCommission.partnerCommission,
      partnerCommissionByPartnerType: state.partnerCommission.partnerCommissionByPartnerType,
    }));
  const partnerCommisions = partnerCommissionList?.partnerCommissions;

  console.log('partnerCommissionList =>', partnerCommissionList);

  const defaultPartnertype = useMemo(
    () => ({
      label: isUpdate?.partner_type?.title || '',
      value: isUpdate?.partner_type?._id || '',
    }),
    [isUpdate]
  );

  const PartnerIncomeSchema = Yup.object().shape({
    // country: Yup.object(),
    country: Yup.string(),
    partner_type: Yup.object(),
    direct_commission: Yup.string(),
    hierarchy_commission: Yup.string(),
    sale_item_type: Yup.string(),
    priority: Yup.number(),
    type: Yup.string(),
  });
  const defaultCountry = { name: 'India', value: '65793b3996de9e6cb2a1d969' };

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        direct_commission_school: 0,
        hierarchy_commission_school: 0,
        direct_commission_course: 0,
        hierarchy_commission_course: 0,
        direct_commission_partnership: 0,
        hierarchy_commission_partnership: 0,
        direct_commission_other_product: 0,
        hierarchy_commission_other_product: 0,
        direct_commission_product: 0,
        hierarchy_commission_product: 0,
        partner_type: defaultPartnertype || {},
        type: isUpdate?.type || '',
        country: defaultCountry?.name || '',
        priority: isUpdate?.priority || 0,
      };
    }
    return {
      partner_type: {},
      country: defaultCountry?.name,
      direct_commission_school: 0,
      hierarchy_commission_school: 0,
      direct_commission_course: 0,
      hierarchy_commission_course: 0,
      direct_commission_partnership: 0,
      hierarchy_commission_partnership: 0,
      direct_commission_other_product: 0,
      hierarchy_commission_other_product: 0,
      direct_commission_product: 0,
      hierarchy_commission_product: 0,
      type: '',
      sale_item_type: '',
      priority: 0,
    };
  }, [isUpdate?._id, isUpdate?.type, isUpdate?.priority, defaultCountry?.name, defaultPartnertype]);

  const methods = useForm({
    resolver: yupResolver(PartnerIncomeSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
    setValue,
    watch,
  } = methods;
  const selectedType = watch('type');

  // country
  // const [selectedCountry, setSelectedCountry] = useState('');
  // const [searchValue, setSearchValue] = useState('');
  // partner type
  const [selectedPartnerType, setSelectedPartnerType] = useState('');
  const [searchValuePartnerType, setSearchValuePartnerType] = useState('');

  console.log('selectedPartnerType =>', selectedPartnerType);

  console.log(isUpdate?.direct_commission);
  console.log(isUpdate?.hierarchy_commission);

  // const defaultCountry = useMemo(() => {
  //   if (countryList?.countries?.length > 0) {
  //     return {
  //       label: countryList.countries[2]?.name || '',
  //       value: countryList.countries[2]?._id || '',
  //     };
  //   }
  //   return { label: '', value: '' };
  // }, [countryList?.countries]);

  // const defaultCommission = ExcelData?.partnerCommissions?.filter(
  //   (item) => item?.partner_type?._id === selectedPartnerType
  // );

  // console.log('defaultCommission', defaultCommission);

  const schoolDirectCommision = partnerCommisions?.find(
    (item) => item?.sale_item_type === 'school' && item?.type === selectedType
  );
  const courseDirectCommision = partnerCommisions?.find(
    (item) => item?.sale_item_type === 'course' && item?.type === selectedType
  );
  const partnershipDirectCommision = partnerCommisions?.find(
    (item) => item?.sale_item_type === 'partnership' && item?.type === selectedType
  );
  const otherProductDirectCommision = partnerCommisions?.find(
    (item) => item?.sale_item_type === 'other' && item?.type === selectedType
  );
  const productDirectCommision = partnerCommisions?.find(
    (item) => item?.sale_item_type === 'product' && item?.type === selectedType
  );

  console.log('schoolDirectCommision =>', schoolDirectCommision);

  console.log('partnerCommisions =>', partnerCommisions);

  console.log('partnerCommissionByPartnerType =>', partnerCommissionByPartnerType);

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
        limit: 100,
        partnerType: isUpdate?.partner_type?._id,
        type: '',
        dispatch,
      };
      dispatch(getAllPartnerCommission(credentials));
    }
  }, [dispatch, isUpdate?._id, isUpdate?.partner_type?._id]);

  console.log(selectedType);

  useEffect(() => {
    const credentials = {
      state: {
        type: selectedType,
        ...(selectedPartnerType && { partner_type: selectedPartnerType }),
      },
      dispatch,
    };
    if (selectedType === 'country_head' || selectedType === 'affiliate') {
      dispatch(getPartnerCommissionByPartnerType(credentials));
    } else if (
      (selectedType === 'sub_head' || selectedType === 'franchise') &&
      selectedPartnerType
    ) {
      dispatch(getPartnerCommissionByPartnerType(credentials));
    }
  }, [dispatch, selectedType, selectedPartnerType]);

  useEffect(() => {
    if (selectedType) {
      if (
        Array.isArray(partnerCommissionByPartnerType) &&
        partnerCommissionByPartnerType.length > 0
      ) {
        const schoolCommission = partnerCommissionByPartnerType?.find(
          (i) => i?.sale_item_type === 'school'
        );

        setValue('direct_commission_school', schoolCommission?.direct_commission || 0);
        setValue('hierarchy_commission_school', schoolCommission?.hierarchy_commission || 0);
      }
      const courseCommission = Array.isArray(partnerCommissionByPartnerType)
        ? partnerCommissionByPartnerType.find((i) => i?.sale_item_type === 'course')
        : undefined;

      setValue('direct_commission_course', courseCommission?.direct_commission || 0);
      setValue('hierarchy_commission_course', courseCommission?.hierarchy_commission || 0);

      const partnershipCommission = Array.isArray(partnerCommissionByPartnerType)
        ? partnerCommissionByPartnerType.find((i) => i?.sale_item_type === 'partnership')
        : undefined;

      setValue('direct_commission_partnership', partnershipCommission?.direct_commission || 0);
      setValue(
        'hierarchy_commission_partnership',
        partnershipCommission?.hierarchy_commission || 0
      );

      const productCommission = Array.isArray(partnerCommissionByPartnerType)
        ? partnerCommissionByPartnerType.find((i) => i?.sale_item_type === 'product')
        : undefined;

      setValue('direct_commission_product', productCommission?.direct_commission || 0);
      setValue('hierarchy_commission_product', productCommission?.hierarchy_commission || 0);

      const otherProductCommission = Array.isArray(partnerCommissionByPartnerType)
        ? partnerCommissionByPartnerType.find((i) => i?.sale_item_type === 'other')
        : undefined;

      setValue('direct_commission_other_product', otherProductCommission?.direct_commission || 0);
      setValue(
        'hierarchy_commission_other_product',
        otherProductCommission?.hierarchy_commission || 0
      );
    }
  }, [partnerCommissionByPartnerType, selectedType, setValue]);

  useEffect(() => {
    if (isUpdate?._id) {
      reset(defaultValues);
    }
  }, [defaultValues, isUpdate, reset]);

  const handleClear = () => {
    reset(defaultValues);
  };
  console.log(isUpdate);

  const onSubmit = handleSubmit(async (data) => {
    console.log('data =>', data);

    const dataArray = [];
    if (data?.direct_commission_school || data?.hierarchy_commission_school) {
      dataArray.push({
        _id: schoolDirectCommision?._id || '',
        country: defaultCountry?.value,
        partner_type: selectedPartnerType || null,
        direct_commission: parseFloat(data?.direct_commission_school)?.toFixed(3),
        hierarchy_commission: parseFloat(data?.hierarchy_commission_school)?.toFixed(3),
        sale_item_type: 'school',
        type: data?.type,
        priority: data?.priority || 0,
      });
    }
    if (data?.direct_commission_course || data?.hierarchy_commission_course) {
      dataArray.push({
        _id: courseDirectCommision?._id || '',
        country: defaultCountry?.value,
        partner_type: selectedPartnerType || null,
        direct_commission: parseFloat(data?.direct_commission_course)?.toFixed(3),
        hierarchy_commission: parseFloat(data?.hierarchy_commission_course)?.toFixed(3),
        sale_item_type: 'course',
        type: data?.type,
        priority: data?.priority || 0,
      });
    }
    if (data?.direct_commission_partnership || data?.hierarchy_commission_partnership) {
      dataArray.push({
        _id: partnershipDirectCommision?._id || '',
        country: defaultCountry?.value,
        partner_type: selectedPartnerType || null,
        direct_commission: parseFloat(data?.direct_commission_partnership)?.toFixed(3),
        hierarchy_commission: parseFloat(data?.hierarchy_commission_partnership)?.toFixed(3),
        sale_item_type: 'partnership',
        type: data?.type,
        priority: data?.priority || 0,
      });
    }
    if (data?.direct_commission_other_product || data?.hierarchy_commission_other_product) {
      dataArray.push({
        _id: otherProductDirectCommision?._id || '',
        country: defaultCountry?.value,
        partner_type: selectedPartnerType || null,
        direct_commission: parseFloat(data?.direct_commission_other_product)?.toFixed(3),
        hierarchy_commission: parseFloat(data?.hierarchy_commission_other_product)?.toFixed(3),
        sale_item_type: 'other',
        type: data?.type,
        priority: data?.priority || 0,
      });
    }
    if (data?.direct_commission_product || data?.hierarchy_commission_product) {
      dataArray.push({
        _id: productDirectCommision?._id || '',
        country: defaultCountry?.value,
        partner_type: selectedPartnerType || null,
        direct_commission: parseFloat(data?.direct_commission_product)?.toFixed(3),
        hierarchy_commission: parseFloat(data?.hierarchy_commission_product)?.toFixed(3),
        sale_item_type: 'product',
        type: data?.type,
        priority: data?.priority || 0,
      });
    }

    console.log('dataArray =>', dataArray);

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

    if (isUpdate?._id) {
      dispatch(updatePartnerCommissionDetails(UpdateCredentials));
    } else if (dataArray?.length > 0) {
      dispatch(createPartnerCommissionV4(CreateCredentials));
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

  // const optionCountry = [
  //   ...(countryList?.countries || []).map((results) => ({
  //     label: results?.name,
  //     value: results?._id,
  //   })),
  // ];

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: searchValue,
  //     dispatch,
  //     limit: 10,
  //   };
  //   dispatch(getAllCountries(credentials));
  // }, [dispatch, searchValue]);

  // const handleAutocompleteChange = (_, newValue) => {
  //   setSelectedCountry(newValue?.value || '');
  // };
  // const handleTextFieldChange = (event) => {
  //   setSearchValue(event.target.value);
  // };

  // state
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValuePartnerType,
      limit: 10,
      country: defaultCountry?.value,
      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, searchValuePartnerType, defaultCountry?.value]);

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

  const types = [
    {
      title: 'Partner',
      value: 'country_head',
    },
    {
      title: 'Sub Partner',
      value: 'sub_head',
    },
    {
      title: 'Company Promoter',
      value: 'affiliate',
    },
    {
      title: 'Learning Center',
      value: 'franchise',
    },
  ];

  // const handleType = (value) => {
  //   console.log('value =>', value);
  //   setValue('type', value);
  //   setSelectedPartnerType('');
  // };

  const renderCommissionForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack direction="row" spacing={2}>
        {role === 'super_admin' && (
          // <Autocomplete
          //   id="country-select-demo"
          //   sx={{ width: '100%' }}
          //   options={optionCountry}
          //   autoHighlight
          //   getOptionLabel={(option) => option.label}
          //   defaultValue={defaultCountry}
          //   isOptionEqualToValue={(option, value) => option.value === value.value}
          //   onChange={handleAutocompleteChange}
          //   renderOption={(props, option) => (
          //     <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
          //       {option.label}
          //     </Box>
          //   )}
          //   disabled
          //   renderInput={(params) => (
          //     <TextField
          //       {...params}
          //       label="Country"
          //       required
          //       onChange={handleTextFieldChange}
          //       inputProps={{
          //         ...params.inputProps,
          //         autoComplete: 'new-password',
          //       }}
          //     />
          //   )}
          // />
          <RHFTextField name="country" label="Country" disabled />
        )}
        <RHFSelect name="type" label="Type" required>
          {types?.map((item, key) => (
            <MenuItem key={key} value={item?.value}>
              {item?.title}
            </MenuItem>
          ))}
        </RHFSelect>
        {(selectedType === 'sub_head' || selectedType === 'franchise') && (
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
            // disabled={isUpdate?._id}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Partner Type"
                required={selectedType === 'sub_head' || selectedType === 'franchise'}
                onChange={handleTextFieldChangePartnerType}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password', // disable autocomplete and autofill
                }}
              />
            )}
          />
        )}
        <RHFTextField name="priority" label="Priority" type="number" placeholder="Priority" />
      </Stack>

      <Stack direction="row" spacing={2}>
        <Box width="50%">
          <Typography pb={1}>School</Typography>
          <Stack direction="row" spacing={1.5}>
            <RHFTextField
              name="direct_commission_school"
              label="Direct Income"
              type="number"
              placeholder="Direct Income (%)"
            />
            <RHFTextField
              name="hierarchy_commission_school"
              type="number"
              placeholder="Hierarchy Income (%)"
              label="Hierarchy Income"
            />
          </Stack>
        </Box>
        <Box width="50%">
          <Typography pb={1}>Course</Typography>
          <Stack direction="row" spacing={1.5}>
            <RHFTextField
              name="direct_commission_course"
              label="Direct Income"
              type="number"
              placeholder="Direct Income (%)"
            />
            <RHFTextField
              name="hierarchy_commission_course"
              type="number"
              placeholder="Hierarchy Income (%)"
              label="Hierarchy Income"
            />
          </Stack>
        </Box>
      </Stack>
      <Stack direction="row" spacing={2}>
        <Box width="50%">
          <Typography pb={1}>Partnership</Typography>
          <Stack direction="row" spacing={1.5}>
            <RHFTextField
              name="direct_commission_partnership"
              label="Direct Income"
              type="number"
              placeholder="Direct Income (%)"
            />
            <RHFTextField
              name="hierarchy_commission_partnership"
              type="number"
              placeholder="Hierarchy Income (%)"
              label="Hierarchy Income"
            />
          </Stack>
        </Box>
        <Box width="50%">
          <Typography pb={1}>Other Product</Typography>
          <Stack direction="row" spacing={1.5}>
            <RHFTextField
              name="direct_commission_other_product"
              label="Direct Income"
              type="number"
              placeholder="Direct Income (%)"
            />
            <RHFTextField
              name="hierarchy_commission_other_product"
              type="number"
              placeholder="Hierarchy Income (%)"
              label="Hierarchy Income"
            />
          </Stack>
        </Box>
      </Stack>
      <Box width="50%">
        <Typography pb={1}>Product</Typography>
        <Stack direction="row" spacing={1.5}>
          <RHFTextField
            name="direct_commission_product"
            label="Direct Income"
            type="number"
            placeholder="Direct Income (%)"
          />
          <RHFTextField
            name="hierarchy_commission_product"
            type="number"
            placeholder="Hierarchy Income (%)"
            label="Hierarchy Income"
          />
        </Stack>
      </Box>
    </Stack>
  );
  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        className="width-full-modal-school"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Partner Income' : 'Create Partner Income'}
        </DialogTitle>
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <DialogContent sx={{ minWidth: '450px' }}>{renderCommissionForm}</DialogContent>
          <DialogActions>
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
          </DialogActions>
        </FormProvider>
      </Dialog>
    </div>
  );
}
