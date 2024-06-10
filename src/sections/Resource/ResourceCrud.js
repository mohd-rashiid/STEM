// import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
// import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
// import DeleteIcon from '@mui/icons-material/Delete';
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

// import download from 'src/assets/other/download.png';
import { getAllLabModel } from 'src/server/api/labModel';
import { getAllCoursesList } from 'src/server/api/courses';
import { createResource, updateResourceDetails } from 'src/server/api/resource';

// import Iconify from 'src/components/iconify';
// components
import FormProvider from 'src/components/hook-form/form-provider';
import { RHFSelect, RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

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

  const { loading, error, labModelList, courseList } = useSelector((state) => ({
    loading: state.resource.loading,
    error: state.resource.error,
    labModelList: state.labModel.labModel,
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

  const defaultCourse = useMemo(
    () => ({
      label: isUpdate?.course?.title || '',
      value: isUpdate?.course?._id || '',
    }),
    [isUpdate]
  );

  const [selectedLabModel, setSelectedLabModel] = useState(defaultLabModel || {});
  const [searchLabModel, setSearchLabModel] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(defaultCourse || {});
  const [searchCourse, setSearchCourse] = useState('');
  const [isExternalUrl, setIsExternalUrl] = useState(false);
  const [filePreview, setFilePreview] = useState([]);

  const defaultValues = useMemo(
    () => ({
      title: isUpdate?.title || '',
      category: isUpdate?.category || '',
      lab_model: defaultLabModel || {},
      course: defaultCourse || {},
      external_url: isUpdate?.external_url || '',
    }),
    [defaultCourse, defaultLabModel, isUpdate?.category, isUpdate?.title, isUpdate?.external_url]
  );

  useEffect(() => {
    if (isUpdate?._id) {
      setIsExternalUrl(isUpdate?.is_external_url);
      setSelectedLabModel({
        value: isUpdate?.lab_model?._id || '',
        label: isUpdate?.lab_model?.title || '',
      });
      setSelectedCourse({
        value: isUpdate?.course?._id || '',
        label: isUpdate?.course?.title || '',
      });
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
  } = methods;

  const handleClear = () => {
    reset(defaultValues);
  };

  const category = watch('category');
  const urlLink = watch('external_url');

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

  // const handleRemoveFile = () => {
  //   setFilePreview([]);
  // };

  // const extension = filePreview && filePreview[0]?.url.split('.').pop().toLowerCase();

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
                required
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
                required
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
      {!isExternalUrl && (
        <Stack my={1}>
          <FileUploadCustom
            uploadUrl="stemxpert"
            setImagesPreview={setFilePreview}
            imagesPreview={filePreview}
            title="Upload File"
            // isMultiple
            imageSize={4}
            // isNoPreview
            // isLogo={true}
            // onChangeUpdate={updateProductWhenImageChange}
            // isUpdate={isUpdateData}
          />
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
      )}
      {isExternalUrl && (
        <Stack spacing={2} direction="row" mb="24px">
          <RHFTextField name="external_url" type="text" label="External Url" />
        </Stack>
      )}
    </>
  );

  const onSubmit = handleSubmit(async (data) => {
    const credentialsCreate = {
      state: {
        ...data,
        file_url: (!isExternalUrl && filePreview[0] && filePreview[0]) || {},
        is_external_url: isExternalUrl,
        external_url: (isExternalUrl && data?.external_url) || '',
        lab_model: selectedLabModel?.value || null,
        course: selectedCourse?.value || null,
      },
      dispatch,
      handleClose,
      handleClear,
      setCategory,
    };

    if (isUpdate?._id) {
      const credentialsUpdate = {
        state: {
          ...data,
          file_url: (!isExternalUrl && filePreview[0] && filePreview[0]) || {},
          is_external_url: isExternalUrl,
          external_url: (isExternalUrl && data?.external_url) || '',
          lab_model: selectedLabModel?.value || null,
          course: selectedCourse?.value || null,
        },
        resourceId: isUpdate?._id,
        dispatch,
        handleClose,
        handleClear,
        setCategory,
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
            </Stack>
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
