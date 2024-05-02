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
  Select,
  Button,
  MenuItem,
  TextField,
  InputLabel,
  Typography,
  DialogTitle,
  FormControl,
  Autocomplete,
  DialogContent,
} from '@mui/material';

import { getAllCoursesList } from 'src/server/api/courses';
// components
import { createExam, updateExamDetails } from 'src/server/api/exam';

import FormProvider, { RHFSwitch, RHFTextField } from 'src/components/hook-form';

CreateExamDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenExamId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateExamDialog({ open, setOpen, isUpdate, setOpenExamId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [type, setType] = useState('');

  const handleClose = () => {
    setOpen(false);
    setOpenExamId({});
  };
  const dispatch = useDispatch();
  const [selectedCourse, setSelectedCourse] = useState();
  const [searchValueCourse, setSearchValueCourse] = useState('');

  const { loading, courseList } = useSelector((state) => ({
    loading: state.country.loading,
    courseList: state.Course.course,
    error: state.country.error,
    stateList: state.address.state,
  }));

  const RegisterSchoolSchema = Yup.object().shape({
    title: Yup.string().required(),
    description: Yup.string(),
    duration: Yup.number(),
  });

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        description: isUpdate?.description || '',
        duration: isUpdate?.duration || 0,
        is_time_limited: isUpdate?.is_time_limited || false,
      };
    }
    return {
      title: '',
      description: '',
      duration: 0,
    };
  }, [
    isUpdate?._id,
    isUpdate?.title,
    isUpdate?.description,
    isUpdate?.duration,
    isUpdate?.is_time_limited,
  ]);

  useEffect(() => {
    if (isUpdate?._id) {
      setSelectedCourse(isUpdate?.course?._id);
      setType(isUpdate?.exam_type);
    } else {
      setSelectedCourse('');
      setType('');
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
      label: isUpdate?.course?.title || '',
      value: isUpdate?.course?._id || '',
    }),
    [isUpdate]
  );
  console.log(isUpdate);
  const onSubmit = handleSubmit(async (data) => {
    const CreateCredentials = {
      state: {
        ...data,
        exam_type: type,
        course: selectedCourse || null,
        duration: data?.duration.toString(),
      },
      dispatch,
      handleClose,
      handleClear,
    };
    const UpdateCredentials = {
      state: {
        ...data,
        duration: data?.duration.toString(),
        exam_type: type,
        course: selectedCourse || isUpdate?.course?._id,
      },
      ExamId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateExamDetails(UpdateCredentials));
    } else {
      dispatch(createExam(CreateCredentials));
    }

    handleClose();
    handleClear();
  });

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
  const typeOptions = [
    { label: 'School', value: 'school' },
    { label: 'Course', value: 'course' },
    { label: 'Common', value: 'common' },
  ];
  const handleTypeChange = (event) => {
    setType(event.target.value);
  };

  const renderCourseForm = (
    <Stack spacing={2.5} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5}>
        <FormControl size="small" className="small-select">
          <InputLabel sx={{ backgroundColor: 'white' }} required>
            Exam Type
          </InputLabel>
          <Select value={type} onChange={handleTypeChange}>
            {typeOptions.map((option) => (
              <MenuItem key={option.value} title={option?.label} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
      {type === 'course' && (
        <Stack>
          <Autocomplete
            id="course-select-demo"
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
                name="course"
                onChange={handleTextFieldChangePartnerType}
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'new-password', // disable autocomplete and autofill
                }}
              />
            )}
          />
        </Stack>
      )}
      <Stack spacing={1.5}>
        <RHFTextField name="title" label="Title" type="text" required placeholder="Title" />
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

      <Stack spacing={1} flexDirection="row" alignItems="center">
        <Typography variant="caption" color="GrayText">
          Time Limited
        </Typography>
        <RHFSwitch name="is_time_limited" />
      </Stack>

      <Stack spacing={1.5}>
        <RHFTextField
          name="duration"
          label="Duration (in minutes)"
          type="number"
          placeholder="Duration"
        />
      </Stack>
      <Stack
        direction="row"
        justifyContent="end"
        spacing={1}
        sx={{
          marginBottom: '1rem',
          alignItems: 'center',
        }}
      >
        <Button variant="outlined" onClick={handleClose}>
          Close
        </Button>
        <LoadingButton
          type="submit"
          variant="contained"
          size="medium"
          loading={isSubmitting || loading}
          sx={{ color: 'white' }}
          color="warning"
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
        // onClose={handleClose}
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
