import { useSnackbar } from 'notistack';
import React, { useEffect } from 'react';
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
import { getLmsExamDetails } from 'src/server/api/lmsExam';
import { registerStudentExam } from 'src/server/api/studentExam';

import TextMaxLine from 'src/components/text-max-line';

function AcademyExamRegister() {
  const dispatch = useDispatch();
  const params = useParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const { examDetails, loading, studentExamsLoading, settingsDetails } = useSelector((state) => ({
    loading: state.lmsExam.loading,
    examDetails: state.lmsExam.examDetails,
    studentExamsLoading: state.studentExam.loading,
    settingsDetails: state.settings.settingsDetails,
  }));

  const handleRegisterExam = () => {
    const credentials = {
      state: {
        exam: examDetails?._id,
      },
      enqueueSnackbar,
      navigate,
    };
    dispatch(registerStudentExam(credentials));
  };

  useEffect(() => {
    const credentials = {
      examId: params?.id,
      dispatch,
    };
    dispatch(getLmsExamDetails(credentials));
  }, [dispatch, params?.id]);

  const renderContentBeforeExam = (
    <Stack component={Card} spacing={3} sx={{ p: 3 }}>
      <Typography variant="body2">{settingsDetails?.settings?.exam_introduction}</Typography>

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

      <Box p={2}>
        <Typography fontSize={16} mb={1} fontWeight={600}>
          {examDetails?.title}
        </Typography>
        <TextMaxLine line={3} variant="body2" sx={{ color: 'text.secondary' }}>
          {examDetails?.description}
        </TextMaxLine>
      </Box>
      <Container maxWidth="md" className="exams_wrap" sx={{ ml: 0, mb: 10 }}>
        {renderContentBeforeExam}
      </Container>
    </Container>
  );
}

export default AcademyExamRegister;
