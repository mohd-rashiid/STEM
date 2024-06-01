import * as Yup from 'yup';
import moment from 'moment';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import { DateRangeIcon } from '@mui/x-date-pickers';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Alert,
  Dialog,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
  InputAdornment,
} from '@mui/material';

import { getAllSchool } from 'src/server/api/school';
import { getAllLabModel } from 'src/server/api/labModel';
import { createSubscriptionList, updateSubscriptionListDetails } from 'src/server/api/subscription';

// components
import FormProvider from 'src/components/hook-form/form-provider';
import { RHFSelect, RHFTextField } from 'src/components/hook-form';

SubscriptionCrud.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setSubscriptionData: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function SubscriptionCrud({ open, setOpen, isUpdate, setSubscriptionData }) {
  const theme = useTheme();
  const dispatch = useDispatch();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    setOpen(false);
    setSubscriptionData({});
  };

  const { loading, error, labModelList, schoolList } = useSelector((state) => ({
    loading: state.subscription.loading,
    error: state.subscription.error,
    labModelList: state.labModel.labModel,
    schoolList: state.school.school,
  }));

  const SubscriptionSchema = Yup.object().shape({
    school: Yup.object().shape({
      label: Yup.string(),
      value: Yup.string(),
    }),
    lab_model: Yup.object().shape({
      label: Yup.string(),
      value: Yup.string(),
    }),
    start_date: Yup.string(),
    end_date: Yup.string(),
    lab_amount: Yup.number(),
    course_amount: Yup.number(),
    discount: Yup.number(),
    total_amount: Yup.number(),
    payment_status: Yup.string(),
  });

  const defaultLabModel = useMemo(
    () => ({
      label: isUpdate?.lab_model?.title || '',
      value: isUpdate?.lab_model?._id || '',
    }),
    [isUpdate]
  );

  const defaultSchool = useMemo(
    () => ({
      label: isUpdate?.school?.name || '',
      value: isUpdate?.school?._id || '',
    }),
    [isUpdate]
  );

  const [selectedLabModel, setSelectedLabModel] = useState(defaultLabModel || {});
  const [searchLabModel, setSearchLabModel] = useState('');
  const [selectedSchool, setSelectedSchool] = useState(defaultSchool || {});
  const [searchSchool, setSearchSchool] = useState('');

  const formattedStartDate = isUpdate?.start_date
    ? moment(isUpdate?.start_date).format('YYYY-MM-DD')
    : '';
  const formattedEndDate = isUpdate?.end_date
    ? moment(isUpdate?.end_date).format('YYYY-MM-DD')
    : '';

  const defaultValues = useMemo(
    () => ({
      school: defaultSchool || {},
      lab_model: defaultLabModel || {},
      start_date: formattedStartDate || '',
      end_date: formattedEndDate || '',
      lab_amount: isUpdate?.lab_amount || 0,
      course_amount: isUpdate?.course_amount || 0,
      discount: isUpdate?.discount || 0,
      total_amount: isUpdate?.total_amount || 0,
      payment_status: isUpdate?.payment_status || 'unpaid'
    }),
    [
      defaultSchool,
      defaultLabModel,
      formattedStartDate,
      formattedEndDate,
      isUpdate?.lab_amount,
      isUpdate?.course_amount,
      isUpdate?.discount,
      isUpdate?.total_amount,
      isUpdate?.payment_status
    ]
  );

  useEffect(() => {
    if (isUpdate) {
      setSelectedLabModel({
        value: isUpdate?.lab_model?._id || '',
        label: isUpdate?.lab_model?.title || '',
      });
      setSelectedSchool({
        value: isUpdate?.school?._id || '',
        label: isUpdate?.school?.name || '',
      });
    }
  }, [isUpdate]);

  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeLabModel = (_, newValue) => {
    setSelectedLabModel({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleTextFieldChangeLabModel = (event) => {
    setSearchLabModel(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchLabModel,
      limit: 10,
      school: selectedSchool?.value,
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel, selectedSchool?.value]);

  const optionSchool = [
    ...(schoolList?.schools || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeSchool = (_, newValue) => {
    setSelectedSchool({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleTextFieldChangeSchool = (event) => {
    setSearchSchool(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchSchool,
      limit: 10,
      dispatch,
    };
    dispatch(getAllSchool(credentials));
  }, [dispatch, searchSchool]);

  const methods = useForm({
    resolver: yupResolver(SubscriptionSchema),
    defaultValues,
  });
  const {
    handleSubmit,
    formState: { isSubmitting, errors },
    reset,
    register,
    watch,
  } = methods;

  const labAmount = watch('lab_amount');
  const courseAmount = watch('course_amount');
  const discount = watch('discount');

  const totalAmount = labAmount + courseAmount - discount;

  const handleClear = () => {
    reset(defaultValues);
  };

  const paymentStatus = [
    {
      label: 'Paid',
      value: 'paid',
    },
    {
      label: 'Unpaid',
      value: 'unpaid',
    },
  ];

  const renderForm = (
    <>
      <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
        {error.message && <Alert severity="error">{error?.message}</Alert>}
      </Stack>
      <Stack spacing={2} direction="row" mb="24px">
        <Autocomplete
          id="partner-select-demo"
          sx={{ width: '100%' }}
          options={optionSchool}
          autoHighlight
          getOptionLabel={(option) => option.label}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option?.label}
            </Box>
          )}
          value={selectedSchool}
          onChange={handleAutocompleteChangeSchool}
          renderInput={(params) => (
            <TextField
              {...params}
              label="School"
              onChange={handleTextFieldChangeSchool}
              inputProps={{
                ...params.inputProps,
              }}
              size="medium"
            />
          )}
        />
      </Stack>
      <Stack spacing={2} direction="row" mb="24px">
        <Autocomplete
          id="partner-select-demo"
          sx={{ width: '100%' }}
          options={optionLabModel}
          autoHighlight
          getOptionLabel={(option) => option.label}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option?.label}
            </Box>
          )}
          value={selectedLabModel}
          onChange={handleAutocompleteChangeLabModel}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Lab Model"
              onChange={handleTextFieldChangeLabModel}
              inputProps={{
                ...params.inputProps,
              }}
              size="medium"
            />
          )}
        />
      </Stack>
      <Stack spacing={2} direction="row" mb="24px">
        <TextField
          name="start_date"
          label="Start Date"
          type="date"
          sx={{ width: '50%' }}
          {...register('start_date', {
            required: {
              value: true,
            },
          })}
          error={!!errors?.start_date}
          helperText={errors?.start_date?.message}
          size="medium"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <DateRangeIcon />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          name="end_date"
          label="End Date"
          type="date"
          sx={{ width: '50%' }}
          {...register('end_date', {
            required: {
              value: true,
            },
          })}
          error={!!errors?.end_date}
          helperText={errors?.end_date?.message}
          size="medium"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <DateRangeIcon />
              </InputAdornment>
            ),
          }}
        />
      </Stack>
      <Stack spacing={2} direction="row" mb="24px">
        <RHFTextField name="lab_amount" type="number" label="Lab Amount" />
        <RHFTextField name="course_amount" type="number" label="Course Amount" />
      </Stack>
      <Stack spacing={2} direction="row" mb="24px">
        <RHFTextField name="discount" type="number" label="Discount" />
        <RHFTextField
          disabled
          name="total_amount"
          type="number"
          label="Total Amount"
          value={totalAmount}
        />
      </Stack>
      {isUpdate?._id && (
        <Stack spacing={2} direction="row" mb="24px">
          <RHFSelect
            native
            name="payment_status"
            label="Payment Status"
            InputLabelProps={{ shrink: true }}
          >
            {paymentStatus?.map((status) => (
              <option key={status?.value} value={status?.value}>
                {status?.label}
              </option>
            ))}
          </RHFSelect>
        </Stack>
      )}
    </>
  );

  const onSubmit = handleSubmit(async (data) => {
    const credentialsCreate = {
      state: {
        ...data,
        total_amount: totalAmount,
        school: selectedSchool?.value || null,
        lab_model: selectedLabModel?.value || null,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...data,
          total_amount: totalAmount,
          school: selectedSchool?.value || null,
          lab_model: selectedLabModel?.value || null,
        },
        subscriptionId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
      };
      dispatch(updateSubscriptionListDetails(credentialsUpdate));
    } else {
      dispatch(createSubscriptionList(credentialsCreate));
    }
  });

  return (
    <div>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update' : 'Create'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderForm}
            <Stack direction="column">
              <DialogActions
                sx={{
                  mt: 2,
                  p: 0,
                  py: 5,
                }}
              >
                <Stack direction="row" spacing={1}>
                  <LoadingButton
                    sx={{
                      color: 'white',
                      padding: '5px 20px',
                    }}
                    size="medium"
                    type="submit"
                    variant="contained"
                    color="primary"
                    loading={isSubmitting || loading}
                    autoFocus
                  >
                    {isUpdate?._id ? 'Update' : 'Create'}
                  </LoadingButton>
                  <Button size="medium" onClick={handleClose}>
                    Cancel
                  </Button>
                </Stack>
              </DialogActions>
            </Stack>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
