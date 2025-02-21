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

import { paths } from 'src/routes/routes/paths';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import {
  createCourse,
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
  isUpdate: PropTypes.object,
};

export default function NewCourseCRUDPage({ open, setOpen, isUpdate, setOpenSchoolId }) {
  // const theme = useTheme();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  const { categoryList, gradeList } = useSelector((state) => ({
    labModelList: state.labModel.labModel,
    categoryList: state.Course.courseCategory,
    gradeList: state.Course.courseGrade,
  }));

  const isUpdateData = !!isUpdate?._id;

  console.log(role);
  const handleClose = () => {
    setOpen(false);
    setOpenSchoolId({});
  };
  const dispatch = useDispatch();

  // const defaultClass = useMemo(
  //   () => ({
  //     label: isUpdate?.class?.title,
  //     value: isUpdate?.class?._id,
  //   }),
  //   [isUpdate]
  // );
  const defaultLabModel = useMemo(
    () => ({
      label: isUpdate?.lab_model?.title,
      value: isUpdate?.lab_model?._id,
    }),
    [isUpdate]
  );

  const [courseImagePreview, setCourseImagePreview] = useState([]);
  // const [schoolSearchText, setSchoolSearchText] = useState('');
  // const [searchValueLabModel, setSearchValueLabModel] = useState('');
  // const [selectedClass, setSelectedClass] = useState(defaultClass || {});
  const [selectedLabModel, setSelectedLabModel] = useState(defaultLabModel || {});

  const [searchCategory, setSearchCategory] = useState('');

  const [searchGrade, setSearchGrade] = useState('');

  const { loading } = useSelector((state) => ({
    loading: state.Course.loading,
    error: state.country.error,
    stateList: state.address.state,
  }));

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string(),
    description: Yup.string(),
    base_price: Yup.number(),
    price: Yup.number(),
    offer_price: Yup.number(),
    is_academy_course: Yup.bool(),
    is_exclusive: Yup.bool(),
    kit_requirement: Yup.string(),
    duration: Yup.string(),
    course_type: Yup.string(),
    highlights: Yup.string(),
    learning_outcomes: Yup.string(),
    video_language: Yup.string(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
        class: isUpdate?.class?._id,
        base_price: isUpdate?.base_price,
        price: isUpdate?.price,
        offer_price: isUpdate?.offer_price,
        //  {
        //   value: isUpdate?.class?._id,
        //   title: isUpdate?.class?.title,
        // },
        // lab_model: '',
      };
    }
    return {
      title: '',
      description: '',
      class: '',
      // lab_model: '',
    };
  }, [isUpdate]);

  useEffect(() => {
    if (isUpdate?._id) {
      setCourseImagePreview(isUpdate?.images);
    } else {
      /* empty */
    }
  }, [dispatch, isUpdate]);

  const methods = useForm({
    resolver: yupResolver(RegisterSchoolSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = methods;

  console.log(errors);

  const handleClear = () => {
    reset(defaultValues);
  };

  useEffect(() => {
    // setSelectedClass({
    //   label: isUpdate?.class?.title,
    //   value: isUpdate?.class?._id,
    // });
    setSelectedLabModel({
      label: isUpdate?.lab_model?.title,
      value: isUpdate?.lab_model?._id,
    });
  }, [isUpdate]);

  const updateProductWhenImageChange = (newImageId, type, newImageObj) => {
    if (type === 'remove') {
      const newImage = courseImagePreview?.filter((i) => i?.public_id !== newImageId);
      if (newImageId) {
        const credential = {
          state: {
            ...isUpdate,
            images: newImage,
          },
          CourseId: isUpdate?._id,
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
    const createCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        lab_model: selectedLabModel?.value,
      },
      dispatch,
      handleClose,
      handleClear,
    };

    const updateCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        lab_model: selectedLabModel?.value,
      },
      CourseId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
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
    { label: 'Required', value: 'REQUIRED' },
    { label: 'Not Required', value: 'NOT_REQUIRED' },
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
              name="category"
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
              name="topic_covered"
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
                    color="info"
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
                    color="info"
                    variant="soft"
                  />
                ))
              }
            />
          </Grid>
          <Grid item md={6} lg={6} className="multiple-select-chip" mt={3}>
            <OspSelectAutocomplete
              name="grade"
              label="Grade"
              options={optionGrade}
              handleTextFieldChange={handleTextFieldChangeGrade}
              size="medium"
              multiple
            />
          </Grid>
        </Grid>

        <Grid container spacing={6} py={1}>
          <Grid item md={6} lg={6}>
            <RHFSelect name="type" label="Type">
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
                name="kit_requirement"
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
                    color="info"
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
          heading={isUpdate?._id ? 'Course Update' : 'Course Create'}
          links={[
            { name: 'Dashboard', href: paths.dashboard.root },
            { name: 'Course', href: paths?.dashboard?.course },
            { name: isUpdate?._id ? 'Update Course' : 'Create Course' },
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
