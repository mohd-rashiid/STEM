import { useParams } from 'react-router';

import StudentExamList from './Student-Exam-List';
import StudentCertificateList from './Student-Certificate-list';

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------

export default function StudentSingleView() {
  const params = useParams();
  const studentId = params.id;
  console.log(studentId);
  return (
    <>
      <StudentExamList studentId={studentId} />
      <StudentCertificateList studentId={studentId} sx={{ marginTop: '1rem' }} />
    </>
  );
}
