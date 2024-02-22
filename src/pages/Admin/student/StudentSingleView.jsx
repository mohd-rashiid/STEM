import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack } from '@mui/material';

import { getStudentDetails } from 'src/server/api/student';
import StudentCertificateList from 'src/pages/Admin/studentCertificate/Student-Certificate-list';

import StudentView from 'src/sections/student/studentView';

import StudentExamList from './Student-Exam-List';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function StudentSingleView() {
  const dispatch = useDispatch();
  const params = useParams();
  const studentId = params.id;

  const { studentDetails } = useSelector((state) => ({
    studentDetails: state.student.studentDetails,
  }));

  useEffect(() => {
    const credentials = {
      StudentId: studentId,
      dispatch,
    };
    dispatch(getStudentDetails(credentials));
  }, [dispatch, studentId]);
  console.log(studentId);
  return (
    <Box sx={{ position: 'relative' }}>
      {studentDetails?._id && (
        <Box sx={{ position: 'sticky', left: '78%', top: 80, zIndex: 99, width: 'fit-content' }}>
          <StudentView studentData={studentDetails} />
        </Box>
      )}
      <Stack mb={10} mt={studentDetails?._id ? -10 : 0}>
        <StudentExamList studentId={studentId} />
      </Stack>
      <Stack>
        <StudentCertificateList studentId={studentId} />
      </Stack>
    </Box>
  );
}
