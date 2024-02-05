import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { LoadingButton } from '@mui/lab';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// @mui
import {
  Box,
  Stack,
  Dialog,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
} from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

// components
import { clearEnquiryError } from 'src/server/store/enquiry';
import { createCourse, getAllCoursesList, updateCourseDetails } from 'src/server/api/courses';

import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { FileUploadCustom } from 'src/components/CustomFields/ImageUpload';

CreateExamDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenExamId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateExamDialog({ open, setOpen, isUpdate, setOpenExamId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  console.log(role);
  const handleClose = () => {
    setOpen(false);
    setOpenExamId({});
    dispatch(clearEnquiryError());
  };
  const dispatch = useDispatch();
  const [selectedCourse, setSelectedCourse] = useState('');
  const [searchValueCourse, setSearchValueCourse] = useState('');
  const [courseImagePreview, setCourseImagePreview] = useState([]);
  console.log(courseImagePreview);
  const { loading, courseList } = useSelector((state) => ({
    loading: state.country.loading,
    courseList: state.Course.course,
    error: state.country.error,
    stateList: state.address.state,
  }));

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string(),
    description: Yup.string(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
      };
    }
    return {
      title: '',
      description: '',
    };
  }, [isUpdate?._id, isUpdate?.title, isUpdate?.description]);

  useEffect(() => {
    if (isUpdate?._id) {
      setSelectedCourse(isUpdate?.course?._id);
    } else {
      setSelectedCourse('');
      /* empty */
    }
  }, [isUpdate]);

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
  const defaultCourse = useMemo(
    () => ({
      label: isUpdate?.partner_type?.title || '',
      value: isUpdate?.partner_type?._id || '',
    }),
    [isUpdate]
  );
  console.log(selectedCourse);
  const onSubmit = handleSubmit(async (data) => {
    const CreateCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        course: selectedCourse,
      },
      dispatch,
      handleClose,
      handleClear,
    };
    const UpdateCredentials = {
      state: {
        ...data,
        images: courseImagePreview,
        course: selectedCourse,
      },
      CourseId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateCourseDetails(UpdateCredentials));
    } else {
      dispatch(createCourse(CreateCredentials));
    }

    handleClose();
    handleClear();
  });

  useEffect(() => {
    reset({});
  }, [reset]);
  useEffect(() => {
    const credentials = {
      page: 1,
      search: searchValueCourse,
      limit: 10,
      school: '',
      dispatch,

      // countryId: selectedCountry,
    };
    // console.log('Credentials:', credentials);
    dispatch(getAllCoursesList(credentials));
  }, [dispatch, searchValueCourse]);
  const handleAutocompleteChangeCourse = (_, newValue) => {
    setSelectedCourse(newValue?.value || '');
  };
  const handleTextFieldChangePartnerType = (event) => {
    setSearchValueCourse(event.target.value);
  };
  const optionCourse = [
    ...(courseList?.courses || []).map((results) => ({
      label: results?.title,
      value: results?._id,
    })),
  ];
  const renderCourseForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack>
        <Autocomplete
          id="country-select-demo"
          sx={{ width: '100%' }}
          options={optionCourse}
          autoHighlight
          getOptionLabel={(option) => option.label}
          defaultValue={defaultCourse}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          onChange={handleAutocompleteChangeCourse}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option.label}
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Course"
              onChange={handleTextFieldChangePartnerType}
              inputProps={{
                ...params.inputProps,
                autoComplete: 'new-password', // disable autocomplete and autofill
              }}
            />
          )}
        />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField name="title" label="Title" type="text" placeholder="Title" />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField
          name="description"
          type="text"
          placeholder="Description"
          label="Description"
          multiline
          rows={4}
        />
      </Stack>
      <Stack spacing={1.5}>
        <FileUploadCustom
          uploadUrl="/stemxpert"
          setImagesPreview={setCourseImagePreview}
          imagesPreview={courseImagePreview}
          title="Upload Image"
          isMultiple
          // isLogo={true}
          imageSize={4}
        />
      </Stack>

      <Stack sx={{ marginBottom: '1rem' }}>
        <LoadingButton
          type="submit"
          variant="contained"
          size="small"
          loading={isSubmitting || loading}
          sx={{ px: 1, mx: 12, py: 3, color: 'white' }}
          color="success"
        >
          Submit Form
        </LoadingButton>
      </Stack>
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
        <DialogTitle id="responsive-dialog-title">
          {isUpdate?._id ? 'Update Exam' : 'Create Exam'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCourseForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
