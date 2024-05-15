import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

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
  TextField,
  Typography,
  DialogTitle,
  Autocomplete,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { getAllExams } from 'src/server/api/exam';
import { getAllLabModel } from 'src/server/api/labModel';
import { getAllCoursesList } from 'src/server/api/courses';
import { createResource, updateResourceDetails } from 'src/server/api/resource';

// components
import FormProvider from 'src/components/hook-form/form-provider';
import { RHFSelect, RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

ResourceCrud.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setResourceData: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function ResourceCrud({ open, setOpen, isUpdate, setResourceData }) {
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

  const TransactionSchema = Yup.object().shape({
    title: Yup.string(),
    category: Yup.string(),
    lab_model:Yup.string(),
    course:Yup.string(),
    exam:Yup.string(),
    description: Yup.string(),
  });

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
  const [externalUrlPreview, setExternalUrlPreview] = useState([]);
  const [filePreview, setFilePreview] = useState([]);

  const defaultValues = useMemo(
    () => ({
      title: isUpdate?.title || '',
      category: isUpdate?.category || '',
      lab_model: defaultLabModel || {},
      course: defaultCourse || {},
      exam: defaultExam|| {},
    }),
    [defaultCourse, defaultExam, defaultLabModel, isUpdate?.category, isUpdate?.title]
  );

  useEffect(()=> {
    if (isUpdate) {
      setExternalUrlPreview(isUpdate?.external_url)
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

  // const [selectedRental, setSelectedRental] = useState(defaultRental || {});
  // const [searchRental, setSearchRental] = useState('');

  // useEffect(() => {
  //   if (isUpdate?._id) {
  //     setSelectedRental({
  //       label: `${isUpdate?.rental?.rental_code} (${isUpdate?.customer?.name})`,
  //       value: isUpdate?.rental?._id,
  //     });
  //   }
  // }, [isUpdate]);

  // const rentalOptions = [
  //   ...(rentals?.rentals || []).map((result) => ({
  //     label: `${result?.rental_code} (${result?.customer?.name})`,
  //     value: result?._id,
  //   })),
  // ];

  // const handleAutocompleteChangeRental = (_, newValue) => {
  //   setSelectedRental({
  //     value: newValue?.value || '',
  //     label: newValue?.label || '',
  //   });
  // };

  // const handleSearchRental = (event) => {
  //   setSearchRental(event.target.value);
  // };

  const methods = useForm({
    resolver: yupResolver(TransactionSchema),
    defaultValues,
  });
  const {
    handleSubmit,
    formState: { isSubmitting },
    reset,
    watch,
  } = methods;

  const handleClear = () => {
    reset(defaultValues);
  };

  const category = watch('category');

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: searchRental,
  //     limit: 10,
  //     dispatch,
  //   };
  //   // dispatch(getAllRentals(credentials));
  // },[dispatch, searchRental]);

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
      label: 'Exam',
      value: 'exam',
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
      {/* {!rentalId && (
      <Stack spacing={2} direction="row" mb="24px">
        <Autocomplete
          id="partner-select-demo"
          sx={{ width: '100%' }}
          options={rentalOptions}
          autoHighlight
          getOptionLabel={(option) => option.label}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option?.label}
            </Box>
          )}
          value={selectedRental}
          // defaultValue={defaultBrand}
          // defaultValue={selectedRental}
          onChange={handleAutocompleteChangeRental}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Rental"
              required
              // name="head_partner_type"
              onChange={handleSearchRental}
              inputProps={{
                ...params.inputProps,
              }}
              size="medium"
            />
          )}
        />
      </Stack>
      )} */}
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
      <Stack direction="row" alignItems="center" ml={0.7}>
        <Typography variant="subtitle2">Is External Url ?</Typography>
        <Switch
          name="is_external_url"
          color="primary"
          size="medium"
          onChange={() => setIsExternalUrl(!isExternalUrl)}
        />
      </Stack>
      {isExternalUrl && (
        <Stack mt={1}>
          <FileUploadCustom
            uploadUrl="stemxpert"
            setImagesPreview={setExternalUrlPreview}
            imagesPreview={externalUrlPreview}
            title="Upload Url"
            isMultiple
            // isLogo={true}
            imageSize={4}
            // onChangeUpdate={updateProductWhenImageChange}
            // isUpdate={isUpdateData}
          />
        </Stack>
      )}
    </>
  );

  const onSubmit = handleSubmit(async (data) => {
    const credentialsCreate = {
      state: {
        ...data,
        lab_model: selectedLabModel?.value,
        course: selectedCourse?.value,
        exam: selectedExam?.value
      },
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...data,
        },
        resourceId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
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
                      backgroundColor: '#FA4226',
                      color: 'white',
                      padding: '5px 20px',
                    }}
                    size="medium"
                    type="submit"
                    variant="contained"
                    color="info"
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
