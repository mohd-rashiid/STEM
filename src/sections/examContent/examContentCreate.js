import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useParams } from 'react-router';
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
  Chip,
  Stack,
  Paper,
  Dialog,
  Select,
  Button,
  MenuItem,
  TextField,
  InputLabel,
  DialogTitle,
  FormControl,
  DialogContent,
} from '@mui/material';

import { useGetRoles } from 'src/hooks/useHandleSessions';

// components
import { createExamContent, updateExamContentDetails } from 'src/server/api/exam';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

CreateExamContentDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  setOpenExamContentId: PropTypes.func,
  isUpdate: PropTypes.object,
};

export default function CreateExamContentDialog({ open, setOpen, isUpdate, setOpenExamContentId }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { role } = useGetRoles();
  const params = useParams();
  console.log(role);
  const handleClose = () => {
    setOpen(false);
    setOpenExamContentId({});
  };
  const dispatch = useDispatch();

  const { loading, courseList } = useSelector((state) => ({
    loading: state.country.loading,
    courseList: state.Course.course,
  }));

  const [chipData, setChipData] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [type, setType] = useState('');
  const [examType, setExamType] = useState('');
  console.log(type);
  console.log(courseList);
  const ContentSchema = Yup.object().shape({
    question: Yup.string(),
    answer: Yup.string(),
    priority: Yup.number(),
  });
  console.log(isUpdate);
  const defaultValues = useMemo(() => {
    if (isUpdate?._id) {
      return {
        question: isUpdate?.question || '',
        answer: isUpdate?.answer || '',
        priority: isUpdate?.priority || '',
        content_type: isUpdate?.content_type || '',
      };
    }
    return {
      question: '',
      answer: '',
      priority: '',
      content_type: '',
    };
  }, [
    isUpdate?._id,
    isUpdate?.question,
    isUpdate?.answer,
    isUpdate?.priority,
    isUpdate?.content_type,
  ]);

  useEffect(() => {
    if (isUpdate?._id) {
      setType(isUpdate?.answer);
      setChipData(isUpdate?.multi_options);
      setExamType(isUpdate?.content_type);
    } else {
      setChipData([]);
      setType('');
      setExamType('');
      /* empty */
    }
  }, [isUpdate]);

  const methods = useForm({
    resolver: yupResolver(ContentSchema),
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
  const ExamTypeOptions = [{ label: 'Optional', value: 'optional' }];
  const handleExamTypeChange = (event) => {
    setExamType(event.target.value);
  };
  const onSubmit = handleSubmit(async (data) => {
    const CreateCredentials = {
      state: {
        ...data,
        multi_options: chipData,
        answer: type,
        content_type: examType,
        exam: params?.id,
      },
      dispatch,
      handleClose,
      handleClear,
    };
    const UpdateCredentials = {
      state: {
        ...data,
        multi_options: chipData,
        answer: type,
        content_type: examType,
        exam: params?.id,
      },
      ExamContentId: isUpdate?._id,
      dispatch,
      handleClose,
      handleClear,
    };

    if (isUpdate?._id) {
      dispatch(updateExamContentDetails(UpdateCredentials));
    } else {
      dispatch(createExamContent(CreateCredentials));
    }

    handleClose();
    handleClear();
  });

  useEffect(() => {
    reset({});
  }, [reset]);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  // const handleInputKeyPress = (event) => {
  //   if (event.key === 'Enter' && inputValue.trim() !== '') {
  //     // Check if the input value already exists in chipData
  //     const isDuplicate = chipData.includes(inputValue.trim());

  //     if (!isDuplicate) {
  //       setChipData([...chipData, inputValue.trim()]);
  //     }

  //     setInputValue('');
  //   }
  // };
  const handleInputKeyPress = (event) => {
    if (event.key === 'Enter' && inputValue.trim() !== '') {
      // Check if the input value already exists in chipData
      const isDuplicate = chipData.includes(inputValue.trim());

      if (!isDuplicate) {
        setChipData([...chipData, inputValue.trim()]);
      }

      setInputValue('');

      // Prevent form submission when Enter key is pressed
      event.preventDefault();
    }
  };

  const handleDeleteChip = (chipToDelete) => () => {
    setChipData((chips) => chips.filter((chip) => chip !== chipToDelete));
  };
  const handleTypeChange = (event) => {
    setType(event.target.value);
  };
  const renderCourseForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Stack spacing={1.5} sx={{ flexDirection: 'row' }}>
        <RHFTextField name="priority" label="Priority" type="number" placeholder="Priority" />
      </Stack>
      <Stack spacing={1.5}>
        <FormControl size="small" className="small-select">
          <InputLabel sx={{ backgroundColor: 'white' }} required>
            Question Type
          </InputLabel>
          <Select value={examType} onChange={handleExamTypeChange}>
            {ExamTypeOptions.map((option) => (
              <MenuItem key={option.value} title={option?.label} value={option.value}>
                {option?.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
      <Stack spacing={1.5} sx={{ flexDirection: 'row' }}>
        <RHFTextField
          name="question"
          label="Question"
          type="text"
          required
          placeholder="Question"
        />
      </Stack>

      <Stack spacing={1.5}>
        <Paper
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            flexWrap: 'wrap',
            listStyle: 'none',
            padding: '0px',
            margin: 0,
          }}
          component="ul"
        >
          <Stack>
            <TextField
              value={inputValue}
              onChange={handleInputChange}
              onKeyPress={handleInputKeyPress}
              label="Multi Options"
              variant="outlined"
              required={chipData?.length <= 0}
            />
          </Stack>
          {chipData?.length >= 1 && (
            <Box display="flex" flexWrap="wrap" mt={1}>
              {chipData.map((data) => (
                <Chip
                  key={data.key}
                  label={data}
                  onDelete={handleDeleteChip(data)}
                  sx={{ marginRight: '5px', mb: 1, width: 'max-content' }}
                />
              ))}
            </Box>
          )}
        </Paper>
      </Stack>

      <Stack spacing={1.5}>
        <FormControl
          size="small"
          className="small-select"
          error={errors.answer && chipData.length > 0}
        >
          <InputLabel sx={{ backgroundColor: 'white' }} required>
            Answer
          </InputLabel>
          <Select value={type} onChange={handleTypeChange}>
            {chipData.map((option) => (
              <MenuItem key={option} title={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          {/* {errors.answer && chipData.length < 0 && (
            <FormHelperText>This field is required.</FormHelperText>
          )} */}
        </FormControl>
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
          {isUpdate?._id ? 'Update Exam Content' : 'Create Exam Content'}
        </DialogTitle>
        <DialogContent sx={{ minWidth: '500px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderCourseForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
