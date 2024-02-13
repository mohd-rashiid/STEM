

import { useParams } from 'react-router';

import Exams from '../exam/Exam-Admin-list';
import Course from '../course/Course-Admin-list';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function StudentSingleView() {
  const params = useParams();
const studentId=params.id
console.log(studentId)
  return (
    <>
      <StudentExamList/>
      <StudentCourseList/>
    </>
  );
}
