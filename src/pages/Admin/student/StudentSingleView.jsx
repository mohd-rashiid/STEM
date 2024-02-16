import { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { Stack } from '@mui/material';

import { getStudentDetails } from 'src/server/api/student';
import StudentCertificateList from 'src/pages/Admin/studentCertificate/Student-Certificate-list';

import StudentView from 'src/sections/student/studentView';

import StudentExamList from './Student-Exam-List';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function StudentSingleView() {
  const params = useParams();
  const dispatch = useDispatch()
  const studentId = params.id;

  const {studentDetails} = useSelector((state)=>({
    studentDetails:state.student.studentDetails
  }))

  useEffect(()=>{
    const credentials = {
      StudentId:studentId,
      dispatch
    }
    dispatch(getStudentDetails(credentials))
  },[dispatch, studentId])

  return (
    <>
      <Stack mb={6}>
        <StudentView studentData={studentDetails} />
      </Stack>
      <Stack mb={10}>
        <StudentExamList studentId={studentId} />
      </Stack>
      <Stack>
        <StudentCertificateList studentId={studentId} />
      </Stack>
    </>
  );
}
