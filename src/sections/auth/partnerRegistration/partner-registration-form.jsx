import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import { orange } from '@mui/material/colors';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useResponsive } from 'src/hooks/use-responsive';

import { getAllCountries } from 'src/server/api/country';
import { registerPartner } from 'src/server/api/partner';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, {
  RHFTextField,
  RHFRadioGroup,
  RHFAutocomplete,
} from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function PartnerRegistrationForm({ openDialog }) {
  const dispatch = useDispatch();
  const mdUp = useResponsive('up', 'md');
  const { enqueueSnackbar } = useSnackbar();

  const { error, loading, countryList } = useSelector((state) => ({
    error: state.partner.error,
    loading: state.partner.loading,
    countryList: state.country.country,
  }));

  const RegisterPartnerSchema = Yup.object().shape({
    name: Yup.string().required('Title is required'),
    phone: Yup.string(),
    email: Yup.string().email().required('Email is required'),
    qualification: Yup.string(),
    type: Yup.string(),
    country: Yup.object().shape({
      value: Yup.string(),
      label: Yup.string(),
    }),
    partner_code: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
      pincode: Yup.number(),
      state: Yup.string(),
      district: Yup.string(),
    }),
  });

  const defaultValues = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',
      qualification: '',
      type: '',
      country: {
        value: '',
        label: '',
      },
      partner_code: '',
      address: {
        address_line1: '',
        address_line2: '',
        pincode: '',
        state: '',
        district: '',
      },
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(RegisterPartnerSchema),
    defaultValues,
  });

  const {
    reset,
    control,
    watch,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    const credentials = {
      state: {
        ...data,
        country: data.country.value,
      },
      reset,
      enqueueSnackbar,
      openDialog,
    };
    dispatch(registerPartner(credentials));
  });

  const renderProfile = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            Profile
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            To become a partner,
            <br /> kindly fill out the provided form
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            provide profile information in this section.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">
                Name <span className="color-danger">*</span>
              </Typography>
              <RHFTextField required name="name" placeholder="Enter your full name" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Phone</Typography>
              <RHFTextField name="phone" type="number" placeholder="Enter your phone number" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">
                Email <span className="color-danger">*</span>
              </Typography>
              <RHFTextField
                required
                name="email"
                type="email"
                placeholder="Enter your email address"
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Qualification</Typography>
              <RHFTextField
                name="qualification"
                type="text"
                placeholder="Enter your qualifications"
              />
            </Stack>

            {/* <Stack spacing={1.5}>
              <Typography variant="subtitle2">Content</Typography>
              <RHFEditor simple name="content" />
            </Stack> */}
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const PARTNER_TYPE_OPTIONS = [
    { value: 'affiliate', label: 'Affiliate' },
    { value: 'franchise', label: 'Franchise' },
    { value: 'country_head', label: 'Country Head' },
  ];

  useEffect(() => {
    const credentials = {
      page: '',
      search: '',
      limit: '',
      dispatch,
    };
    dispatch(getAllCountries(credentials));
  }, [dispatch]);

  const COUNTRY_OPTIONS = countryList?.countries?.map((item) => ({
    value: item?._id,
    label: item?.name,
  }));

  const renderPartner = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            Affiliate Partner
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Join our partner network and boost your income!.
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Are you passionate about STEM education and inspiring kids to pursue STEM careers? Do
            you dream of owning your own business & boost your income? Join our partner program
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Properties" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1}>
              <Typography variant="subtitle2">Partner Type</Typography>
              <RHFRadioGroup
                row
                spacing={4}
                id="partner-type-id"
                name="type"
                options={PARTNER_TYPE_OPTIONS}
              />
            </Stack>

            <RHFAutocomplete
              name="country"
              label="Country"
              options={COUNTRY_OPTIONS || []}
              getOptionLabel={(option) => option.label}
              isOptionEqualToValue={(option, value) => option.value === value.value}
              renderOption={(props, option) => (
                <li {...props} key={option.value} id={option.value}>
                  {option.label}
                </li>
              )}
              placeholder="select country"
            />

            {/* <Stack spacing={1.5}>
              <Typography variant="subtitle2">Country</Typography>
              <RHFAutocomplete
                name="country"
                autoHighlight
                options={countryList?.countries?.map((option) => option)}
                getOptionLabel={(option) => option?.name}
                renderOption={(props, option) => (
                  <li {...props} key={option?._id}>
                    {option?.name}
                  </li>
                )}
                placeholder="select country"
              />
            </Stack> */}

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Partner Code</Typography>
              <RHFTextField
                name="partner_code"
                placeholder="P023"
                type="text"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Box sx={{ typography: 'subtitle2', color: 'text.disabled' }}>#</Box>
                    </InputAdornment>
                  ),
                }}
              />
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderAddress = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            Address
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Please provide your address details in the designated fields in order for us to gather
            information about you.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line 1</Typography>
              <RHFTextField
                name="address.address_line1"
                placeholder="Enter your address"
                type="textarea"
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Address Line 2</Typography>
              <RHFTextField
                name="address.address_line2"
                type="textarea"
                placeholder="Enter your address"
              />
            </Stack>

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Pincode</Typography>
              <RHFTextField
                required
                name="address.pincode"
                type="number"
                placeholder="Enter your pincode"
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">State</Typography>
              <RHFTextField name="address.state" type="text" placeholder="Enter your state" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">District</Typography>
              <RHFTextField name="address.district" type="text" placeholder="Enter your district" />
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
        <FormControlLabel
          control={<Switch defaultChecked />}
          label="Agree to terms and conditions"
          sx={{ flexGrow: 1, pl: 3 }}
        />

        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting || loading}
          sx={{ ml: 2, px: 10 }}
          color="success"
        >
          Submit
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3} sx={{ mb: 10 }}>
        {renderProfile}

        {renderPartner}

        {renderAddress}

        {renderActions}
      </Grid>
    </FormProvider>
  );
}

PartnerRegistrationForm.propTypes = {
  openDialog: PropTypes.func,
};
