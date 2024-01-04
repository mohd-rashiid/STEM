import * as Yup from 'yup';
import { useMemo } from 'react';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import { orange } from '@mui/material/colors';
import Grid from '@mui/material/Unstable_Grid2';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useResponsive } from 'src/hooks/use-responsive';

import { registerSchool } from 'src/server/api/school';

import { useSnackbar } from 'src/components/snackbar';
import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function SchoolRegistrationForm({ openDialog }) {
  const dispatch = useDispatch();
  const mdUp = useResponsive('up', 'md');
  const { enqueueSnackbar } = useSnackbar();

  const { error, loading, labModelList } = useSelector((state) => ({
    error: state.partner.error,
    loading: state.partner.loading,
    labModelList: state.labModel.labModel,
  }));

  const RegisterSchoolSchema = Yup.object().shape({
    name: Yup.string().required('Title is required'),
    phone: Yup.string(),
    email: Yup.string().email().required('Email is required'),

    lab_model: Yup.object().shape({
      value: Yup.string(),
      label: Yup.string(),
    }),
    installation_date: Yup.string(),
    partner_code: Yup.string(),
    address: Yup.object().shape({
      address_line1: Yup.string(),
      address_line2: Yup.string(),
      pincode: Yup.number(),
      state: Yup.string(),
      district: Yup.string(),
      country: Yup.string(),
    }),
  });

  const defaultValues = useMemo(
    () => ({
      name: '',
      phone: '',
      email: '',

      lab_model: {
        value: '',
        label: '',
      },
      installation_date: '',
      partner_code: '',
      address: {
        address_line1: '',
        address_line2: '',
        pincode: '',
        state: '',
        district: '',
        country: '',
      },
    }),
    []
  );

  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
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
        lab_model: data.lab_model.value,
      },
      reset,
      enqueueSnackbar,
      openDialog,
    };
    dispatch(registerSchool(credentials));
  });

  const renderProfile = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            School Admin
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Please provide the contact information for your school administrator so that we can keep
            you updated with our latest information.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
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

            {/* <Stack spacing={1.5}>
              <Typography variant="subtitle2">Content</Typography>
              <RHFEditor simple name="content" />
            </Stack> */}
          </Stack>
        </Card>
      </Grid>
    </>
  );

  const renderSchoolDetails = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            School Details
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            provide your school information in this section.
          </Typography>
        </Grid>
      )}

      <Grid xs={12} md={8}>
        <Card>
          {!mdUp && <CardHeader title="Details" />}

          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">
                School Name <span className="color-danger">*</span>
              </Typography>
              <RHFTextField required name="name" placeholder="Enter your full name" />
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

  // useEffect(() => {
  //   const credentials = {
  //     page: '',
  //     search: '',
  //     limit: '',
  //     dispatch,
  //   };
  //   dispatch(getAllPartner(credentials));
  // }, [dispatch]);

  // const PARTNER_OPTIONS = partnersList?.partners?.map((item) => ({
  //   value: item?._id,
  //   label: item?.name,
  // }));
  // useEffect(() => {
  //   const credentials = {
  //     page: '',
  //     search: '',
  //     limit: '',
  //     dispatch,
  //   };
  //   dispatch(getAllLabModel(credentials));
  // }, [dispatch]);

  // const Lab_Model_OPTIONS = labModelList?.labModels?.map((item) => ({
  //   value: item?._id,
  //   label: item?.title,
  // }));

  // const renderPartner = (
  //   <>
  //     {mdUp && (
  //       <Grid md={4}>
  //         <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
  //           School Lab Model
  //         </Typography>
  //         <Typography variant="body2" sx={{ color: 'text.secondary' }}>
  //           Discover our cutting-edge school lab, enhancing student learning experiences
  //         </Typography>
  //         <Typography variant="caption" sx={{ color: 'text.secondary' }}>
  //           Passionate about STEM? Dive into the future with our school lab, igniting curiosity for
  //           innovative education
  //         </Typography>
  //       </Grid>
  //     )}

  //     <Grid xs={12} md={8}>
  //       <Card>
  //         {!mdUp && <CardHeader title="Properties" />}

  //         <Stack spacing={3} sx={{ p: 3 }}>
  //           {/* <RHFAutocomplete
  //             name="partner"
  //             label="Partner"
  //             options={PARTNER_OPTIONS || []}
  //             getOptionLabel={(option) => option.label}
  //             isOptionEqualToValue={(option, value) => option.value === value.value}
  //             renderOption={(props, option) => (
  //               <li {...props} key={option.value} id={option.value}>
  //                 {option.label}
  //               </li>
  //             )}
  //             placeholder="select country"
  //           /> */}
  //           <RHFAutocomplete
  //             name="lab_model"
  //             label="Lab Model"
  //             options={Lab_Model_OPTIONS || []}
  //             getOptionLabel={(option) => option.label}
  //             isOptionEqualToValue={(option, value) => option.value === value.value}
  //             renderOption={(props, option) => (
  //               <li {...props} key={option.value} id={option.value}>
  //                 {option.label}
  //               </li>
  //             )}
  //             placeholder="select Lab Model"
  //           />

  //           <Stack spacing={1.5}>
  //             <Typography variant="subtitle2">Installation Date</Typography>
  //             <RHFTextField
  //               name="installation_date"
  //               placeholder="10-12-2024"
  //               type="date"
  //               InputProps={{
  //                 startAdornment: (
  //                   <InputAdornment position="start">
  //                     {/* <Box sx={{ typography: 'subtitle2', color: 'text.disabled' }}></Box> */}
  //                   </InputAdornment>
  //                 ),
  //               }}
  //             />
  //           </Stack>
  //         </Stack>
  //       </Card>
  //     </Grid>
  //   </>
  // );

  const renderAddress = (
    <>
      {mdUp && (
        <Grid md={4}>
          <Typography variant="h6" color={orange[500]} sx={{ mb: 0.5 }}>
            Address
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Please provide your school address details in the designated fields in order for us to
            gather information about you.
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
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Country</Typography>
              <RHFTextField name="address.country" type="text" placeholder="Enter your country" />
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
        {renderSchoolDetails}
        {renderAddress}

        {renderProfile}

        {renderActions}
      </Grid>
    </FormProvider>
  );
}

SchoolRegistrationForm.propTypes = {
  openDialog: PropTypes.func,
};
