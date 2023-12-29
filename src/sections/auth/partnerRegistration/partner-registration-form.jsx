import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Switch from '@mui/material/Switch';
import { orange } from '@mui/material/colors';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useRouter } from 'src/routes/hooks';

import { useResponsive } from 'src/hooks/use-responsive';

import { _roles } from 'src/_mock';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, {
  RHFTextField,
  RHFRadioGroup,
  RHFAutocomplete,
} from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function PartnerRegistrationForm({ currentJob }) {
  const router = useRouter();

  const mdUp = useResponsive('up', 'md');

  const { enqueueSnackbar } = useSnackbar();

  const NewJobSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    content: Yup.string().required('Content is required'),
    employmentTypes: Yup.array().min(1, 'Choose at least one option'),
    role: Yup.string().required('Role is required'),
    skills: Yup.array().min(1, 'Choose at least one option'),
    workingSchedule: Yup.array().min(1, 'Choose at least one option'),
    benefits: Yup.array().min(1, 'Choose at least one option'),
    locations: Yup.array().min(1, 'Choose at least one option'),
    expiredDate: Yup.mixed().nullable().required('Expired date is required'),
    salary: Yup.object().shape({
      type: Yup.string(),
      price: Yup.number().min(1, 'Price is required'),
      negotiable: Yup.boolean(),
    }),
    experience: Yup.string(),
  });

  const defaultValues = useMemo(
    () => ({
      title: currentJob?.title || '',
      content: currentJob?.content || '',
      employmentTypes: currentJob?.employmentTypes || [],
      experience: currentJob?.experience || '1 year exp',
      role: currentJob?.role || _roles[1],
      skills: currentJob?.skills || [],
      workingSchedule: currentJob?.workingSchedule || [],
      locations: currentJob?.locations || [],
      benefits: currentJob?.benefits || [],
      expiredDate: currentJob?.expiredDate || null,
      salary: currentJob?.salary || {
        type: 'Hourly',
        price: 0,
        negotiable: false,
      },
    }),
    [currentJob]
  );

  const methods = useForm({
    resolver: yupResolver(NewJobSchema),
    defaultValues,
  });

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (currentJob) {
      reset(defaultValues);
    }
  }, [currentJob, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
    reset();
    enqueueSnackbar(currentJob ? 'Update success!' : 'Create success!');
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
              <Typography variant="subtitle2">Name</Typography>
              <RHFTextField required name="name" placeholder="Enter your full name" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Phone</Typography>
              <RHFTextField name="phone" type="number" placeholder="Enter your phone number" />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Email</Typography>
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
                placeholder="Enter your email address"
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

            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Country</Typography>
              <RHFAutocomplete
                name="role"
                autoHighlight
                options={_roles.map((option) => option)}
                getOptionLabel={(option) => option}
                renderOption={(props, option) => (
                  <li {...props} key={option}>
                    {option}
                  </li>
                )}
              />
            </Stack>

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
                type="number"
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
          label="Publish"
          sx={{ flexGrow: 1, pl: 3 }}
        />

        <LoadingButton
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting}
          sx={{ ml: 2 }}
        >
          {!currentJob ? 'Create Job' : 'Save Changes'}
        </LoadingButton>
      </Grid>
    </>
  );

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        {renderProfile}

        {renderPartner}

        {renderAddress}

        {renderActions}
      </Grid>
    </FormProvider>
  );
}

PartnerRegistrationForm.propTypes = {
  currentJob: PropTypes.object,
};
