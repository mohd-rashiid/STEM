import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
// @mui
import { Card, Grid, Chip, Stack, MenuItem, Container, Typography } from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

// components

import { useParams, useNavigate } from 'react-router';

import { paths } from 'src/routes/routes/paths';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  createCourse,
  getCourseDetails,
  updateCourseDetails,
  getAllCourseGradeList,
  getAllCourseCategoryList,
} from 'src/server/api/courses';

import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';
import RHFAutocompleteNew from 'src/components/hook-form/rhf-autocomplete';
import FormProvider, {
  RHFEditor,
  RHFSelect,
  RHFTextField,
  RHFRadioGroup,
  OspSelectAutocomplete,
} from 'src/components/hook-form';

NewCourseCRUDPage.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenSchoolId: PropTypes.func,
};

export default function NewCourseCRUDPage({ open, setOpen, setOpenSchoolId }) {
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  const { categoryList, gradeList, courseDetails } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
    categoryList: state.Course.courseCategory,
    gradeList: state.Course.courseGrade,
    courseDetails: state?.Course?.courseDetails,
  }));
  const params = useParams();
  const navigate = useNavigate();

  console.log(courseDetails);

  const isUpdateData = !!courseDetails?._id;

  console.log(role);
  // const handleClose = () => {
  //   setOpen(false);
  //   setOpenSchoolId({});
  // };
  const dispatch = useDispatch();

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

  const [courseImagePreview, setCourseImagePreview] = useState([]);
  // const [schoolSearchText, setSchoolSearchText] = useState('');
  // const [searchValueLabModel, setSearchValueLabModel] = useState('');
  // const [selectedClass, setSelectedClass] = useState(defaultClass || {});
  // const [selectedLabModel, setSelectedLabModel] = useState(defaultLabModel || {});

  const [searchCategory, setSearchCategory] = useState('');

  const [searchGrade, setSearchGrade] = useState('');

  const { loading } = useSelector((state) => ({
    loading: state.Course.loading,
    error: state.country.error,
    stateList: state.address.state,
  }));

  useEffect(() => {
    if (params?.id) {
      const credentials = {
        CourseId: params?.id,
      };
      dispatch(getCourseDetails(credentials));
    }
  }, [dispatch, params?.id]);

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string(),
    description: Yup.string(),
    base_price: Yup.number().nullable(),
    price: Yup.number().nullable(),
    offer_price: Yup.number().nullable(),
    is_academy_course: Yup.bool(),
    is_exclusive: Yup.bool(),
    is_kit_required: Yup.bool(),
    duration: Yup.string(),
    course_type: Yup.string(),
    highlights: Yup.string(), // Fixed to match defaultValues
    learning_outcomes: Yup.string(),
    video_language: Yup.string(),
    class: Yup.string(), // Added to match defaultValues
    categories: Yup.array().of(
      Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      })
    ),
    grades: Yup.array().of(
      Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      })
    ),
    keywords: Yup.array().of(Yup.string()),
    topic_covered: Yup.array().of(Yup.string()),
    projects: Yup.array().of(Yup.string()),
  });

  const defaultCategory = useMemo(
    () =>
      courseDetails?.categories?.map((item) => ({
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
        course_type: courseDetails?.course_type || '',
        duration: courseDetails?.duration || '',
        is_kit_required: courseDetails?.is_kit_required ?? false,
        is_exclusive: courseDetails?.is_exclusive ?? false,
        is_academy_course: courseDetails?.is_academy_course ?? false,
        categories: defaultCategory || [],
        grades: defaultGrade || [],
        keywords: courseDetails?.keywords,
        topics_covered: courseDetails?.topics_covered || [],
        projects: courseDetails?.projects,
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
      course_type: '',
      duration: '',
      is_kit_required: false,
      is_exclusive: false,
      is_academy_course: false,
      categories: [],
      keywords: [],
      topics_covered: [],
      projects: [],
    };
  }, [courseDetails, defaultCategory, defaultGrade]);

  useEffect(() => {
    if (courseDetails?._id) {
      setCourseImagePreview(courseDetails?.images);
    } else {
      /* empty */
    }
  }, [dispatch, courseDetails]);

  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  console.log('errors =>', errors);

  // const handleClear = () => {
  //   reset(defaultValues);
  // };

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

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

  const updateProductWhenImageChange = (newImageId, type, newImageObj) => {
    if (type === 'remove') {
      const newImage = courseImagePreview?.filter((i) => i?.public_id !== newImageId);
      if (newImageId) {
        const credential = {
          state: {
            ...courseDetails,
            images: newImage,
          },
          CourseId: courseDetails?._id,
          dispatch,
        };
        dispatch(updateCourseDetails(credential));
      }
    }
    // if (type === "add") {
    //   const newImage = [...imagesPreview, newImageObj]
    //   if (newImageId && newImage) {
    //     dispatch(
    //       updateCountryDetails({ ...productDetails, images: newImage }, params.id)
    //     )
    //   }
    // }
  };

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);

    const createCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        categories: data?.categories?.map((i) => i?.value),
        grades: data?.grades?.map((i) => i?.value),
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
      },
      CourseId: courseDetails?._id,
      dispatch,
      navigate,
    };

    if (courseDetails?._id) {
      dispatch(updateCourseDetails(updateCredentials));
    } else {
      dispatch(createCourse(createCredentials));
    }
  });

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

  const OPTIONS = [
    { label: 'Yes', value: true },
    { label: 'No', value: false },
  ];

  const COURSE_TYPE_OPTIONS = [
    { label: 'Paid', value: 'PAID' },
    { label: 'Free', value: 'FREE' },
  ];

  const KIT_OPTIONS = [
    { label: 'Required', value: true },
    { label: 'Not Required', value: false },
  ];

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

  const renderCourseForm = (
    <Card
      sx={{
        p: 2,
        px: 4,
      }}
    >
      <Stack spacing={3} sx={{ p: 1, px: 0 }}>
        <Grid container spacing={6}>
          <Grid item md={6} lg={6}>
            <RHFTextField name="title" required label="Title" type="text" placeholder="Title" />
          </Grid>
          <Grid item md={6} lg={6}>
            <RHFTextField
              name="description"
              type="text"
              placeholder="Description"
              label="Description"
              multiline
              rows={4}
            />
          </Grid>
        </Grid>
        <Grid container spacing={6} py={1}>
          <Grid item md={6} lg={6}>
            <FileUploadCustom
              uploadUrl="stemxpert"
              setImagesPreview={setCourseImagePreview}
              imagesPreview={courseImagePreview}
              title="Upload Image"
              isMultiple
              // type="course"
              // theme="course"
              // isLogo={true}
              imageSize={4}
              onChangeUpdate={updateProductWhenImageChange}
              isUpdate={isUpdateData}
            />
          </Grid>
          <Grid item md={6} lg={6}>
            <Stack>
              <Typography fontSize={12} fontWeight={600}>
                Is Academy Course?
              </Typography>

              <RHFRadioGroup
                row
                spacing={4}
                id="partner-type-id"
                name="is_academy_course"
                options={OPTIONS}
              />
            </Stack>
          </Grid>
        </Grid>

        <Grid container spacing={6} py={1}>
          <Grid item md={6} lg={6}>
            <Stack>
              <Typography fontSize={12} fontWeight={600}>
                Course Type
              </Typography>

              <RHFRadioGroup
                row
                spacing={4}
                id="partner-type-id"
                name="course_type"
                options={COURSE_TYPE_OPTIONS}
              />
            </Stack>
          </Grid>
          <Grid item md={6} lg={6} className="multiple-select-chip">
            <OspSelectAutocomplete
              name="categories"
              label="Category"
              options={optionCategory}
              handleTextFieldChange={handleTextFieldChangeCategory}
              size="medium"
              multiple
            />
          </Grid>
        </Grid>

        <Grid container spacing={6} py={1}>
          <Grid item md={6} lg={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Highlights
            </Typography>
            <RHFEditor name="highlight" simple />
          </Grid>
          <Grid item md={6} lg={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Learning Outcomes
            </Typography>
            <RHFEditor name="learning_outcomes" simple />
          </Grid>
        </Grid>

        <Grid container spacing={6} py={1}>
          <Grid item md={6} lg={6} mt={3}>
            <RHFTextField
              name="duration"
              type="string"
              label="Duration"
              placeholder="Enter Course Duration"
            />
          </Grid>
          <Grid item md={6} lg={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Topic Covered
            </Typography>
            <RHFAutocompleteNew
              name="topics_covered"
              // label="Search Keywords"
              placeholder="+ Type and enter"
              multiple
              freeSolo
              // multiline
              // rows={4}
              size="medium"
              // options={_tags.map((option) => option)}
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
                    size="small"
                    // color="info"
                    sx={{
                      backgroundColor: 'rgba(145, 158, 171, 0.1215686275)',
                      color: 'black',
                    }}
                    variant="soft"
                  />
                ))
              }
            />
          </Grid>
        </Grid>
        <Grid container spacing={6} py={1}>
          <Grid item md={6} lg={6}>
            <Typography fontSize={12} fontWeight={600} pb={1}>
              Projects
            </Typography>
            <RHFAutocompleteNew
              name="projects"
              // label="Search Keywords"
              placeholder="+ Type and enter"
              multiple
              freeSolo
              // multiline
              // rows={4}
              size="medium"
              // options={_tags.map((option) => option)}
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
                    size="small"
                    // color="info"
                    sx={{
                      backgroundColor: 'rgba(145, 158, 171, 0.1215686275)',
                      color: 'black',
                    }}
                    variant="soft"
                  />
                ))
              }
            />
          </Grid>
          <Grid item md={6} lg={6} className="multiple-select-chip" mt={3}>
            <OspSelectAutocomplete
              name="grades"
              label="Grades"
              options={optionGrade}
              handleTextFieldChange={handleTextFieldChangeGrade}
              size="medium"
              multiple
            />
          </Grid>
        </Grid>

        <Grid container spacing={6} py={1}>
          <Grid item md={6} lg={6}>
            <RHFSelect name="video_language" label="Video Language">
              {languageOptions?.map((type) => (
                <MenuItem key={type?.value} value={type?.value}>
                  {type?.label}
                </MenuItem>
              ))}
            </RHFSelect>
          </Grid>

          <Grid item md={6} lg={6}>
            <Stack>
              <Typography fontSize={12} fontWeight={600}>
                Kit Requirement
              </Typography>
              <RHFRadioGroup
                row
                spacing={4}
                id="partner-type-id"
                name="is_kit_required"
                options={KIT_OPTIONS}
              />
            </Stack>
          </Grid>
        </Grid>
        <Grid container spacing={6} py={1}>
          {/* <Grid item md={6} lg={6}>
            <OspSelectAutocomplete
              name="kits"
              label="Kits"
              options={optionGrade}
              handleTextFieldChange={handleTextFieldChangeGrade}
              size="medium"
              multiple
            />
          </Grid> */}
          <Grid item md={6} lg={6}>
            <Stack direction="row" spacing={2}>
              <RHFTextField
                name="base_price"
                type="Number"
                label="Base Price"
                InputLabelProps={{ shrink: true }}
              />

              <RHFTextField
                name="price"
                label="Price"
                type="Number"
                InputLabelProps={{ shrink: true }}
              />
              <RHFTextField
                name="offer_price"
                label="Offer Price"
                type="Number"
                InputLabelProps={{ shrink: true }}
              />
            </Stack>
          </Grid>
          <Grid item md={6} lg={6}>
            <Stack>
              <Typography fontSize={12} fontWeight={600}>
                Is Exclusive
              </Typography>

              <RHFRadioGroup
                row
                spacing={4}
                id="partner-type-id"
                name="is_exclusive"
                options={OPTIONS}
              />
            </Stack>
          </Grid>
        </Grid>
        <Grid container spacing={6} py={1}>
          <Grid item md={12} lg={12}>
            <Typography fontSize={12} fontWeight={600}>
              Keywords
            </Typography>
            <RHFAutocompleteNew
              name="keywords"
              // label="Search Keywords"
              placeholder="+ Type and enter"
              multiple
              freeSolo
              // multiline
              // rows={4}
              size="medium"
              // options={_tags.map((option) => option)}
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
                    sx={{
                      backgroundColor: 'rgba(145, 158, 171, 0.1215686275)',
                      color: 'black',
                    }}
                    // color="info"
                    variant="soft"
                  />
                ))
              }
            />
          </Grid>
        </Grid>

        {/* <Stack lg={3}>
        <Autocomplete
          id="class-select-demo"
          options={optionClass}
          autoHighlight
          size="small"
          className="small-select"
          getOptionLabel={(option) => option.label}
          onChange={handleAutocompleteChangeClass}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option?.label}
            </Box>
          )}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          defaultValue={
            selectedClass?.value
              ? selectedClass
              : {
                  label: 'select class...',
                  value: '',
                }
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Class"
              name="class"
              required
              onChange={handleTextFieldChangeClass}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password',
              }}
            />
          )}
        />
      </Stack> */}
        {/* <Stack lg={3}>
          <Autocomplete
            id="support-material-select-demo"
            options={optionLabModel}
            autoHighlight
            size="small"
            className="small-select"
            getOptionLabel={(option) => option.label}
            onChange={handleAutocompleteChange}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option?.label}
              </Box>
            )}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            defaultValue={
              selectedLabModel?.value
                ? selectedLabModel
                : {
                    label: 'select lab...',
                    value: '',
                  }
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label="Lab Model"
                name="lab_model"
                // required
                onChange={handleTextFieldChange}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password',
                }}
              />
            )}
          />
        </Stack> */}
        {/* <Stack direction={{ xs: 'row' }} spacing={2} sx={{ width: 1, mt: 2, mb: 2 }}></Stack> */}

        <Stack
          sx={{
            marginBottom: '1rem',
            alignItems: 'center',
          }}
        >
          <LoadingButton
            type="submit"
            variant="contained"
            size="medium"
            loading={isSubmitting || loading}
            sx={{ color: 'white', marginLeft: 'auto' }}
            color="warning"
          >
            Submit Form
          </LoadingButton>
        </Stack>
      </Stack>
    </Card>
  );
  return (
    <div>
      {/* <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      > */}
      <MetaHelmet title="Course CRUD" />
      <Container maxWidth="xl">
        <CustomBreadcrumbs
          heading={courseDetails?._id ? 'Course Update' : 'Course Create'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Course', href: paths?.dashboard?.course },
            { name: courseDetails?._id ? 'Update Course' : 'Create Course' },
          ]}
          sx={{ mb: { xs: 3, md: 5 } }}
        />
        {/* <DialogTitle id="responsive-dialog-title"> */}
        {/* {isUpdate?._id ? 'Update Course' : 'Create Course'} */}
        {/* </DialogTitle> */}
        {/* <DialogContent sx={{ minWidth: '450px' }}> */}
        <FormProvider methods={methods} onSubmit={onSubmit}>
          {renderCourseForm}
        </FormProvider>
        {/* </DialogContent> */}
        {/* </Dialog> */}
      </Container>
    </div>
  );
}
