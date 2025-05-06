import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useMemo, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, useFieldArray } from 'react-hook-form';

import { LoadingButton } from '@mui/lab';
// @mui
import {
  Box,
  Card,
  Grid,
  Stack,
  alpha,
  Divider,
  Tooltip,
  MenuItem,
  Container,
  Typography,
  IconButton,
} from '@mui/material';

import { paths } from 'src/routes/routes/paths';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  createMemberRole,
  getMemberRoleDetails,
  updateMemberRoleDetails,
} from 'src/server/api/memberRole';

import Iconify from 'src/components/iconify';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import FormProvider, { RHFSelect, RHFCheckbox, RHFTextField } from 'src/components/hook-form';

NewMemberRolePage.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenSchoolId: PropTypes.func,
};

export default function NewMemberRolePage({ open, setOpen, setOpenSchoolId }) {
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { memberRoleDetails, loading } = useSelector((state) => ({
    loading: state?.memberRole?.loading,
    memberRoleDetails: state?.memberRole?.memberRoleDetails,
  }));
  console.log('memberRoleDetails>>>>', memberRoleDetails);
  const params = useParams();
  const navigate = useNavigate();

  const dispatch = useDispatch();

  useEffect(() => {
    if (params?.id) {
      const credentials = {
        memberRoleId: params?.id,
      };
      dispatch(getMemberRoleDetails(credentials));
    }
  }, [dispatch, params?.id]);

  const FormSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    description: Yup.string(),
    options: Yup.array().of(
      Yup.object({
        module: Yup.string(),
        is_create_option_allowed: Yup.bool(),
        is_list_read_option_allowed: Yup.bool(),
        is_details_read_option_allowed: Yup.bool(),
        is_update_option_allowed: Yup.bool(),
        is_delete_option_allowed: Yup.bool(),
      })
    ),
  });

  const defaultValues = useMemo(
    () => ({
      title: memberRoleDetails?.title || '',
      description: memberRoleDetails?.description || '',

      options: memberRoleDetails?.options?.length
        ? memberRoleDetails.options.map((credential) => ({
            module: credential.module || '',
            is_create_option_allowed: credential.is_create_option_allowed || false,
            is_list_read_option_allowed: credential.is_list_read_option_allowed || false,
            is_update_option_allowed: credential.is_update_option_allowed || false,
            is_details_read_option_allowed: credential.is_details_read_option_allowed || false,
            is_delete_option_allowed: credential.is_delete_option_allowed || false,
          }))
        : [
            {
              module: '',
              is_create_option_allowed: false,
              is_list_read_option_allowed: true,
              is_update_option_allowed: false,
              is_details_read_option_allowed: false,
              is_delete_option_allowed: false,
            },
          ],
    }),
    [memberRoleDetails?.description, memberRoleDetails?.options, memberRoleDetails?.title]
  );

  const methods = useForm({
    resolver: yupResolver(FormSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,
    control,

    formState: { isSubmitting },
  } = methods;
  const {
    fields: fieldsCredentials,
    append: appendCredentials,
    remove: removeCredentials,
  } = useFieldArray({
    control,
    name: 'options',
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    console.log('form submit datas =>', data);

    const createCredentials = {
      state: {
        ...data,
      },
      dispatch,
      navigate,
    };

    const updateCredentials = {
      state: {
        ...data,
      },
      memberRoleId: memberRoleDetails?._id,
      dispatch,
      navigate,
    };

    if (memberRoleDetails?._id) {
      dispatch(updateMemberRoleDetails(updateCredentials));
      console.log('updateCredentials>>>>>', updateCredentials);
    } else {
      dispatch(createMemberRole(createCredentials));
      console.log('createCredentials>>>>>', createCredentials);
    }
  });

  const handleAdd = () => {
    appendCredentials({
      module: '',
      is_create_option_allowed: false,
      is_list_read_option_allowed: true,
      is_update_option_allowed: false,
      is_details_read_option_allowed: false,
      is_delete_option_allowed: false,
    });
  };

  const handleRemove = (index) => {
    removeCredentials(index);
  };

  const moduleOption = [
    { label: 'Course', value: 'COURSE' },
    { label: 'Sale', value: 'SALE' },
    { label: 'Transaction', value: 'TRANSACTION' },
    { label: 'Partner', value: 'PARTNER' },
    { label: 'Partner Type', value: 'PARTNER_TYPE' },
    { label: 'Partner Commission', value: 'PARTNER_COMMISSION' },
    { label: 'Earnings', value: 'EARNINGS' },
    { label: 'Lab Model', value: 'LAB_MODEL' },
    { label: 'School', value: 'SCHOOL' },
    { label: 'Class', value: 'CLASS' },
    { label: 'School User', value: 'SCHOOL_USER' },
    { label: 'Resources', value: 'RESOURCES' },
    { label: 'Course Order', value: 'COURSE_ORDER' },
    { label: 'Exam', value: 'EXAM' },
    { label: 'Student', value: 'STUDENT' },
    { label: 'Subscription', value: 'SUBSCRIPTION' },
    { label: 'Other Product', value: 'OTHER_PRODUCT' },
    { label: 'Registration', value: 'REGISTRATION' },
    { label: 'Student Certificate', value: 'STUDENT_CERTIFICATE' },
    { label: 'Bulk Certificate', value: 'BULK_CERTIFICATE' },
    { label: 'Grade', value: 'GRADE' },
    { label: 'Course Category', value: 'COURSE_CATEGORY' },
    { label: 'Settings', value: 'SETTINGS' },
    { label: 'Certificate Template', value: 'CERTIFICATE_TEMPLATE' },
  ];

  const options = watch('options');
  return (
    <Box>
      <MetaHelmet title="Member Role CRUD" />
      <Container maxWidth="xl">
        <CustomBreadcrumbs
          heading={memberRoleDetails?._id ? 'Member Role Update' : 'Member Role Create'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Member Role', href: paths?.dashboard?.memberRole },
            { name: memberRoleDetails?._id ? 'Member Role Update' : 'Create Member Role' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card
          sx={{
            px: 4,
            pb: 4,
            width: {
              xs: '85%',
              xl: '100%',
            },
          }}
        >
          <FormProvider methods={methods} onSubmit={onSubmit}>
            <Stack spacing={3} sx={{ pt: 3 }} className="memberRole">
              {/* Title & Description */}
              <Grid container spacing={1.5}>
                <Grid item xs={12}>
                  <RHFTextField
                    name="title"
                    required
                    size="medium"
                    label="Title"
                    placeholder="Enter Member Role Title"
                  />
                </Grid>
                <Grid item xs={12}>
                  <RHFTextField
                    name="description"
                    label="Description"
                    placeholder="Enter Description"
                    multiline
                    rows={4}
                  />
                </Grid>
              </Grid>

              <Typography variant="subtitle2" sx={{ mt: 0 }}>
                Permissions
                <Divider sx={{ mt: 1 }} />
              </Typography>
              <Grid
                container
                maxWidth="xl"
                spacing={1}
                sx={{ display: 'flex', flexDirection: 'row' }}
              >
                {fieldsCredentials?.map((item, index) => {
                  const selectedModules = options
                    .map((p, i) => i !== index && p.module)
                    .filter(Boolean);

                  const filteredOptions = moduleOption.filter(
                    (option) => !selectedModules.includes(option.value)
                  );
                  // const nonCrudModules = ['ORDER', 'USER', 'DASHBOARD'];
                  // const selectedModule = options?.[index]?.module;
                  // const isNonCrudModule = nonCrudModules.includes(selectedModule);
                  // console.log('isNonCrudModule:', isNonCrudModule);
                  // const isModuleSelected = selectedModule !== '';

                  return (
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      md={4}
                      xl={2}
                      sx={{ display: 'flex', flexDirection: 'row' }}
                    >
                      <Card
                        sx={{
                          p: 2,
                          position: 'relative',
                          backgroundColor: 'rgb(245, 245, 245)',
                          mb: 2,
                        }}
                      >
                        <Stack key={item.id}>
                          <RHFSelect
                            required
                            name={`options[${index}].module`}
                            label="Module"
                            size="small"
                          >
                            {filteredOptions.map((option) => (
                              <MenuItem key={option.value} value={option.value}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </RHFSelect>
                          <Stack direction="row" gap={8} mt={1}>
                            <Stack className="1st">
                              <Stack className="custom-checkbox">
                                <RHFCheckbox
                                  label="View all list"
                                  disabled
                                  name={`options[${index}].is_list_read_option_allowed`}
                                />
                              </Stack>
                              <Stack className="custom-checkbox">
                                <RHFCheckbox
                                  label="View single"
                                  name={`options[${index}].is_details_read_option_allowed`}
                                />
                              </Stack>
                              <Stack className="custom-checkbox">
                                <RHFCheckbox
                                  // disabled={isModuleSelected && isNonCrudModule}
                                  label="Create"
                                  name={`options[${index}].is_create_option_allowed`}
                                  TypographyProps={{ style: { fontSize: '14px' } }}
                                />
                              </Stack>
                            </Stack>
                            <Stack className="2nd">
                              <Stack className="custom-checkbox">
                                <RHFCheckbox
                                  // disabled={isModuleSelected && isNonCrudModule}
                                  label="Update"
                                  name={`options[${index}].is_update_option_allowed`}
                                />
                              </Stack>
                              <Stack className="custom-checkbox">
                                <RHFCheckbox
                                  // disabled={isModuleSelected && isNonCrudModule}
                                  label="Delete"
                                  name={`options[${index}].is_delete_option_allowed`}
                                />
                              </Stack>{' '}
                            </Stack>
                          </Stack>
                        </Stack>
                        <Stack
                          alignItems="end"
                          position="absolute"
                          right="16px"
                          bottom="13px"
                          justifyContent="flex-end"
                          className="deleteIcon"
                        >
                          <Tooltip title="Delete Permission">
                            <IconButton
                              onClick={() => handleRemove(index)}
                              color="error"
                              className="remove-button"
                              sx={{
                                width: 30,
                                height: 30,
                                border: '.5px solid #e5e5e5',
                                // backgroundColor: 'rgba(0, 0, 0, 0.48)',
                              }}
                            >
                              <Iconify icon="solar:trash-bin-trash-bold" />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Card>
                    </Grid>
                  );
                })}
                {options.length < moduleOption.length && (
                  <Grid item xs={12} sm={6} md={4}>
                    <Box
                      sx={{
                        p: 5,
                        width: {
                          xs: '250px',
                          xl: '230px',
                        },
                        height: '188px',
                        outline: 'none',
                        borderRadius: '16px',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        position: 'relative',
                        bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08),
                        border: (theme) => `1px dashed ${alpha(theme.palette.grey[500], 0.2)}`,
                        transition: (theme) => theme.transitions.create(['opacity', 'padding']),
                        '&:hover': {
                          opacity: 0.72,
                        },
                      }}
                    >
                      <Stack
                        height="100%"
                        spacing={3}
                        onClick={handleAdd}
                        alignItems="center"
                        justifyContent="center"
                        flexWrap="wrap"
                      >
                        <Stack spacing={0.5} alignItems="center" sx={{ color: 'text.disabled' }}>
                          {/* <Iconify icon="eva:cloud-upload-fill" width={40} /> */}
                          <Iconify icon="eva:plus-fill" width={40} />
                          <Typography variant="body2" textAlign="center">
                            Permissions
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                  </Grid>
                )}
              </Grid>
              <Divider />
              <Stack direction="row" justifyContent="end" mx={2} my={2}>
                <LoadingButton
                  type="submit"
                  variant="contained"
                  size="small"
                  loading={isSubmitting || loading}
                  sx={{
                    ml: 2,
                    color: 'white',
                    width: '106px',
                    backgroundColor: '#FDA92D',
                    '&:hover': { backgroundColor: '#e6951e' },
                  }}
                >
                  Save{' '}
                </LoadingButton>
              </Stack>
            </Stack>
          </FormProvider>
        </Card>
      </Container>
    </Box>
  );
}
