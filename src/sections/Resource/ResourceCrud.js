// import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useMemo, useState, useEffect } from 'react';
// import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, useFieldArray } from 'react-hook-form';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Alert,
  Dialog,
  Switch,
  Divider,
  TextField,
  Typography,
  IconButton,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { getAllExams } from 'src/server/api/exam';
import { getAllLabModel } from 'src/server/api/labModel';
import { getAllCoursesList } from 'src/server/api/courses';
import { createResource, updateResourceDetails } from 'src/server/api/resource';

import Iconify from 'src/components/iconify';
// components
import FormProvider from 'src/components/hook-form/form-provider';
import { RHFSelect, RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

ResourceCrud.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setResourceData: PropTypes.func,
  isUpdate: PropTypes.object,
  setCategory: PropTypes.any
};

export default function ResourceCrud({ open, setOpen, isUpdate, setResourceData, setCategory }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClose = () => {
    setOpen(false);
    setResourceData({});
  };
  const dispatch = useDispatch();

  const { loading, error, labModelList, examList, courseList } = useSelector((state) => ({
    loading: state.resource.loading,
    error: state.resource.error,
    labModelList: state.labModel.labModel,
    examList: state.exam.exams,
    courseList: state.Course.course,
  }));

  // const ResourceSchema = Yup.object().shape({
  //   title: Yup.string(),
  //   category: Yup.string(),
  //   lab_model: Yup.string(),
  //   course: Yup.string(),
  //   exam: Yup.string(),
  //   description: Yup.string(),
  //   external_url: Yup.lazy(() =>
  //     Yup.array().of(
  //       Yup.object({
  //         url: Yup.string(),
  //       })
  //     )
  //   ),
  // });

  const defaultLabModel = useMemo(
    () => ({
      label: isUpdate?.lab_model?.title || '',
      value: isUpdate?.lab_model?._id || '',
    }),
    [isUpdate]
  );

  const defaultExam = useMemo(
    () => ({
      label: isUpdate?.exam?.title || '',
      value: isUpdate?.exam?._id || '',
    }),
    [isUpdate]
  );

  const defaultCourse = useMemo(
    () => ({
      label: isUpdate?.course?.title || '',
      value: isUpdate?.course?._id || '',
    }),
    [isUpdate]
  );

  const [selectedLabModel, setSelectedLabModel] = useState(defaultLabModel || {});
  const [searchLabModel, setSearchLabModel] = useState('');
  const [selectedExam, setSelectedExam] = useState(defaultExam || {});
  const [searchExam, setSearchExam] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(defaultCourse || {});
  const [searchCourse, setSearchCourse] = useState('');
  const [isExternalUrl, setIsExternalUrl] = useState(false);
  const [filePreview, setFilePreview] = useState([]);

  console.log('filePreview',filePreview);

  const defaultValues = useMemo(
    () => ({
      title: isUpdate?.title || '',
      category: isUpdate?.category || '',
      lab_model: defaultLabModel || {},
      course: defaultCourse || {},
      exam: defaultExam || {},
      description: isUpdate?.description || '',
      external_url: isUpdate?.external_url || []
    }),
    [defaultCourse, defaultExam, defaultLabModel, isUpdate?.category, isUpdate?.title, isUpdate?.description, isUpdate?.external_url]
  );

  useEffect(()=> {
    if (isUpdate) {
      setIsExternalUrl(isUpdate?.is_external_url)
      setSelectedLabModel({
        value: isUpdate?.lab_model?._id || '',
        label: isUpdate?.lab_model?.title || '',
      });
      setSelectedCourse({
        value: isUpdate?.course?._id || '',
        label: isUpdate?.course?.title || '',
      });
      setSearchExam({
        value: isUpdate?.exam?._id || '',
        label: isUpdate?.exam?.title || '',
      });
      setFilePreview(isUpdate?.file)
    }
  },[isUpdate])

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
      dispatch,
    };
    dispatch(getAllLabModel(credentials));
  }, [dispatch, searchLabModel]);

  const optionExam = [
    ...(examList?.exams || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeExam = (_, newValue) => {
    setSelectedExam({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleTextFieldChangeExam = (event) => {
    setSearchExam(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchExam,
      limit: 10,
      dispatch,
    };
    dispatch(getAllExams(credentials));
  }, [dispatch, searchExam]);

  const optionCourse = [
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeCourse = (_, newValue) => {
    setSelectedCourse({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleTextFieldChangeCourse = (event) => {
    setSearchCourse(event.target.value);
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

  const methods = useForm({
    // resolver: yupResolver(ResourceSchema),
    defaultValues,
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
    watch,
    control,
  } = methods;

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'external_url',
  });

  const handleAdd = () => {
    append({
      url: '',
    });
  };

  const handleRemove = (index) => {
    remove(index);
  };

  useEffect(()=> {
    if (fields?.length <= 0) {
      append({
        url: '',
      });
    }
  },[append, fields?.length])

  const handleClear = () => {
    reset(defaultValues);
  };

  const category = watch('category');

  const types = [
    {
      label: 'Select..',
      value: '',
    },
    {
      label: 'School',
      value: 'school',
    },
    {
      label: 'Course',
      value: 'course',
    },
    {
      label: 'Learning Center',
      value: 'learning_center',
    },
    // {
    //   label: 'Product',
    //   value: 'product',
    // },
  ];

  const renderForm = (
    <>
      <Stack sx={{ width: '100%', marginBottom: '15px' }} spacing={2}>
        {error.message && <Alert severity="error">{error?.message}</Alert>}
      </Stack>
      <Stack spacing={2} direction="row" mb="24px">
        <RHFTextField name="title" type="text" label="Title" />
      </Stack>
      <Stack spacing={2} direction="row" mb="24px">
        <RHFSelect native name="category" label="Category" InputLabelProps={{ shrink: true }}>
          {types?.map((type) => (
            <option key={type?.value} value={type?.value}>
              {type?.label}
            </option>
          ))}
        </RHFSelect>
      </Stack>
      {category === 'school' && (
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
            // defaultValue={defaultBrand}
            // defaultValue={selectedRental}
            onChange={handleAutocompleteChangeLabModel}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Lab Model"
                // name="head_partner_type"
                onChange={handleTextFieldChangeLabModel}
                inputProps={{
                  ...params.inputProps,
                }}
                size="medium"
              />
            )}
          />
        </Stack>
      )}
      {category === 'course' && (
        <Stack spacing={2} direction="row" mb="24px">
          <Autocomplete
            id="partner-select-demo"
            sx={{ width: '100%' }}
            options={optionCourse}
            autoHighlight
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option?.label}
              </Box>
            )}
            value={selectedCourse}
            // defaultValue={defaultBrand}
            // defaultValue={selectedRental}
            onChange={handleAutocompleteChangeCourse}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Course"
                // name="head_partner_type"
                onChange={handleTextFieldChangeCourse}
                inputProps={{
                  ...params.inputProps,
                }}
                size="medium"
              />
            )}
          />
        </Stack>
      )}
      {category === 'exam' && (
        <Stack spacing={2} direction="row" mb="24px">
          <Autocomplete
            id="partner-select-demo"
            sx={{ width: '100%' }}
            options={optionExam}
            autoHighlight
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                {option?.label}
              </Box>
            )}
            value={selectedExam}
            // defaultValue={defaultBrand}
            // defaultValue={selectedRental}
            onChange={handleAutocompleteChangeExam}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Exam"
                // name="head_partner_type"
                onChange={handleTextFieldChangeExam}
                inputProps={{
                  ...params.inputProps,
                }}
                size="medium"
              />
            )}
          />
        </Stack>
      )}
      <Stack spacing={2} direction="row" mb="24px">
        <RHFTextField name="description" type="text" label="Description" multiline rows={4} />
      </Stack>
      <Stack my={1}>
        <FileUploadCustom
          uploadUrl="stemxpert"
          setImagesPreview={setFilePreview}
          imagesPreview={filePreview}
          title="Upload File"
          isMultiple
          // isLogo={true}
          imageSize={4}
          // onChangeUpdate={updateProductWhenImageChange}
          // isUpdate={isUpdateData}
        />
      </Stack>
      <Stack direction="row" alignItems="center" ml={0.7} mb={1.5}>
        <Typography variant="subtitle2">Is External Url ?</Typography>
        <Switch
          name="is_external_url"
          color="primary"
          size="medium"
          checked={isExternalUrl}
          onChange={() => setIsExternalUrl(!isExternalUrl)}
        />
      </Stack>
      {isExternalUrl && (
        <>
      <Stack divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />} spacing={2.5}>
        {fields?.length >= 1 &&
          fields?.map((item, index) => (
            <Stack key={item.id} alignItems="flex-end" p={0}>
              <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ width: 1 }}>
                <RHFTextField
                  size="medium"
                  name={`external_url[${index}].url`}
                  label="Url"
                  InputLabelProps={{ shrink: true }}
                  // sx={{ width: '35%' }}
                />
                <IconButton size="small" color="error" onClick={() => handleRemove(index)}>
                  <Iconify icon="solar:trash-bin-trash-bold" />
                </IconButton>
              </Stack>
            </Stack>
          ))}
      </Stack>
      <Divider sx={{ my: 3, borderStyle: 'dashed' }} />

      <Stack
        spacing={3}
        direction={{ xs: 'column', md: 'row' }}
        alignItems={{ xs: 'flex-end', md: 'center' }}
      >
        <Button
          size="small"
          color="primary"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={handleAdd}
          sx={{ flexShrink: 0 }}
        >
          Add Url
        </Button>
      </Stack>
      </>
      )}
    </>
  );

  const onSubmit = handleSubmit(async (data) => {
    const credentialsCreate = {
      state: {
        ...data,
        file: filePreview,
        is_external_url: isExternalUrl,
        lab_model: selectedLabModel?.value || null,
        course: selectedCourse?.value || null,
        exam: selectedExam?.value || null,
      },
      dispatch,
      handleClose,
      handleClear,
      setCategory
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...data,
          file: filePreview,
          is_external_url: isExternalUrl,
          lab_model: selectedLabModel?.value || null,
          course: selectedCourse?.value || null,
          exam: selectedExam?.value || null,
        },
        resourceId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
        setCategory
      };
      dispatch(updateResourceDetails(credentialsUpdate));
    } else {
      dispatch(createResource(credentialsCreate));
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
          {isUpdate?._id ? 'Update Resource' : 'New Resource'}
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
