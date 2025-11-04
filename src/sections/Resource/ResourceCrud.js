import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { Controller, useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { getAllMemberRoleList } from 'src/server/api/memberRole';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
// import DeleteIcon from '@mui/icons-material/Delete';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Stack,
  Alert,
  Dialog,
  Switch,
  Typography,
  DialogTitle,
  DialogContent,
  Tabs,
  Tab,
  Card,
  Grid,
  Checkbox,
  Box,
} from '@mui/material';

// import download from 'src/assets/other/download.png';
import { getAllLabModel } from 'src/server/api/labModel';
import { getAllCoursesList } from 'src/server/api/courses';
import { createResource, updateResourceDetails } from 'src/server/api/resource';

// import Iconify from 'src/components/iconify';
// components
import FormProvider from 'src/components/hook-form/form-provider';
// import { ResourceFileUpload } from 'src/components/CustomFields/resourceFileUpload';
import { ResourceFileUpload } from 'src/components/CustomFields/resourceFileUpload';
// import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';
import { RHFSelect, RHFTextField, OspSelectAutocomplete } from 'src/components/hook-form';
// import { ResourceFileUpload } from 'src/components/CustomFields/resourceFileUpload';

ResourceCrud.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setResourceData: PropTypes.func,
  isUpdate: PropTypes.object,
  setCategory: PropTypes.any,
};

export default function ResourceCrud({ open, setOpen, isUpdate, setResourceData, setCategory }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    setOpen(false);
    setResourceData({});
  };
  const dispatch = useDispatch();

  const { loading, error, labModelList, courseList, memberRoles } = useSelector((state) => ({
    loading: state.resource.loading,
    error: state.resource.error,
    labModelList: state.labModel.labModel,
    courseList: state.Course.course,
    memberRoles: state.memberRole.memberRoles,
  }));
  const [tabValue, setTabValue] = useState('basic_details');
  const [selectedStemCenter, setSelectedStemCenter] = useState([]);

  useEffect(() => {
    setSelectedStemCenter(isUpdate?.center_categories);
  }, [isUpdate?.center_categories]);

  const ResourceSchema = Yup.object().shape({
    title: Yup.string(),
    // category: Yup.string(),
    // lab_model: Yup.string(),
    // course: Yup.string(),
    // exam: Yup.string(),
    // description: Yup.string(),
    // external_url: Yup.lazy(() =>
    //   Yup.array().of(
    //     Yup.object({
    //       url: Yup.string(),
    //     })
    //   )
    // ),
    platform: Yup.array().of(Yup.string()),
    lab_models: Yup.array().of(
      Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      })
    ),
    courses: Yup.array().of(
      Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      })
    ),
  });

  const defaultLabModel = useMemo(
    () =>
      isUpdate?.lab_models?.map((item) => ({
        label: item?.title || '',
        value: item?._id || '',
      })) || [],
    [isUpdate]
  );
  const defaultMemberRole = useMemo(
    () =>
      isUpdate?.member_roles?.map((item) => ({
        label: item?.title || '',
        value: item?._id || '',
      })) || [],
    [isUpdate]
  );
  const defaultCourses = useMemo(
    () =>
      isUpdate?.courses?.map((item) => ({
        label: item?.title || '',
        value: item?._id || '',
      })) || [],
    [isUpdate]
  );

  const [searchLabModel, setSearchLabModel] = useState('');
  const [searchCourse, setSearchCourse] = useState('');
  const [searchMemberRole, setSearchMemberRole] = useState('');

  // const [searchProduct, setSearchproduct] = useState('');

  const [isExternalUrl, setIsExternalUrl] = useState(false);
  const [filePreview, setFilePreview] = useState([]);

  console.log('isUpdate?.external_url', isUpdate?.external_url);

  const defaultValues = useMemo(
    () => ({
      title: isUpdate?.title || '',
      category: isUpdate?.category || '',
      media_type: isUpdate?.media_type || '',
      labmodels: defaultLabModel || [],
      member_roles: defaultMemberRole || [],

      courses: defaultCourses || [],
      external_url: isUpdate?.external_url || '',
      course_type: isUpdate?.course_type,
      platform: isUpdate?.platform?.map((i) => i),
      center_categories: isUpdate?.center_categories,

      // file_type: isUpdate?.file_type,
      // media_type: isUpdate?.media_type,
    }),
    [
      isUpdate?.title,
      isUpdate?.category,
      isUpdate?.media_type,
      isUpdate?.external_url,
      isUpdate?.course_type,
      isUpdate?.platform,
      isUpdate?.center_categories,
      defaultLabModel,
      defaultMemberRole,
      defaultCourses,
    ]
  );

  // console.log('defualt values', defaultValues);

  useEffect(() => {
    if (isUpdate?._id) {
      setIsExternalUrl(isUpdate?.is_external_url);

      setFilePreview(
        [
          {
            public_id: isUpdate?.file_url?.public_id,
            url: isUpdate?.file_url?.url,
          },
        ] || []
      );
    }
  }, [isUpdate]);

  console.log('file Tyle>>>>>>>>', isUpdate?.file_type);

  useEffect(() => {
    if (
      ((filePreview[0] && filePreview[0]?.public_id === undefined) ||
        filePreview[0]?.public_id === '') &&
      (filePreview[0]?.url === undefined || filePreview[0]?.url === '')
    ) {
      setFilePreview([]);
    }
  }, [filePreview]);

  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleTextFieldChangeLabModel = (value) => {
    setSearchLabModel(value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchLabModel,
      limit: 10,
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

  const optionCourse = [
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleTextFieldChangeCourse = (value) => {
    setSearchCourse(value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchCourse,
      limit: 10,
      dispatch,
    };
    dispatch(getAllCoursesList(credentials));
  }, [dispatch, searchCourse]);

  // member role

  const optionMemberRole = [
    ...(memberRoles?.memberRoles || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleTextFieldChangeMemberRole = (value) => {
    setSearchMemberRole(value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchMemberRole,
      limit: 10,
      dispatch,
      sort: 'active',
    };
    dispatch(getAllMemberRoleList(credentials));
  }, [dispatch, searchMemberRole]);
  // const handleTextFieldChangeProduct = (value) => {
  //   setSearchCourse(value);
  // };

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: searchProduct,
  //     limit: 10,
  //     dispatch,
  //   };
  //   dispatch(getAllLabModel(credentials));
  // }, [dispatch, searchProduct]);

  const methods = useForm({
    resolver: yupResolver(ResourceSchema),
    defaultValues,
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
    watch,
    control,
    setValue,
  } = methods;

  const handleClear = () => {
    reset(defaultValues);
  };

  // const category = watch('category');
  const urlLink = watch('external_url');

  console.log('urlLink>........', urlLink);

  // const types = [
  //   {
  //     label: 'Select..',
  //     value: '',
  //   },
  //   {
  //     label: 'School',
  //     value: 'school',
  //   },
  //   {
  //     label: 'Course',
  //     value: 'course',
  //   },
  //   // {
  //   //   label: 'Products',
  //   //   value: 'product',
  //   // },
  //   {
  //     label: 'Learning Center',
  //     value: 'learning_center',
  //   },
  //   // {
  //   //   label: 'Product',
  //   //   value: 'product',
  //   // },
  // ];

  const fileType = [
    {
      label: 'Select File Type',
      value: '',
    },
    {
      label: 'Video',
      value: 'VIDEO',
    },
    {
      label: 'Pdf',
      value: 'PDF',
    },
    {
      label: 'Software',
      value: 'SOFTWARE',
    },
    {
      label: 'Other',
      value: 'OTHER',
    },
  ];

  useEffect(() => {
    if (!isExternalUrl) {
      setValue('external_url', '');
    } else {
      setValue('external_url', isUpdate?.external_url);
    }
  }, [isExternalUrl, isUpdate?.external_url, setValue]);

  // console.log(external_url)
  // const handleRemoveFile = () => {
  //   setFilePreview([]);
  // };

  // const extension = filePreview && filePreview[0]?.url.split('.').pop().toLowerCase();
  console.log(isExternalUrl);
  const onSubmit = handleSubmit(async (data) => {
    // Ensure file category is in uppercase

    const labModels = data?.labmodels?.map((item) => item?.value);
    const coursesData = data?.courses?.map((item) => item?.value);
    const memberRoleData = data?.member_roles?.map((item) => item?.value);

    // const availableForPartner = data?.platform?.includes('PARTNER_PANEL');

    const credentialsCreate = {
      state: {
        // ...data,
        title: data?.title,
        file_url: (!isExternalUrl && filePreview[0] && filePreview[0]) || {},
        is_external_url: isExternalUrl,
        external_url: (isExternalUrl && data?.external_url) || '',
        center_categories: selectedStemCenter,
        member_roles: memberRoleData || [],
        lab_models: labModels || [],
        courses: coursesData || [],
        media_type: data?.media_type,
        // available_for_partner: availableForPartner,
        platform: data?.platform,
      },
      dispatch,
      handleClose,
      handleClear,
      setCategory,
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          // ...data,
          title: data?.title,
          file_url: (!isExternalUrl && filePreview[0] && filePreview[0]) || {},
          is_external_url: isExternalUrl,
          external_url: (isExternalUrl && data?.external_url) || '',
          lab_models: labModels || [],
          courses: coursesData || [],
          member_roles: memberRoleData || [],
          center_categories: selectedStemCenter,
          // available_for_partner: availableForPartner,
          media_type: data?.media_type,
          platform: data?.platform,
        },
        resourceId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
        setCategory,
      };
      dispatch(updateResourceDetails(credentialsUpdate));
    } else {
      console.log('credentialsCreate', credentialsCreate);
      dispatch(createResource(credentialsCreate));
    }
  });
  const sortOptions = [
    {
      label: 'Details',
      value: 'basic_details',
    },

    {
      label: 'Publishing',
      value: 'publish',
    },
  ];
  // const platformOptions = [
  //   {
  //     label: 'Academy',
  //     value: 'academy',
  //   },
  //   {
  //     label: 'School',
  //     value: 'school',
  //   },
  //   {
  //     label: 'Stem Centre',
  //     value: 'stem_center',
  //   },
  // ];
  const stemCenterOptions = [
    {
      label: 'Basic',
      value: 'BASIC',
    },
    {
      label: 'Advanced',
      value: 'ADVANCED',
    },
    {
      label: 'Premium',
      value: 'PREMIUM',
    },
  ];
  const handlePrevTab = () => {
    // eslint-disable-next-line no-constant-condition
    if ('publish') {
      setTabValue('basic_details');
    } else {
      setTabValue('basic_details');
    }
  };

  const handleNextTab = () => {
    if (tabValue === 'basic_details') {
      setTabValue('publish');
    }
  };
  const handleToggle = (value) => {
    setSelectedStemCenter((prev = []) =>
      prev?.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };
  const renderForm = (
    <>
      <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
        {error.message && <Alert severity="error">{error?.message}</Alert>}
      </Stack>

      <Stack spacing={2} direction="row" mb="24px">
        <RHFTextField
          name="title"
          type="text"
          label="Title"
          placeholder="Enter Resource Title"
          size="small"
        />
      </Stack>

      {/* <Stack spacing={2} direction="row" mb="24px">
        <RHFSelect
          native
          name="category"
          label="Category"
          size="small"
          required
          InputLabelProps={{ shrink: true }}
        >
          {types?.map((type) => (
            <option key={type?.value} value={type?.value}>
              {type?.label}
            </option>
          ))}
        </RHFSelect>
      </Stack> */}
      {/* {category === 'school' && (
        <Stack spacing={2} direction="row" mb="24px">
          <OspSelectAutocomplete
            name="labmodels"
            control={control}
            options={optionLabModel}
            defaultValue={defaultLabModel || []}
            multiple
            // required
            label="Lab Models"
            handleTextFieldChange={handleTextFieldChangeLabModel}
            size="small"
          />
        </Stack>
      )} */}
      {/* {category === 'course' && (
        <Stack spacing={2} direction="row" mb="24px">
          <OspSelectAutocomplete
            name="courses"
            control={control}
            options={optionCourse}
            defaultValue={defaultCourses || []}
            multiple
            // required={category === 'course'}
            label="Courses"
            handleTextFieldChange={handleTextFieldChangeCourse}
            size="small"
          />
          <Autocomplete
            id="partner-select-demo"
            sx={{ width: '100%' }}
            options={optionCourse}
            autoHighlight
            multiple
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option?.label}
              </Box>
            )}
            value={selectedCourses}
            onChange={handleAutocompleteChangeCourse} // Handle changes for multiple course selection
            renderInput={(params) => (
              <TextField
                {...params}
                label="Course"
                required
                onChange={handleTextFieldChangeCourse}
                inputProps={{
                  ...params.inputProps,
                }}
                size="medium"
              />
            )}
          /> 
        </Stack>
      )} */}

      {/* {category === 'product' && (
        <Stack spacing={2} direction="row" mb="24px">
          <OspSelectAutocomplete
            name="products"
            control={control}
            options={optionProducts}
            defaultValue={defaultLabModel || []}
            multiple
            label="Products"
            handleTextFieldChange={handleTextFieldChangeProduct}
            size="medium"
          />
        </Stack>
      )} */}

      <Typography variant="subtitle2">Upload a file or specify a URL</Typography>
      <Stack spacing={2} direction="row" my={2}>
        <RHFSelect
          native
          name="media_type"
          label="File Type"
          size="small"
          required
          InputLabelProps={{ shrink: true }}
        >
          {fileType?.map((type) => (
            <option key={type?.value} value={type?.value}>
              {type?.label}
            </option>
          ))}
        </RHFSelect>
      </Stack>
      {!isExternalUrl && (
        <Stack my={1}>
          {/* <FileUploadCustom
            uploadUrl="stemxpert"
            setImagesPreview={setFilePreview}
            imagesPreview={filePreview}
            title="Upload File"
            imageSize={4}
            isResource
          /> */}

          <ResourceFileUpload
            uploadUrl="stemxpert"
            setImagesPreview={setFilePreview}
            imagesPreview={filePreview}
            title="Upload File"
            imageSize={4}
            isResource
          />
          {/* <ResourceFileUpload
            uploadUrl="stemxpert"
            setImagesPreview={setFilePreview}
            imagesPreview={filePreview}
            title="Upload File"
            imageSize={4}
            isResource
          /> */}
        </Stack>
      )}
      {/* <Stack flexDirection="row">
        {filePreview?.map((img, key) => (
          <Stack
            key={key}
            sx={{ mt: 1, width: '100%', backgroundColor: 'ThreeDFace', borderRadius: 1, p: 1 }}
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            mr={2}
          >
            {extension === 'pdf' ? (
              <Stack direction="row" alignItems="center">
                <img
                  alt={img?.public_id}
                  src={download}
                  style={{
                    width: '80px',
                    height: '60px',
                    objectFit: 'contain',
                    // filter:
                    //   deleteLoad?.status && deleteLoad?.id === img?.public_id
                    //     ? 'grayscale(1)'
                    //     : 'none',
                  }}
                />
                <Box sx={{ display: 'flex', flexWrap: 'wrap', width: '30px' }}>
                  <Typography sx={{ fontSize: '12px' }}>{img?.url}</Typography>
                </Box>
              </Stack>
            ) : (
              <Stack direction="row" alignItems="center">
                <img
                  alt={img?.public_id}
                  src={img?.url}
                  style={{
                    width: '80px',
                    height: '60px',
                    objectFit: 'contain',
                    // filter:
                    //   deleteLoad?.status && deleteLoad?.id === img?.public_id
                    //     ? 'grayscale(1)'
                    //     : 'none',
                  }}
                />
              </Stack>
            )}
            <IconButton
              onClick={handleRemoveFile}
              color="error"
              sx={{ width: 30, height: 30, mx: 1 }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
        ))}
      </Stack> */}
      {filePreview && filePreview?.length <= 0 && (
        <Card variant="outlined" sx={{ p: 1, pl: 1.5, boxShadow: 'unset', mt: 2 }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            width="100%"
            ml={0.7}
            mb={1.5}
          >
            <Typography variant="subtitle2">Is External URL ?</Typography>
            <Switch
              name="is_external_url"
              color="primary"
              size="medium"
              checked={isExternalUrl}
              onChange={() => setIsExternalUrl(!isExternalUrl)}
            />
          </Stack>
          {isExternalUrl && (
            <Stack spacing={2} direction="row">
              <RHFTextField
                name="external_url"
                type="text"
                size="small"
                label="URL"
                placeholder="Paste here"
              />
            </Stack>
          )}
        </Card>
      )}
      <Grid container justifyContent="flex-end" spacing={2} mt={3}>
        <Grid item>
          <Button
            variant="outlined"
            size="small"
            sx={{ color: 'black', border: 'unset', backgroundColor: '#F1F1F1', width: '77px' }}
            onClick={handleClose}
          >
            Close
          </Button>
          <Button
            variant="contained"
            size="small"
            sx={{ ml: 2, color: 'white', width: '77px', backgroundColor: '#FDA92D' }}
            onClick={handleNextTab}
            disabled={filePreview?.length <= 0 && !urlLink}
          >
            Next
          </Button>
        </Grid>
      </Grid>
    </>
  );

  // console.log(handlePrevTab)

  const platformDetails = (
    <Stack spacing={3} sx={{ pt: 2 }}>
      <Controller
        name="platform"
        control={control}
        rules={{
          validate: (value) => value?.length > 0 || 'Select at least one platform',
        }}
        render={({ field }) => {
          const { value = [], onChange } = field;

          const handleSelect = (val) => {
            if (value.includes(val)) {
              onChange(value.filter((v) => v !== val));
            } else {
              onChange([...value, val]);
            }
          };

          return (
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Platforms</Typography>
              {/* ACADEMY */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.5,
                  width: '100%',
                  cursor: 'pointer',
                  // backgroundColor: value.includes('ACADEMY') ? '#F4F6F8' : '#fff',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleSelect('ACADEMY')}
                >
                  <Checkbox
                    color="success"
                    checked={value.includes('ACADEMY')}
                    onChange={() => handleSelect('ACADEMY')}
                  />
                  <Typography variant="body2">Academy</Typography>
                </Stack>
                {value.includes('ACADEMY') && (
                  <Stack p={3}>
                    <OspSelectAutocomplete
                      name="courses"
                      control={control}
                      options={optionCourse}
                      defaultValue={defaultCourses || []}
                      multiple
                      // required={category === 'course'}
                      label="Courses"
                      handleTextFieldChange={handleTextFieldChangeCourse}
                      size="small"
                    />
                  </Stack>
                )}
              </Box>

              {/* SCHOOL */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.5,
                  width: '100%',
                  cursor: 'pointer',
                  // backgroundColor: value.includes('SCHOOL') ? '#F4F6F8' : '#fff',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleSelect('SCHOOL')}
                >
                  <Checkbox
                    checked={value.includes('SCHOOL')}
                    onChange={() => handleSelect('SCHOOL')}
                    color="success"
                  />
                  <Typography variant="body2">School</Typography>
                </Stack>
                {value.includes('SCHOOL') && (
                  <Stack p={3}>
                    <OspSelectAutocomplete
                      name="labmodels"
                      control={control}
                      options={optionLabModel}
                      defaultValue={defaultLabModel || []}
                      multiple
                      // required
                      label="Lab Models"
                      handleTextFieldChange={handleTextFieldChangeLabModel}
                      size="small"
                    />
                  </Stack>
                )}
              </Box>

              {/* STEM CENTER */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.5,
                  width: '100%',
                  cursor: 'pointer',
                  // backgroundColor: value.includes('STEM_CENTER') ? '#F4F6F8' : '#fff',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleSelect('STEM_CENTER')}
                >
                  <Checkbox
                    color="success"
                    checked={value.includes('STEM_CENTER')}
                    onChange={() => handleSelect('STEM_CENTER')}
                  />
                  <Typography variant="body2">Stem Centre</Typography>
                </Stack>
                {value.includes('STEM_CENTER') && (
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="start"
                    spacing={1}
                    pl={4}
                    pt={1}
                  >
                    {stemCenterOptions.map((i) => (
                      <Box
                        key={i.value}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          border: '0.35px solid #DFE3E8',
                          p: '4px',
                          borderRadius: '8px',
                        }}
                      >
                        <Checkbox
                          checked={selectedStemCenter?.includes(i.value)}
                          onChange={() => handleToggle(i.value)}
                          size="small"
                          sx={{ p: 0.5 }}
                        />
                        <Typography variant="body2" sx={{ pr: 1, mt: 0.3 }}>
                          {i.label}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </Box>
              {/* MEMBER_PANEL */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.5,
                  width: '100%',
                  cursor: 'pointer',
                  // backgroundColor: value.includes('SCHOOL') ? '#F4F6F8' : '#fff',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleSelect('MEMBER_PANEL')}
                >
                  <Checkbox
                    checked={value.includes('MEMBER_PANEL')}
                    onChange={() => handleSelect('MEMBER_PANEL')}
                    color="success"
                  />
                  <Typography variant="body2">Member Panel</Typography>
                </Stack>
                {value.includes('MEMBER_PANEL') && (
                  <Stack p={3}>
                    <OspSelectAutocomplete
                      name="member_roles"
                      label="Member roles"
                      handleTextFieldChange={handleTextFieldChangeMemberRole}
                      options={optionMemberRole}
                      multiple
                    />
                  </Stack>
                )}
              </Box>
              {/* PARTNER_PANEL */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 0.5,
                  width: '100%',
                  cursor: 'pointer',
                  // backgroundColor: value.includes('SCHOOL') ? '#F4F6F8' : '#fff',
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  onClick={() => handleSelect('PARTNER_PANEL')}
                >
                  <Checkbox
                    checked={value.includes('PARTNER_PANEL')}
                    onChange={() => handleSelect('PARTNER_PANEL')}
                    color="success"
                  />
                  <Typography variant="body2">Partner Panel</Typography>
                </Stack>
              </Box>
            </Stack>
          );
        }}
      />

      <Grid container justifyContent="flex-end" spacing={2} sx={{ mt: 2 }}>
        <Grid item>
          <Button
            variant="outlined"
            size="small"
            sx={{
              color: 'black',
              backgroundColor: '#F1F1F1',
              border: 'unset',
              width: '77px',
              '&:hover': { backgroundColor: '#e0e0e0' },
            }}
            onClick={handlePrevTab}
          >
            Back
          </Button>
          <LoadingButton
            type="submit"
            variant="contained"
            size="small"
            loading={isSubmitting || loading}
            sx={{
              ml: 2,
              color: 'white',
              width: '77px',
              backgroundColor: '#FDA92D',
              '&:hover': { backgroundColor: '#e6951e' },
            }}
            disabled={filePreview?.length <= 0 && !urlLink}
            autoFocus
          >
            {isUpdate?._id ? 'Update' : 'Create'}
          </LoadingButton>
        </Grid>
      </Grid>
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
        <DialogTitle id="responsive-dialog-title" sx={{ pb: 0 }}>
          {isUpdate?._id ? 'Update Resource' : 'New Resource'}
        </DialogTitle>
        <DialogContent
          sx={{
            minWidth: '600px',
            minHeight: '200px',
            display: 'flex',
            justifyContent: 'space-between',
            flexDirection: 'column',
            pb: 3,
          }}
        >
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => {
              setTabValue(newValue);
              // table.setPage(0);
            }}
            sx={{ borderBottom: '2px solid #919EAB14' }}
          >
            {sortOptions?.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} iconPosition="end" />
            ))}
          </Tabs>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {/* {renderForm} */}
            {tabValue === 'basic_details' && renderForm}
            {tabValue === 'publish' && platformDetails}

            {/* <Stack direction="column">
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
                    disabled={filePreview?.length <= 0 && !urlLink}
                    autoFocus
                  >
                    {isUpdate?._id ? 'Update' : 'Create'}
                  </LoadingButton>
                  <Button size="medium" onClick={handleClose}>
                    Cancel
                  </Button>
                </Stack>
              </DialogActions>
            </Stack> */}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
