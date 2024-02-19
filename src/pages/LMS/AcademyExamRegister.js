import React from 'react';
import { useSnackbar } from 'notistack';
import { useParams, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import {
  Box,
  Card,
  Stack,
  Button,
  Container,
  Typography,
  LinearProgress,
  CircularProgress,
} from '@mui/material';

import { MetaHelmet } from 'src/layouts/Helmet/Helmet';
import { registerStudentExam } from 'src/server/api/studentExam';

function AcademyExamRegister() {
  const dispatch = useDispatch();
  const params = useParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const { exams, loading, studentExamsLoading } = useSelector((state) => ({
    loading: state.lmsExam.loading,
    exams: state.lmsExam.exams,
    studentExamsLoading: state.studentExam.loading,
  }));

  console.log(exams);

  const handleRegisterExam = () => {
    const credentials = {
      state: {
        exam: params?.id,
      },
      enqueueSnackbar,
      navigate,
    };
    dispatch(registerStudentExam(credentials));
  };

  const renderContentBeforeExam = (
    <Stack component={Card} spacing={3} sx={{ p: 3 }}>
      <Typography variant="body2">
        {`Welcome to the exam session! Before you begin, it's important to familiarize yourself with the terms and conditions of the exam. Understanding these terms will help ensure a smooth and fair examination process.`}
      </Typography>
      <Typography variant="body2">
        {`Each set of questions in the exam will have a time limit of 3 minutes. This means that you'll have 3 minutes to review and answer each set of questions.`}
      </Typography>
      <Typography variant="body2">
        {`
      Each set will consist of 5 questions. You'll need to read and respond to all 5 questions within the allotted 3-minute time frame.`}
      </Typography>
      <Typography variant="body2">
        {`During the exam, you'll be required to select one answer for each question within the set. Make sure to carefully read each question and select the most appropriate answer before the time runs out.`}
      </Typography>
      <Typography variant="body2">
        {`If you encounter any technical issues or have questions during the exam, don't hesitate to seek assistance from the exam proctor or technical support staff.`}
      </Typography>
      <Typography variant="body2">
        {`Now that you're familiar with the exam terms, you're ready to begin. Best of luck!`}
      </Typography>

      <Button
        variant="contained"
        color="warning"
        sx={{ mr: 2, width: '60%', margin: 'auto' }}
        onClick={handleRegisterExam}
      >
        Register Exam
        {studentExamsLoading && <CircularProgress color="inherit" size={17} sx={{ mx: 1 }} />}
      </Button>
    </Stack>
  );

  return (
    <Container maxWidth="xl">
      <MetaHelmet title="Exams" />

      {loading && studentExamsLoading && (
        <Box sx={{ width: '100%', mb: 2 }}>
          <LinearProgress />
        </Box>
      )}

      <Container maxWidth="md" className="exams_wrap" sx={{ ml: 0, mb: 10 }}>
        {renderContentBeforeExam}
      </Container>
    </Container>
  );
}

export default AcademyExamRegister;
