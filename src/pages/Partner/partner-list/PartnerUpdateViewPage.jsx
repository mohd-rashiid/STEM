import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Box, TextField, Autocomplete } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useResponsive } from 'src/hooks/use-responsive';

import { getAllPartnerType } from 'src/server/api/partnerType';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function JobNewEditForm({ currentJob }) {
  const router = useRouter();
  const dispatch = useDispatch();

  const mdUp = useResponsive('up', 'md');

  const { enqueueSnackbar } = useSnackbar();

  const { partnerDetails, partnerTypesList } = useSelector((state) => ({
    partnerDetails: state.partner.partnerDetails,
    partnerTypesList: state.partnerType.partnerType,
  }));

  const [searchPartnerTypeText, setSearchPartnerTypeText] = useState('');
  const [selectedPartnerType, setSelectedPartnerType] = useState({
    label: '',
    value: '',
  });

  useEffect(() => {
    const credentials = {
      page: 1,
      limit: 10,
      search: searchPartnerTypeText,
      dispatch,
    };
    dispatch(getAllPartnerType(credentials));
  }, [dispatch, searchPartnerTypeText]);

  console.log(partnerDetails);

  useEffect(() => {
    setSelectedPartnerType(partnerDetails?.partner_type);
  }, [partnerDetails]);

  const NewJobSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    phone: Yup.number(),
    qualification: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
      pincode: Yup.number(),
      state: Yup.string(),
      district: Yup.string(),
    }),
    partner_type: Yup.object().shape({
      label: Yup.string,
      value: Yup.string,
    }),
  });

  const defaultValues = useMemo(
    () => ({
      name: partnerDetails?.name || '',
      phone: partnerDetails?.phone || '',
      qualification: partnerDetails?.qualification || '',
      address: {
        address_line1: partnerDetails?.address?.address_line1,
        address_line2: partnerDetails?.address?.address_line2,
        pincode: partnerDetails?.address?.pincode,
        state: '',
        district: '',
      },
      partner_type: partnerDetails?.partner_type || '',
    }),
    [partnerDetails]
  );

  const methods = useForm({
    resolver: yupResolver(NewJobSchema),
    defaultValues,
  });

  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (partnerDetails) {
      reset(defaultValues);
      setValue('partner_type', partnerDetails?.partner_type);
    }
  }, [partnerDetails, defaultValues, reset, setValue]);

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
  });

  const optionPartnerType = [
    { label: 'All', value: '' },
    ...(partnerTypesList?.partnerTypes || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  console.log(partnerTypesList);

  const basicDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Partner Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Title, short description, image...
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack>
              <Autocomplete
                id="country-select-demo"
                sx={{ width: '100%' }}
                options={optionPartnerType}
                autoHighlight
                getOptionLabel={(option) => option.label}
                onChange={(e, selectedValue) => {
                  setSelectedPartnerType(selectedValue);
                }}
                defaultValue={partnerDetails?.partner_type}
                renderOption={(props, option) => (
                  <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                    {option?.label}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Partner Type"
                    value="All"
                    name="partner_type"
                    onChange={(e) => setSearchPartnerTypeText(e.target.value)}
                    inputProps={{
                      ...params.inputProps,
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    }}
                  />
                )}
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">name</Typography>
              <RHFTextField name="name" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Phone</Typography>
              <RHFTextField name="phone" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Qualification</Typography>
              <RHFTextField name="qualification" />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const addressDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" sx={{ mb: 0.5 }}>
            Partner Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Title, short description, image...
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line1</Typography>
              <RHFTextField
                name="address.address_line1"
                placeholder="Address Line 1"
                type="textarea"
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line2</Typography>

              <RHFTextField
                name="address.address_line2"
                type="textarea"
                placeholder="Address Line 2"
              />
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Pincode</Typography>

              <RHFTextField required name="address.pincode" type="number" placeholder="Pincode" />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderActions = (
    <>
      {mdUp && <Grid md={4} />}
      <Grid xs={12} md={8} sx={{ display: 'flex', alignItems: 'center' }}>
        <Stack sx={{ width: '100%' }} />
        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting}
          sx={{ ml: 2, width: '150px' }}
        >
          {!currentJob ? 'Create Job' : 'Save Changes'}
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        {basicDetails}

        {addressDetails}

        {renderActions}
      </Grid>
    </FormProvider>
  );
}

JobNewEditForm.propTypes = {
  currentJob: PropTypes.object,
};
