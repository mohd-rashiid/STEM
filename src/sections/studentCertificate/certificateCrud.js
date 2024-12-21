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
  Button,
  MenuItem,
  TextField,
  DialogTitle,
  Autocomplete,
  DialogContent,
} from '@mui/material';

import { getAllExams } from 'src/server/api/exam';
import { getAllCourses } from 'src/server/api/courses';
import { getAllStudents } from 'src/server/api/student';
import {
  createCertificate,
  updateLmsExamCertificateDetails,
} from 'src/server/api/lmsExamCertificate';

import FormProvider, { RHFSelect, RHFSwitch, RHFTextField } from 'src/components/hook-form';

CertificateCrud.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setCertificateData: PropTypes.func,
  isUpdate: PropTypes.object,
  setOpenStudentSuccessDialog: PropTypes.any,
};

export default function CertificateCrud({
  open,
  setOpen,
  isUpdate,
  setCertificateData,
  setOpenStudentSuccessDialog,
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const handleClose = () => {
    setOpen(false);
    setCertificateData({});
  };
  const dispatch = useDispatch();
  const { loading, studentsList, examList, courseList } = useSelector((state) => ({
    loading: state.lmsExamCertificate.loading,
    studentsList: state.student.students,
    examList: state.exam.exams,
    courseList: state.Course.course,
  }));

  const [selectedStudent, setSelectedStudent] = useState({
    label: '',
    value: '',
  });
  const [searchStudent, setSearchStudent] = useState('');
  const [selectedExam, setSelectedExam] = useState({
    label: '',
    value: '',
  });
  const [searchExam, setSearchExam] = useState('');
  const [selectedCourse, setSelectedCourse] = useState({
    label: '',
    value: '',
  });
  const [searchCourse, setSearchCourse] = useState('');
  const [typeValue, setTypeValue] = useState('');
  const [titleValue, setTitleValue] = useState('');

  const StudentCertificateSchema = Yup.object().shape({
    title: Yup.string(),
    type: Yup.string(),
    course: Yup.object().shape({
      label: Yup.string(),
      value: Yup.string(),
    }),
    exam: Yup.object().shape({
      label: Yup.string(),
      value: Yup.string(),
    }),
    student: Yup.object().shape({
      label: Yup.string(),
      value: Yup.string(),
    }),
    name: Yup.string(),
    phone: Yup.string(),
    email: Yup.string().email(),
    is_email_required: Yup.boolean(),
  });

  const defaultStudent = useMemo(
    () => ({
      label: isUpdate?.student?.name,
      value: isUpdate?.student?._id,
    }),
    [isUpdate]
  );

  const defaultExam = useMemo(
    () => ({
      label: isUpdate?.exam?.title,
      value: isUpdate?.exam?._id,
    }),
    [isUpdate]
  );

  const defaultCourse = useMemo(
    () => ({
      label: isUpdate?.course?.title,
      value: isUpdate?.course?._id,
    }),
    [isUpdate]
  );

  const studentData = studentsList?.students?.find((item) => item?._id === selectedStudent?.value);
  // const courseData = courseList?.courses?.find((item) => item?._id === selectedCourse?.value);
  // const examData = examList?.exams?.find((item) => item?._id === selectedExam?.value);

  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        title: isUpdate?.title || '',
        type: isUpdate?.type || '',
        student: defaultStudent || {},
        name: isUpdate?.name || studentData?.name || '',
        phone: isUpdate?.phone || studentData?.phone || '',
        email: isUpdate?.email || studentData?.email || '',
        exam: defaultExam || {},
        course: defaultCourse || {},
        is_email_required: isUpdate?.is_email_required || false,
      };
    }
    return {
      name: studentData?.name || '',
      phone: studentData?.phone || '',
      email: studentData?.email || '',
    };
  }, [
    isUpdate?._id,
    isUpdate?.title,
    isUpdate?.type,
    isUpdate?.name,
    isUpdate?.phone,
    isUpdate?.email,
    isUpdate?.is_email_required,
    studentData?.name,
    studentData?.phone,
    studentData?.email,
    defaultStudent,
    defaultExam,
    defaultCourse,
  ]);

  useEffect(() => {
    setSelectedStudent({
      label: isUpdate?.student?.name || '',
      value: isUpdate?.student?._id || '',
    });
    setSelectedCourse({
      label: isUpdate?.course?.title || '',
      value: isUpdate?.course?._id || '',
    });
    setSelectedExam({
      label: isUpdate?.exam?.title || '',
      value: isUpdate?.exam?._id || '',
    });
    setTypeValue(isUpdate?.type);
    setTitleValue(isUpdate?.title);
  }, [
    isUpdate?.course?._id,
    isUpdate?.course?.title,
    isUpdate?.exam?._id,
    isUpdate?.exam?.title,
    isUpdate?.student?._id,
    isUpdate?.student?.name,
    isUpdate?.type,
    isUpdate?.title,
  ]);

  const methods = useForm({
    resolver: yupResolver(StudentCertificateSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const handleClear = () => {
    reset(defaultValues);
  };

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    const modifiedData = {
      ...data,
      title: titleValue,
      type: typeValue,
      exam: selectedExam?.value || null,
      course: selectedCourse?.value || null,
      student: selectedStudent?.value || null,
    };

    const CreateCredentials = {
      state: modifiedData,
      dispatch,
      handleClose,
      handleClear,
    };
    const UpdateCredentials = {
      state: modifiedData,
      certificateId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateLmsExamCertificateDetails(UpdateCredentials));
    } else {
      // console.log('modifiedData', modifiedData);

      dispatch(createCertificate(CreateCredentials));
    }
  });

  const types = [
    {
      label: 'Exam',
      value: 'exam',
    },
    {
      label: 'Course',
      value: 'course',
    },
    {
      label: 'Other',
      value: 'other',
    },
  ];

  useEffect(() => {
    const credentials = {
      page: 1,
      limit: 10,
      search: searchStudent,
      dispatch,
    };
    dispatch(getAllStudents(credentials));
  }, [dispatch, searchStudent]);

  const optionStudent = [
    ...(studentsList?.students || []).map((results) => ({
      label: results?.name,
      value: results?._id,
    })),
  ];

  const handleAutocompleteChangeStudent = (_, newValue) => {
    setSelectedStudent({
      value: newValue?.value || '',
      label: newValue?.label || '',
    });
  };

  const handleTextFieldChangeStudent = (event) => {
    setSearchStudent(event.target.value);
  };

  useEffect(() => {
    const credentials = {
      page: 1,
      limit: 10,
      search: searchExam,
      dispatch,
    };
    dispatch(getAllExams(credentials));
  }, [dispatch, searchExam]);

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
      limit: 10,
      search: searchCourse,
      dispatch,
    };
    dispatch(getAllCourses(credentials));
  }, [dispatch, searchCourse]);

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

  const renderCertificateForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5}>
        <RHFSelect
          name="type"
          size="medium"
          label="Type"
          required
          onChange={(e) => setTypeValue(e.target.value)}
        >
          {types?.map((type, key) => (
            <MenuItem key={key} value={type.value}>
              {type.label}
            </MenuItem>
          ))}
        </RHFSelect>
      </Stack>
      {typeValue === 'exam' && (
        <Stack spacing={1.5}>
          <Autocomplete
            id="exam-select-demo"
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
      {typeValue === 'course' && (
        <Stack spacing={1.5}>
          <Autocomplete
            id="course-select-demo"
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
      <Stack spacing={1.5}>
        <RHFTextField
          name="title"
          label="Title"
          type="text"
          placeholder="Title"
          onChange={(e) => setTitleValue(e.target.value)}
          required
        />
      </Stack>
      <Stack spacing={1.5}>
        <Autocomplete
          id="partner-select-demo"
          sx={{ width: '100%' }}
          options={optionStudent}
          autoHighlight
          getOptionLabel={(option) => option.label}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
              {option?.label}
            </Box>
          )}
          value={selectedStudent}
          // defaultValue={defaultBrand}
          // defaultValue={selectedRental}
          onChange={handleAutocompleteChangeStudent}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Student"
              // name="head_partner_type"
              onChange={handleTextFieldChangeStudent}
              inputProps={{
                ...params.inputProps,
              }}
              size="medium"
            />
          )}
        />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField
          name="name"
          label="Name"
          type="text"
          placeholder="Name"
          required
          disabled={selectedStudent?.value}
        />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField
          name="phone"
          type="number"
          placeholder="Phone"
          label="Phone"
          required
          disabled={selectedStudent?.value}
          onInput={(e) => {
            const input = e.target.value.replace(/\D/g, '');
            const limitedInput = input.slice(0, 10);
            e.target.value = limitedInput;
          }}
        />
      </Stack>
      <Stack spacing={1.5}>
        <RHFTextField
          name="email"
          type="email"
          placeholder="Email"
          label="Email"
          required
          disabled={selectedStudent?.value}
        />
      </Stack>
      <Stack spacing={1.5}>
        <RHFSwitch name="is_email_required" label="Send certificate to email" />
      </Stack>

      <Stack direction="row" justifyContent="end" alignItems="center" spacing={2} mb={2}>
        <Button onClick={handleClose} variant="outlined" size="medium">
          Cancel
        </Button>
        <LoadingButton
          type="submit"
          variant="contained"
          size="medium"
          loading={isSubmitting || loading}
          color="success"
        >
          {isUpdate?._id ? 'Update' : 'Create'}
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
          {isUpdate?._id ? 'Update Certificate' : 'Create Certificate'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCertificateForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
      </div> 
      ); 
} 