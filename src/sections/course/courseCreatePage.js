/* eslint-disable no-constant-condition */
/* eslint-disable no-nested-ternary */
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { Controller, useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
// @mui
import {
  Tab,
  Box,
  Card,
  Grid,
  Chip,
  Tabs,
  Stack,
  Button,
  // Switch,
  Divider,
  MenuItem,
  // FormControlLabel,
  Container,
  TextField,
  Typography,
  InputAdornment,
  Checkbox,
  Autocomplete,
  Alert,
} from '@mui/material';

// import { useGetRoles } from 'src/hooks/useHandleSessions';

// components

import { useParams, useNavigate } from 'react-router';

import { paths } from 'src/routes/routes/paths';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { getAllLabModel } from 'src/server/api/labModel';
import {
  createCourse,
  getCourseDetails,
  updateCourseDetails,
  getAllCourseGradeList,
  getAllCourseCategoryList,
} from 'src/server/api/courses';

import OspImageUploader from 'src/components/image-upload-new';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import RHFAutocompleteNew from 'src/components/hook-form/rhf-autocomplete';
import FormProvider, {
  RHFEditor,
  RHFSelect,
  RHFSwitch,
  RHFTextField,
  // RHFRadioGroup,
  OspSelectAutocomplete,
} from 'src/components/hook-form';
import { getAllOtherProducts } from 'src/server/api/otherProduct';

NewCourseCRUDPage.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenSchoolId: PropTypes.func,
};

export default function NewCourseCRUDPage({ open, setOpen, setOpenSchoolId }) {
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { allOtherProducts, categoryList, gradeList, labModelList, courseDetails } = useSelector(
    (state) => ({
      labModelList: state.labModel.labModel,
      categoryList: state.Course.courseCategory,
      gradeList: state.Course.courseGrade,
      courseDetails: state?.Course?.courseDetails,
      allOtherProducts: state.otherProducts.allOtherProducts,
    })
  );
  const params = useParams();
  const navigate = useNavigate();

  const [selectedOtherProduct, setSelectedOtherProduct] = useState('hi');
  const [otherProductSearchText, setOtherProductSearchText] = useState('');

  // const isUpdateData = !!courseDetails?._id;

  // const handleClose = () => {
  //   setOpen(false);
  //   setOpenSchoolId({});
  // };
  const dispatch = useDispatch();

  console.log(selectedOtherProduct);

  // const defaultClass = useMemo(
  //   () => ({
  //     label: isUpdate?.class?.title,
  //     value: isUpdate?.class?._id,
  //   }),
  //   [isUpdate]
  // );
  // const defaultLabModel = useMemo(
  //   () => ({
  //     label: courseDetails?.lab_model?.title,
  //     value: courseDetails?.lab_model?._id,
  //   }),
  //   [courseDetails]
  // );
  const [tabValue, setTabValue] = useState('basic_details');

  const [courseImagePreview, setCourseImagePreview] = useState([]);
  // const [schoolSearchText, setSchoolSearchText] = useState('');
  // const [searchValueLabModel, setSearchValueLabModel] = useState('');
  // const [selectedClass, setSelectedClass] = useState(defaultClass || {});
  // const [selectedLabModel, setSelectedLabModel] = useState(defaultLabModel || {});
  const [newTopic, setNewTopic] = useState('');
  const [newProject, setNewProject] = useState('');
  const [selectedStemCenter, setSelectedStemCenter] = useState([]);

  const [searchCategory, setSearchCategory] = useState('');

  const [searchGrade, setSearchGrade] = useState('');

  const [searchLabModel, setSearchLabModel] = useState('');
  const { loading } = useSelector((state) => ({
    loading: state.Course.loading,
    error: state.country.error,
    stateList: state.address.state,
  }));

  useEffect(() => {
    if (params?.id) {
      const credentials = {
        courseId: params?.id,
      };
      dispatch(getCourseDetails(credentials));
    }
  }, [dispatch, params?.id]);

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string().nullable(),
    description: Yup.string().nullable(),
    base_price: Yup.number().nullable(),
    price: Yup.number().nullable(),
    offer_price: Yup.number().nullable(),

    // Flags
    is_exclusive: Yup.bool(),
    is_kit_required: Yup.bool(),

    // Course details
    duration: Yup.string().nullable(),
    course_type: Yup.string().nullable(),
    highlights: Yup.string().nullable(),
    learning_outcomes: Yup.string().nullable(),
    video_language: Yup.string().nullable(),
    class: Yup.string().nullable(),

    // Arrays and objects
    categories: Yup.array()
      .of(
        Yup.object().shape({
          label: Yup.string().nullable(),
          value: Yup.string().nullable(),
        })
      )
      .nullable(),
    platform: Yup.array().of(Yup.string()).nullable(),
    grades: Yup.array()
      .of(
        Yup.object().shape({
          label: Yup.string().nullable(),
          value: Yup.string().nullable(),
        })
      )
      .nullable(),
    lab_models: Yup.array()
      .of(
        Yup.object().shape({
          label: Yup.string().nullable(),
          value: Yup.string().nullable(),
        })
      )
      .nullable(),

    keywords: Yup.array().of(Yup.string()).nullable(),
    topic_covered: Yup.array().of(Yup.string()).nullable(),
    projects: Yup.array().of(Yup.string()).nullable(),

    // Conditional field
    // other_product: Yup.string().when('is_kit_required', {
    //   is: true,
    //   then: (schema) => schema.required('Other Product is required when kit is required'),
    //   otherwise: (schema) => schema.notRequired(),
    // }),
  });

  const defaultCategory = useMemo(
    () =>
      courseDetails?.categories?.map((item) => ({
        label: item?.title || '',
        value: item?._id || '',
      })) || [],
    [courseDetails]
  );

  const defaultLabModels = useMemo(
    () =>
      courseDetails?.lab_models?.map((item) => ({
        label: item?.title || '',
        value: item?._id || '',
      })) || [],
    [courseDetails]
  );

  const defaultGrade = useMemo(
    () =>
      courseDetails?.grades?.map((item) => ({
        label: item?.title || '',
        value: item?._id || '',
      })) || [],
    [courseDetails]
  );

  const defaultValues = useMemo(() => {
    if (courseDetails?._id) {
      return {
        title: courseDetails?.title || '',
        description: courseDetails?.description || '',
        class: courseDetails?.class?._id || '',
        base_price: courseDetails?.base_price ?? null,
        price: courseDetails?.price ?? null,
        offer_price: courseDetails?.offer_price ?? null,
        highlights: courseDetails?.highlights || '',
        video_language: courseDetails?.video_language || '',
        learning_outcomes: courseDetails?.learning_outcomes || '',
        is_paid_course: courseDetails?.course_type === 'PAID' ? true : false || '',
        duration: courseDetails?.duration || '',
        is_kit_required: courseDetails?.is_kit_required ?? false,
        is_exclusive: courseDetails?.is_exclusive ?? false,
        // is_academy_course: courseDetails?.is_academy_course ?? false,
        categories: defaultCategory || [],
        grades: defaultGrade || [],
        keywords: courseDetails?.keywords,
        topics_covered: courseDetails?.topics_covered || [],
        projects: courseDetails?.projects,
        platform: courseDetails?.platform?.map((i) => i),
        lab_models: defaultLabModels,
        center_category: courseDetails?.center_category,
        course_type:
          courseDetails?.course_type === 'PAID'
            ? true
            : courseDetails?.course_type === 'FREE'
              ? false
              : null,
      };
    }

    // Ensure an object is always returned
    return {
      title: '',
      description: '',
      class: '',
      base_price: null,
      price: null,
      offer_price: null,
      highlights: '',
      video_language: '',
      learning_outcomes: '',
      course_type: false,
      duration: '',
      is_kit_required: false,
      is_exclusive: false,
      // is_academy_course: false,
      is_paid_course: true,
      categories: [],
      keywords: [],
      topics_covered: [],
      projects: [],
      platform: [],
      lab_models: [],
      center_category: [],
    };
  }, [courseDetails, defaultCategory, defaultGrade, defaultLabModels]);

  console.log('defaultValues =>>>>>>>>>>>', defaultValues);

  useEffect(() => {
    if (courseDetails?._id) {
      setCourseImagePreview(courseDetails?.images);
    } else {
      /* empty */
    }
  }, [dispatch, courseDetails]);

  console.log(courseDetails);

  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isSubmitting, errors },
  } = methods;

  console.log('errors =>', errors);

  const isKitRequired = watch('is_kit_required');

  useEffect(() => {
    setSelectedStemCenter(courseDetails?.center_category);
  }, [courseDetails?.center_category]);

  const topicsCovered = watch('topics_covered') || [];
  const projects = watch('projects') || [];

  const handleAddTopic = () => {
    if (newTopic.trim()) {
      setValue('topics_covered', [...topicsCovered, newTopic.trim()]);
      setNewTopic('');
    }
  };

  const handleRemoveTopic = (index) => {
    setValue(
      'topics_covered',
      topicsCovered.filter((_, i) => i !== index)
    );
  };

  // Project handlers
  const handleAddProject = () => {
    if (newProject.trim()) {
      setValue('projects', [...projects, newProject.trim()]);
      setNewProject('');
    }
  };

  const handleRemoveProject = (index) => {
    setValue(
      'projects',
      projects.filter((_, i) => i !== index)
    );
  };

  // const handleClear = () => {
  //   reset(defaultValues);
  // };
  // const { control } = useFormContext();
  // const isKitRequired = useWatch({ control, name: "is_kit_required" });
  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  useEffect(() => {
    if (courseDetails?._id && courseDetails?.is_kit_required) {
      setSelectedOtherProduct({
        label: courseDetails?.other_product?.title,
        value: courseDetails?.other_product?._id,
      });
    } else {
      setSelectedOtherProduct();
    }
  }, [courseDetails]);

  console.log(selectedOtherProduct);

  // useEffect(() => {
  //   // setSelectedClass({
  //   //   label: isUpdate?.class?.title,
  //   //   value: isUpdate?.class?._id,
  //   // });
  //   setSelectedLabModel({
  //     label: courseDetails?.lab_model?.title,
  //     value: courseDetails?.lab_model?._id,
  //   });
  // }, [courseDetails]);

  // const updateProductWhenImageChange = (newImageId, type, newImageObj) => {
  //   if (type === 'remove') {
  //     const newImage = courseImagePreview?.filter((i) => i?.public_id !== newImageId);
  //     if (newImageId) {
  //       const credential = {
  //         state: {
  //           ...courseDetails,
  //           images: newImage,
  //         },
  //         CourseId: courseDetails?._id,
  //         dispatch,
  //       };
  //       dispatch(updateCourseDetails(credential));
  //     }
  //   }
  //   // if (type === "add") {
  //   //   const newImage = [...imagesPreview, newImageObj]
  //   //   if (newImageId && newImage) {
  //   //     dispatch(
  //   //       updateCountryDetails({ ...productDetails, images: newImage }, params.id)
  //   //     )
  //   //   }
  //   // }
  // };

  const onSubmit = handleSubmit(async (data) => {
    console.log('form submit datas =>', data);

    const createCredentials = {
      state: {
        ...data,
        course_type: data?.course_type === 'true' ? 'PAID' : 'FREE',
        images: courseImagePreview,
        categories: data?.categories?.map((i) => i?.value),
        grades: data?.grades?.map((i) => i?.value),
        lab_models: data?.lab_models?.map((i) => i?.value) || null,
        center_category: selectedStemCenter,
        ...(isKitRequired && { other_product: selectedOtherProduct?.value || '' }),
      },
      dispatch,
      navigate,
    };

    const updateCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        categories: data?.categories?.map((i) => i?.value),
        grades: data?.grades?.map((i) => i?.value),
        lab_models: data?.lab_models?.map((i) => i?.value) || null,
        course_type: data?.course_type === 'true' ? 'PAID' : 'FREE',
        ...(isKitRequired && { other_product: selectedOtherProduct?.value || '' }),
        center_category: selectedStemCenter,
      },

      CourseId: courseDetails?._id,
      dispatch,
      navigate,
    };

    console.log(createCredentials);

    if (courseDetails?._id) {
      dispatch(updateCourseDetails(updateCredentials));
    } else {
      dispatch(createCourse(createCredentials));
    }
  });

  const handleNextTab = () => {
    if (tabValue === 'other_details') {
      setTabValue('publish');
    } else {
      setTabValue('other_details');
    }
  };

  const handlePrevTab = () => {
    if (tabValue === 'other_details') {
      setTabValue('basic_details');
    } else if ('publish') {
      setTabValue('other_details');
    } else {
      setTabValue('basic_details');
    }
  };
  // const optionClass = [
  //   ...(classList?.classes || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];

  // const handleAutocompleteChangeClass = (e, newValue) => {
  //   setSelectedClass(newValue || '');
  // };

  // const handleTextFieldChangeClass = (event) => {
  //   setSchoolSearchText(event.target.value);
  // };

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: schoolSearchText,
  //     limit: 10,
  //     labModel: '',
  //     dispatch,
  //   };
  //   dispatch(getAllClasses(credentials));
  // }, [dispatch, schoolSearchText]);

  // const optionLabModel = [
  //   ...(labModelList?.labModels || []).map((results) => ({
  //     label: results?.title,
  //     value: results?._id,
  //   })),
  // ];
  // const handleAutocompleteChange = (e, newValue) => {
  //   setSelectedLabModel(newValue || '');
  // };

  // const handleTextFieldChange = (event) => {
  //   setSearchValueLabModel(event.target.value);
  // };

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: searchValueLabModel,
  //     dispatch,
  //     limit: 10,
  //     school: '',
  //   };
  //   dispatch(getAllLabModel(credentials));
  // }, [dispatch, searchValueLabModel]);

  // const OPTIONS = [
  //   { label: 'Yes', value: true },
  //   { label: 'No', value: false },
  // ];

  // const COURSE_TYPE_OPTIONS = [
  //   { label: 'Paid', value: 'PAID' },
  //   { label: 'Free', value: 'FREE' },
  // ];

  // const KIT_OPTIONS = [
  //   { label: 'Required', value: true },
  //   { label: 'Not Required', value: false },
  // ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchCategory,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCourseCategoryList(credentials));
  }, [dispatch, searchCategory]);

  const handleTextFieldChangeCategory = (value) => {
    setSearchCategory(value);
  };
  const optionCategory = [
    ...(categoryList?.courseCategories || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchGrade,
      dispatch,
      limit: 10,
    };
    dispatch(getAllCourseGradeList(credentials));
  }, [dispatch, searchGrade]);

  const handleTextFieldChangeGrade = (value) => {
    setSearchGrade(value);
  };
  const optionGrade = [
    ...(gradeList?.grades || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchLabModel,
      dispatch,
      limit: 10,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

  const handleTextFieldChangeLabModel = (event) => {
    setSearchLabModel(event?.target?.value);
  };

  const optionLabModel = [
    ...(labModelList?.labModels || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      search: otherProductSearchText,
      limit: 10,
      dispatch,
      is_active: true,
    };
    dispatch(getAllOtherProducts(credentials));
  }, [dispatch, otherProductSearchText]);

  const optionOtherProducts = [
    { label: 'All', value: '' },
    ...(allOtherProducts.otherProducts || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleOtherProductsAutocompleteChange = (e, newValue) => {
    console.log(newValue);

    setSelectedOtherProduct(newValue || '');
    // setOtherProduct(newValue?.value || '');
  };

  const handleOtherProductsTextFieldChange = (event) => {
    setOtherProductSearchText(event.target.value);
  };

  console.log(watch('other_product'));

  const languageOptions = [
    {
      label: 'Select..',
      value: '',
    },
    {
      label: 'Malayalam',
      value: 'malayalam',
    },
    {
      label: 'English',
      value: 'english',
    },
    {
      label: 'Tamil',
      value: 'tamil',
    },
    {
      label: 'Hindi',
      value: 'hindi',
    },
    {
      label: 'Telugu',
      value: 'telugu',
    },
    {
      label: 'Kannada',
      value: 'kannada',
    },
  ];
  const sortOptions = [
    {
      label: 'Basic Details',
      value: 'basic_details',
    },
    {
      label: 'Other Details',
      value: 'other_details',
    },
    {
      label: 'Publishing',
      value: 'publish',
    },
  ];
  const renderBasicDetails = (
    <Stack spacing={3} sx={{ pt: 3 }}>
      {/* Title & Description */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <RHFTextField
            name="title"
            required
            size="medium"
            label="Title"
            placeholder="Enter Course Title"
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

      {/* Grades & Categories */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <OspSelectAutocomplete
            name="grades"
            handleTextFieldChange={handleTextFieldChangeGrade}
            label="Grades"
            options={optionGrade}
            multiple
          />
        </Grid>
        <Grid item xs={12}>
          <OspSelectAutocomplete
            name="categories"
            label="Category"
            handleTextFieldChange={handleTextFieldChangeCategory}
            options={optionCategory}
            multiple
          />
        </Grid>
      </Grid>

      {/* Switches: Is Academy Course, Is Exclusive Course, Is Paid Course */}
      <Grid container spacing={2} alignItems="center">
        {/* <Grid item xs={12} md={3.5}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography fontSize={12} fontWeight={600}>
              Is Academy Course?{' '}
            </Typography>
            <RHFSwitch name="is_academy_course" />
          </Stack>
        </Grid> */}

        {/* Lab Model Autocomplete - Show only when not Academy Course */}
        {/* {!watch('is_academy_course') && (
          <Grid item xs={12} md={8.5}>
            <Autocomplete
              id="lab-model-select"
              options={optionLabModel}
              autoHighlight
              value={selectedLabModel}
              getOptionLabel={(option) => option.label}
              onChange={handleAutocompleteChangeLabmodel}
              renderOption={(props, option) => (
                <Box component="li" sx={{ '& > img': { flexShrink: 0 } }} {...props}>
                  {option.label}
                </Box>
              )}
              // eslint-disable-next-line no-shadow
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Lab Model"
                  name="lab_model"
                  onChange={handleTextFieldChangeLabModel}
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password', // Disable autocomplete and autofill
                  }}
                />
              )}
            />
          </Grid>
        )} */}

        {/* Conditional Switches for Academy Course */}
        {/* {watch('is_academy_course') && (
          <>
            <Grid item xs={12} md={3.5}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Typography fontSize={12} fontWeight={600}>
                  Is Exclusive Course?{' '}
                </Typography>
                <RHFSwitch name="is_exclusive" />
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Typography fontSize={12} fontWeight={600}>
                  Is Paid Course?{' '}
                </Typography>
                <RHFSwitch name="is_paid_course" />
              </Stack>
            </Grid>
          </>
        )} */}
      </Grid>

      {/* Price Fields */}
      {!watch('is_paid_course') && watch('is_academy_course') && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <RHFTextField
              name="price"
              label="Price"
              type="number"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start" sx={{ color: '#212B36' }}>
                    ₹
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
        </Grid>
      )}

      {/* {watch('is_academy_course') && (
        <Grid container spacing={3}>
          {watch('is_paid_course') && (
            <>
              <Grid item xs={12} md={3}>
                <RHFTextField
                  name="base_price"
                  label="Base Price"
                  type="number"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: 'black' }}>
                        ₹
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <RHFTextField
                  name="price"
                  label="Price"
                  type="number"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: '#212B36' }}>
                        ₹
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <RHFTextField
                  name="offer_price"
                  label="Offer Price"
                  type="number"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start" sx={{ color: 'black' }}>
                        ₹
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </>
          )}
        </Grid>
      )} */}

      {/* Image Upload */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Typography variant="subtitle2" fontSize={12} fontWeight={600} gutterBottom>
            Images
          </Typography>
          <Divider sx={{ mb: 2, color: '#919EAB33', height: 2 }} />
          <OspImageUploader
            setImagesPreview={setCourseImagePreview}
            imagesPreview={courseImagePreview}
            folder="course"
          />
        </Grid>
      </Grid>

      {/* Back & Next Buttons */}
      <Divider sx={{ mt: 2, color: '#919EAB33', height: 3 }} />
      <Grid container justifyContent="flex-end" spacing={2} mt={1}>
        <Grid item>
          <Button
            variant="outlined"
            size="small"
            sx={{ color: 'black', backgroundColor: '#F1F1F1', width: '106px' }}
            onClick={handlePrevTab}
          >
            Back
          </Button>
          <Button
            variant="contained"
            size="small"
            sx={{ ml: 2, color: 'white', width: '106px', backgroundColor: '#FDA92D' }}
            onClick={handleNextTab}
          >
            Next
          </Button>
        </Grid>
      </Grid>
    </Stack>
  );

  const renderOtherDetails = (
    <Stack spacing={3} sx={{ pt: 3, pl: 2, mt: 2 }}>
      <Grid container spacing={3}>
        {/* Duration & Language Row */}
        <Grid container spacing={3} py={1}>
          <Grid item xs={12} md={6}>
            <RHFTextField
              name="duration"
              type="string"
              label="Duration"
              placeholder="Enter Course Duration"
              fullWidth
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <RHFSelect name="video_language" label="Video Language" fullWidth>
              {languageOptions?.map((type) => (
                <MenuItem key={type?.value} value={type?.value}>
                  {type?.label}
                </MenuItem>
              ))}
            </RHFSelect>
          </Grid>
        </Grid>

        {/* Keywords Section */}
        <Grid container spacing={3} py={1}>
          <Grid item xs={12}>
            <RHFAutocompleteNew
              name="keywords"
              label="Keywords"
              placeholder="+ Type and enter"
              multiple
              freeSolo
              size="medium"
              getOptionLabel={(option) => option}
              renderOption={(props, option) => (
                <li {...props} key={option}>
                  {option}
                </li>
              )}
              renderTags={(selected, getTagProps) =>
                selected.map((option, index) => (
                  <Chip
                    {...getTagProps({ index })}
                    key={option}
                    label={option}
                    size="medium"
                    sx={{ backgroundColor: 'rgba(145, 158, 171, 0.1215686275)', color: 'black' }}
                    variant="soft"
                  />
                ))
              }
            />
          </Grid>
        </Grid>

        {/* Highlights & Learning Outcomes */}
        <Grid container spacing={5} py={1}>
          <Grid item xs={12} md={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Highlights
            </Typography>
            <RHFEditor name="highlights" simple />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Learning Outcomes
            </Typography>
            <RHFEditor name="learning_outcomes" simple />
          </Grid>
        </Grid>

        {/* Projects & Topics Covered */}
        <Grid container spacing={3} py={1}>
          <Grid item xs={12} md={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Projects
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <TextField
                fullWidth
                value={newProject}
                onChange={(e) => setNewProject(e.target.value)}
                placeholder="Enter project"
                sx={{ '& .MuiOutlinedInput-root': { height: '42px' } }}
              />
              <Button
                variant="contained"
                onClick={handleAddProject}
                sx={{
                  height: '42px',
                  minWidth: '100px',
                  backgroundColor: '#FDA92D',
                  color: 'white',
                  '&:hover': { backgroundColor: '#e6951e' },
                }}
              >
                + Add
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 1 }}>
              {projects.map((project, index) => (
                <Chip
                  key={index}
                  label={project}
                  onDelete={() => handleRemoveProject(index)}
                  sx={{
                    backgroundColor: 'rgba(145, 158, 171, 0.12)',
                    color: 'black',
                    mt: 1,
                    mr: 1,
                  }}
                />
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Topics Covered
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <TextField
                fullWidth
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder="Enter topic"
                sx={{ '& .MuiOutlinedInput-root': { height: '42px' } }}
              />
              <Button
                variant="contained"
                onClick={handleAddTopic}
                sx={{
                  height: '42px',
                  minWidth: '100px',
                  backgroundColor: '#FDA92D',
                  color: 'white',
                  '&:hover': { backgroundColor: '#e6951e' },
                }}
              >
                + Add
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 1 }}>
              {topicsCovered.map((topic, index) => (
                <Chip
                  key={index}
                  label={topic}
                  onDelete={() => handleRemoveTopic(index)}
                  sx={{
                    backgroundColor: 'rgba(145, 158, 171, 0.12)',
                    color: 'black',
                    mt: 1,
                    mr: 1,
                  }}
                />
              ))}
            </Stack>
          </Grid>
        </Grid>

        {/* Course Kit Requirement */}
        <Grid container spacing={3} py={1}>
          <Grid item xs={12}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={2}
              sx={{
                border: '1px solid #DFE3E8',
                width: '50%',
                borderRadius: '8px',
                p: 1,
              }}
            >
              <Typography fontSize={12} fontWeight={600}>
                Is Course Kit Required?
              </Typography>
              <RHFSwitch name="is_kit_required" />
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              spacing={2}
              sx={{
                border: '1px solid #DFE3E8',
                width: '50%',
                borderRadius: '8px',
                p: 1,
              }}
            >
              <Typography fontSize={12} fontWeight={600}>
                Is Exclusive Course?{' '}
              </Typography>
              <RHFSwitch name="is_exclusive" />
            </Stack>
          </Grid>

          {isKitRequired && (
            //  =>>>> do not remove this code, it is for future use <<<<<<<<<=////////////////////////////

            // <Grid item xs={12}>
            //   <Stack direction="row" spacing={2} alignItems="center">
            //     <RHFTextField
            //       name="search_kit"
            //       type="text"
            //       label="Search Kit"
            //       placeholder="Search for a kit"
            //       fullWidth
            //       sx={{ height: '54px' }}
            //     />
            //     <Button
            //       variant="contained"
            //       sx={{
            //         height: '54px',
            //         minWidth: '100px',
            //         backgroundColor: '#FDA92D',
            //         color: 'white',
            //       }}
            //     >
            //       + Add
            //     </Button>
            //   </Stack>
            // </Grid>
            <Grid container spacing={3} py={1} pl={2.5}>
              <Grid item xs={12} md={6}>
                <Autocomplete
                  id="lab-model-select"
                  options={optionOtherProducts}
                  autoHighlight
                  value={selectedOtherProduct}
                  getOptionLabel={(option) => option.label}
                  onChange={handleOtherProductsAutocompleteChange}
                  renderOption={(props, option) => (
                    <Box component="li" sx={{ '& > img': { flexShrink: 0 } }} {...props}>
                      {option.label}
                    </Box>
                  )}
                  // eslint-disable-next-line no-shadow
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Other Products"
                      name="other_product"
                      required={isKitRequired}
                      onChange={handleOtherProductsTextFieldChange}
                      inputProps={{
                        ...params.inputProps,
                        autoComplete: 'new-password', // Disable autocomplete and autofill
                      }}
                    />
                  )}
                />
              </Grid>
              {/* <OspSelectAutocomplete
                name="other_product"
                label="Other Product"
                handleTextFieldChange={handleOtherProductsTextFieldChange}
                options={optionOtherProducts}
              /> */}
            </Grid>
          )}
        </Grid>

        {/* Divider & Action Buttons */}
        <Grid
          item
          xs={12}
          sx={{
            pl: '0 !important',
            pr: '0 !important',
            ml: -2,
            width: 'calc(100% + 20px)',
          }}
        >
          <Divider
            sx={{
              borderColor: '#919EAB33',
              borderWidth: 1,
              my: 2,
              ml: 2,
              width: '100%',
            }}
          />
          <Grid container justifyContent="flex-end" spacing={2} mt={1}>
            <Grid item>
              <Button
                variant="outlined"
                size="small"
                sx={{ color: 'black', backgroundColor: '#F1F1F1', width: '106px' }}
                onClick={handlePrevTab}
              >
                Back
              </Button>
              <Button
                variant="contained"
                size="small"
                sx={{ ml: 2, color: 'white', width: '106px', backgroundColor: '#FDA92D' }}
                onClick={handleNextTab}
              >
                Next
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Stack>
  );

  console.log(watch('course_type'));

  const isAcademy = (
    <Stack pl={4}>
      <Stack>
        <Box
          sx={{
            border: '1px solid #DFE3E8',
            borderRadius: '8px',
            // p: 1,
            py: 0.5,
            px: 1,
            display: 'inline-flex',
            gap: 1,
            backgroundColor: '#fff',
            width: '150px',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Stack direction="row" spacing={1}>
            <Controller
              name="course_type"
              control={control}
              defaultValue // 👈 default is "Paid"
              rules={{
                validate: (value) => typeof value === 'boolean' || 'Select Paid or Free',
              }}
              render={({ field }) => {
                const { value = null, onChange } = field;

                return (
                  <Stack direction="row" spacing={1}>
                    <Button
                      onClick={() => onChange(true)}
                      variant={value === true ? 'contained' : 'outlined'}
                      color={value === true ? 'warning' : 'inherit'}
                      sx={{
                        borderRadius: '8px',
                        textTransform: 'capitalize',
                        fontWeight: 500,
                        border: 'none',
                        transition: '0.2s',
                        '&:hover': {
                          border: 'none',
                        },
                        ...(value === true && {
                          color: '#fff',
                          borderColor: '#FFA726',
                          backgroundColor: '#FFA726',
                        }),
                      }}
                    >
                      Paid
                    </Button>

                    <Button
                      onClick={() => onChange(false)}
                      variant={value === false ? 'contained' : 'outlined'}
                      color={value === false ? 'warning' : 'inherit'}
                      sx={{
                        borderRadius: '8px',
                        textTransform: 'capitalize',
                        fontWeight: 500,
                        border: 'none',
                        transition: '0.2s',
                        '&:hover': {
                          border: 'none',
                        },
                        ...(value === false && {
                          color: '#fff',
                          borderColor: '#FFA726',
                          backgroundColor: '#FFA726',
                        }),
                      }}
                    >
                      Free
                    </Button>
                  </Stack>
                );
              }}
            />
          </Stack>
        </Box>
      </Stack>
      <Grid container spacing={3} pt={3} width="100%">
        {watch('course_type') && (
          <>
            <Grid item xs={12} md={4}>
              <RHFTextField
                name="base_price"
                label="Base Price"
                type="number"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ color: 'black' }}>
                      ₹
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <RHFTextField
                name="price"
                label="Price"
                type="number"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ color: '#212B36' }}>
                      ₹
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <RHFTextField
                name="offer_price"
                label="Offer Price"
                type="number"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ color: 'black' }}>
                      ₹
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </>
        )}
      </Grid>
    </Stack>
  );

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

  console.log(selectedStemCenter);

  const handleToggle = (value) => {
    setSelectedStemCenter((prev = []) =>
      prev?.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  console.log(watch('platform'));

  const platformDetails = (
    <Stack spacing={3} sx={{ pt: 3, pl: 2, mt: 2 }}>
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
            <Stack spacing={2}>
              {/* ACADEMY */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 1.2,
                  width: '50%',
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
                {value.includes('ACADEMY') && isAcademy}
              </Box>

              {/* SCHOOL */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 1.2,
                  width: '50%',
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
                      name="lab_models"
                      label="Lab Models"
                      handleTextFieldChange={handleTextFieldChangeLabModel}
                      options={optionLabModel}
                      multiple
                    />
                  </Stack>
                )}
              </Box>

              {/* STEM CENTER */}
              <Box
                sx={{
                  border: '1px solid #DFE3E8',
                  borderRadius: '8px',
                  p: 1.2,
                  width: '50%',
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
                          p: '6px',
                          borderRadius: '8px',
                        }}
                      >
                        <Checkbox
                          checked={selectedStemCenter?.includes(i.value)}
                          onChange={() => handleToggle(i.value)}
                          size="small"
                          sx={{ p: 0.5 }}
                        />
                        <Typography variant="body2" pr={1} mt={0.3}>
                          {i.label}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </Box>
            </Stack>
          );
        }}
      />
      {isKitRequired && !selectedOtherProduct?.value && (
        <Stack>
          <Alert severity="error" sx={{ bgcolor: '#FFAB00', borderRadius: '8px' }}>
            <Typography variant="body2" color="black">
              When Kit is required, selecting an Other Product is mandatory.
            </Typography>
          </Alert>
        </Stack>
      )}

      <Grid container justifyContent="flex-end" spacing={2} sx={{ pr: 2 }}>
        <Grid item>
          <Button
            variant="outlined"
            size="small"
            sx={{
              color: 'black',
              backgroundColor: '#F1F1F1',
              width: '106px',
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
              width: '106px',
              backgroundColor: '#FDA92D',
              '&:hover': { backgroundColor: '#e6951e' },
            }}
          >
            {courseDetails?._id ? 'Update' : 'Create'}
          </LoadingButton>
        </Grid>
      </Grid>
    </Stack>
  );
  return (
    <Box>
      {/* <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      > */}
      <MetaHelmet title="Course CRUD" />
      <Container maxWidth="xl">
        <CustomBreadcrumbs
          heading={courseDetails?._id ? 'Course Update' : 'Create Course'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Course', href: paths?.dashboard?.course },
            { name: courseDetails?._id ? 'Course Update' : 'Create Course' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />
        {/* <DialogTitle id="responsive-dialog-title"> */}
        {/* {isUpdate?._id ? 'Update Course' : 'Create Course'} */}
        {/* </DialogTitle> */}
        {/* <DialogContent sx={{ minWidth: '450px' }}> */}
        <Card
          sx={{
            px: 4,
            pb: 4,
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
            {tabValue === 'basic_details' && renderBasicDetails}
            {tabValue === 'other_details' && renderOtherDetails}
            {tabValue === 'publish' && platformDetails}
          </FormProvider>
        </Card>
        {/* </DialogContent> */}
        {/* </Dialog> */}
      </Container>
    </Box>
  );
}
